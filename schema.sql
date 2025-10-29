-- Table definition
CREATE TABLE plans (
    id SERIAL PRIMARY KEY,
    country_code VARCHAR(8) NOT NULL,
    country_name VARCHAR(64) NOT NULL,
    currency_symbol VARCHAR(8) NOT NULL,
    currency_code VARCHAR(8) NOT NULL,
    tier VARCHAR(16) NOT NULL,
    device_type VARCHAR(32) NOT NULL,
    duration VARCHAR(16) NOT NULL,
    price NUMERIC(12,2) NOT NULL,
    plan_id VARCHAR(64) NOT NULL,
    device_limit INTEGER NOT NULL
);

-- Update device limits based on tier and duration
-- Lifetime plans get 2 devices
-- 3-year premium plans get 2 devices  
-- 1-year premium plans get 2 devices
-- Other premium plans get 3 devices
-- All other tiers get 1 device

UPDATE plans 
SET device_limit = CASE 
    WHEN duration = 'Lifetime' THEN 2
    WHEN tier = 'premium' AND duration = '3 Years' THEN 2
    WHEN tier = 'premium' AND duration = '1 Year' THEN 2
    WHEN tier = 'premium' THEN 3
    ELSE 1
END
WHERE tier IS NOT NULL; 

-- Trigger function for auto-updating updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TABLE customer (
    id SERIAL PRIMARY KEY,
    name VARCHAR(128),
    phone VARCHAR(32) NOT NULL,
    email VARCHAR(128),
    passcode VARCHAR(64),
    machine_ids JSONB NOT NULL DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_distributor BOOLEAN NOT NULL DEFAULT FALSE,
);

CREATE UNIQUE INDEX idx_customer_phone ON customer(phone);
CREATE INDEX idx_customer_machine_ids ON customer USING GIN (machine_ids);
CREATE INDEX idx_customer_passcode ON customer(passcode);


CREATE TABLE subscription (
    id SERIAL PRIMARY KEY,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN NOT NULL,
    customer_id INTEGER NOT NULL REFERENCES customer(id) ON DELETE CASCADE,
    plan_id INTEGER NOT NULL REFERENCES plans(id)
);

CREATE TRIGGER trigger_customer_updated_at
BEFORE UPDATE ON customer
FOR EACH ROW
EXECUTE PROCEDURE update_updated_at_column();

CREATE TABLE contact_form (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(64) NOT NULL,
    last_name VARCHAR(64),
    email VARCHAR(128),
    phone VARCHAR(32) NOT NULL,
    language VARCHAR(32),
    type VARCHAR(16) NOT NULL DEFAULT 'contact',
    message TEXT NOT NULL,
    status VARCHAR(32) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_contact_form_status ON contact_form(status);

CREATE TRIGGER trigger_contact_form_updated_at
BEFORE UPDATE ON contact_form
FOR EACH ROW
EXECUTE PROCEDURE update_updated_at_column();

CREATE TABLE downloads (
    id SERIAL PRIMARY KEY,
    phone VARCHAR(32) NOT NULL,
    os VARCHAR(32) NOT NULL,
    architecture VARCHAR(32) NOT NULL,
    version VARCHAR(32) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_downloads_phone ON downloads(phone);
CREATE INDEX idx_downloads_os ON downloads(os);
CREATE INDEX idx_downloads_created_at ON downloads(created_at);

-- INSERT INTO subscription (start_date, end_date, is_active, customer_id, plan_id)
-- SELECT
--   created_at AS start_date,
--   created_at + INTERVAL '7 days' AS end_date,
--   TRUE AS is_active,
--   id AS customer_id,
--   1 AS plan_id
-- FROM customer;

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    order_id VARCHAR(64) UNIQUE,
    customer_id INTEGER NOT NULL REFERENCES customer(id) ON DELETE CASCADE,
    plan_id INTEGER NOT NULL REFERENCES plans(id),
    subscription_id INTEGER REFERENCES subscription(id) ON DELETE SET NULL,
    status VARCHAR(16) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'paid', 'failed', 'cancelled', 'refunded')),
    remark TEXT,
    amount NUMERIC(12,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    coupon_id INTEGER REFERENCES coupons(id)
);

CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_orders_plan_id ON orders(plan_id);

CREATE TRIGGER trigger_orders_updated_at
BEFORE UPDATE ON orders
FOR EACH ROW
EXECUTE PROCEDURE update_updated_at_column(y);

CREATE TABLE coupons (
    id SERIAL PRIMARY KEY,
    code VARCHAR(32) UNIQUE NOT NULL,
    distributor_id INTEGER REFERENCES customer(id) ON DELETE SET NULL,
    type VARCHAR(16) NOT NULL CHECK (type IN ('referral', 'discount', 'both')),
    discount_percent NUMERIC(5,2) DEFAULT 0,
    discount_amount NUMERIC(12,2) DEFAULT 0,
    min_order_amount NUMERIC(12,2) DEFAULT 0,
    usage_limit INTEGER DEFAULT NULL,
    usage_limit_per_customer INTEGER DEFAULT NULL,
    times_used INTEGER NOT NULL DEFAULT 0,
    expires_at TIMESTAMP WITH TIME ZONE DEFAULT NULL,
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE otp_codes (
    id SERIAL PRIMARY KEY,
    phone VARCHAR(32) NOT NULL,
    otp VARCHAR(6) NOT NULL,
    session_id VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_otp_phone_time ON otp_codes(phone, created_at);
CREATE INDEX idx_otp_session_id ON otp_codes(session_id);

-- CREATE EXTENSION IF NOT EXISTS pg_cron;

SELECT cron.schedule(
    'cleanup_old_otps',                -- optional job name
    '0 */3 * * *',                     -- cron expression: minute 0, every 3 hours
    'DELETE FROM otp_codes WHERE created_at < NOW() - INTERVAL ''1 hour'';'
);




------------------

// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js";
console.info("server started");
Deno.serve(async (req)=>{
  const url = new URL(req.url);
  const phone = url.searchParams.get("phone")?.replace(/\s+/g, "")?.replace(/^0+/, "");
  if (!phone) {
    return new Response("❌ Phone is required", {
      status: 400,
      headers: {
        "Content-Type": "text/plain"
      }
    });
  }
  const supabase = createClient(Deno.env.get("SUPABASE_URL"), Deno.env.get("SUPABASE_ANON_KEY"));
  let query = supabase.from("otp_codes").select("otp, created_at").ilike("phone", `%${phone}%`).order("created_at", {
    ascending: false
  }).limit(1);
  const { data, error } = await query.maybeSingle();
  if (error) {
    return new Response(`❌ Error: ${error.message}`, {
      headers: {
        "Content-Type": "text/plain"
      }
    });
  }
  if (!data) {
    return new Response("⚠️ No OTP found for this phone.", {
      headers: {
        "Content-Type": "text/plain"
      }
    });
  }
  const date = new Date(data.created_at);
  const formattedTime = date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  const responseText = `📱 OTP for ${phone}: ${data.otp}\n🕒 Created at: ${formattedTime}`;
  return new Response(responseText, {
    headers: {
      "Content-Type": "text/plain"
    }
  });
});


-----------------