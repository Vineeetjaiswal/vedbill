"use client";

import { useState } from "react";
import { CheckCircle, ArrowRight } from "lucide-react";

export default function FeaturesSection() {
  const [showMoreBilling, setShowMoreBilling] = useState(false);
  const [showMoreAnalytics, setShowMoreAnalytics] = useState(false);
  const [showMoreInventory, setShowMoreInventory] = useState(false);
  const [showMoreLanguage, setShowMoreLanguage] = useState(false);

  return (
    <>
      {/* 1️⃣ Effortless Billing */}
      <section className="feature-detail left-image">
        <div className="feature-detail-container">
          <div className="feature-image">
            <img src="/assets/feature.png" alt="Automated Billing Dashboard" />
          </div>
          <div className="feature-text">
            <h2>Effortless Billing for Modern Businesses.</h2>
            <p>Quick GST invoices — because your time matters.</p>
            <ul className="feature-bullets">
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Invoicing
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Stock Management
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                AI Voice Billing
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Expense Tracking
              </li>
            </ul>

            <button
              type="button"
              className="learn-more"
              onClick={() => setShowMoreBilling((prev) => !prev)}
            >
              {showMoreBilling ? "Hide details" : "Learn More"}
              <ArrowRight
                size={16}
                style={{
                  marginLeft: 6,
                  verticalAlign: "middle",
                  transition: "transform 0.2s",
                  transform: showMoreBilling ? "rotate(90deg)" : "rotate(0deg)",
                }}
              />
            </button>

            {showMoreBilling && (
              <p className="feature-more">
                Create professional GST-compliant invoices in seconds, apply discounts,
                manage customer details, and share invoices via WhatsApp, email, or print —
                all from one simple dashboard.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2️⃣ Analytics */}
      <section className="feature-detail right-image">
        <div className="feature-detail-container">
          <div className="feature-text">
            <h2>Comprehensive Analytics at Your Fingertips</h2>
            <p>
              Get actionable insights with real-time analytics to track your business
              performance and make informed decisions.
            </p>
            <ul className="feature-bullets">
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                VAT Billing
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Payment Reminders
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Multi User Access
              </li>
            </ul>

            <button
              type="button"
              className="learn-more"
              onClick={() => setShowMoreAnalytics((prev) => !prev)}
            >
              {showMoreAnalytics ? "Hide details" : "Learn More"}
              <ArrowRight
                size={16}
                style={{
                  marginLeft: 6,
                  verticalAlign: "middle",
                  transition: "transform 0.2s",
                  transform: showMoreAnalytics ? "rotate(90deg)" : "rotate(0deg)",
                }}
              />
            </button>

            {showMoreAnalytics && (
              <p className="feature-more">
                Track sales, expenses, GST/VAT, and top-selling items with easy-to-read charts.
                Spot trends, compare periods, and understand your cash flow without needing
                an accountant.
              </p>
            )}
          </div>
          <div className="feature-image">
            <img src="/assets/fastbilling.webp" alt="fastbilling" />
          </div>
        </div>
      </section>

      {/* 3️⃣ Inventory */}
      <section className="feature-detail left-image">
        <div className="feature-detail-container">
          <div className="feature-image">
            <img src="/assets/inventory.gif" alt="Inventory Dashboard" />
          </div>
          <div className="feature-text">
            <h2>Inventory Management Made Simple</h2>
            <ul className="feature-bullets">
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Current inventory
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Opening Stock
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Closing Stock
              </li>
            </ul>

            <button
              type="button"
              className="learn-more"
              onClick={() => setShowMoreInventory((prev) => !prev)}
            >
              {showMoreInventory ? "Hide details" : "Learn More"}
              <ArrowRight
                size={16}
                style={{
                  marginLeft: 6,
                  verticalAlign: "middle",
                  transition: "transform 0.2s",
                  transform: showMoreInventory ? "rotate(90deg)" : "rotate(0deg)",
                }}
              />
            </button>

            {showMoreInventory && (
              <p className="feature-more">
                Always know what&apos;s in stock, what&apos;s running low, and what&apos;s
                moving fast. Set low-stock alerts and avoid over-buying or stock-outs.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 4️⃣ Multi-Language */}
      <section className="feature-detail right-image">
        <div className="feature-detail-container">
          <div className="feature-text">
            <h2>Multi-Language Support</h2>
            <ul className="feature-bullets">
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Change Language Preferences
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Region-Specific Translations
              </li>
              <li>
                <CheckCircle size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
                Read and Write in Multiple Languages
              </li>
            </ul>

            <button
              type="button"
              className="learn-more"
              onClick={() => setShowMoreLanguage((prev) => !prev)}
            >
              {showMoreLanguage ? "Hide details" : "Learn More"}
              <ArrowRight
                size={16}
                style={{
                  marginLeft: 6,
                  verticalAlign: "middle",
                  transition: "transform 0.2s",
                  transform: showMoreLanguage ? "rotate(90deg)" : "rotate(0deg)",
                }}
              />
            </button>

            {showMoreLanguage && (
              <p className="feature-more">
                Use VedBill in the language you and your staff are most comfortable with.
                Switch languages anytime without affecting your existing data or reports.
              </p>
            )}
          </div>
          <div className="feature-image">
            <img src="/assets/lang.gif" alt="Multi-Language" />
          </div>
        </div>
      </section>
    </>
  );
}
