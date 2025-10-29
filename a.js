const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, 'countryPricing.json');
const outputPath = path.join(__dirname, 'countryPricing_inserts.sql');

const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

let inserts = [];

for (const [countryCode, country] of Object.entries(data)) {
  const { name, currencySymbol, currencyCode, ...tiers } = country;
  for (const [tier, devices] of Object.entries(tiers)) {
    for (const [deviceType, durations] of Object.entries(devices)) {
      for (const [duration, plan] of Object.entries(durations)) {
        const { price, id: plan_id, deviceLimit } = plan;
        // Escape single quotes in country name
        const safeName = name.replace(/'/g, "''");
        const safeDeviceType = deviceType.replace(/'/g, "''");
        const safeDuration = duration.replace(/'/g, "''");
        const safeTier = tier.replace(/'/g, "''");
        const safeCurrencySymbol = currencySymbol.replace(/'/g, "''");
        const safeCurrencyCode = currencyCode.replace(/'/g, "''");
        const safePlanId = plan_id.replace(/'/g, "''");
        inserts.push(
          `INSERT INTO plans (country_code, country_name, currency_symbol, currency_code, tier, device_type, duration, price, plan_id, device_limit) VALUES ('${countryCode}', '${safeName}', '${safeCurrencySymbol}', '${safeCurrencyCode}', '${safeTier}', '${safeDeviceType}', '${safeDuration}', ${price}, '${safePlanId}', ${deviceLimit});`
        );
      }
    }
  }
}

fs.writeFileSync(outputPath, inserts.join('\n'), 'utf8');
console.log(`Generated ${inserts.length} INSERT statements in ${outputPath}`);