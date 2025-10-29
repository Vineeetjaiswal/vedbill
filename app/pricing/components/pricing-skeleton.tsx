export default function PricingSkeleton() {
  return (
    <main className="pricing-page">
      <section className="pricing-header">
        <div
          style={{
            height: "48px",
            width: "384px",
            backgroundColor: "#f3f4f6",
            margin: "0 auto 16px",
            borderRadius: "4px",
          }}
        ></div>
        <div style={{ height: "24px", width: "320px", backgroundColor: "#f3f4f6", margin: "0 auto" }}></div>
      </section>

      <section className="pricing-configurator">
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center", marginBottom: "32px" }}>
          <div>
            <div style={{ height: "16px", width: "64px", backgroundColor: "#f3f4f6", marginBottom: "8px" }}></div>
            <div style={{ height: "40px", width: "128px", backgroundColor: "#f3f4f6" }}></div>
          </div>
          <div>
            <div style={{ height: "16px", width: "64px", backgroundColor: "#f3f4f6", marginBottom: "8px" }}></div>
            <div style={{ height: "40px", width: "128px", backgroundColor: "#f3f4f6" }}></div>
          </div>
          <div>
            <div style={{ height: "16px", width: "64px", backgroundColor: "#f3f4f6", marginBottom: "8px" }}></div>
            <div style={{ height: "40px", width: "128px", backgroundColor: "#f3f4f6" }}></div>
          </div>
        </div>
      </section>

      <section className="pricing-section">
        <div className="pricing-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "32px",
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{ padding: "32px", border: "1px solid #e5e7eb", borderRadius: "12px", position: "relative" }}
              >
                <div style={{ height: "24px", width: "96px", backgroundColor: "#f3f4f6", marginBottom: "16px" }}></div>
                <div style={{ height: "32px", width: "128px", backgroundColor: "#f3f4f6", marginBottom: "16px" }}></div>
                <div style={{ marginBottom: "24px" }}>
                  <div style={{ height: "48px", width: "96px", backgroundColor: "#f3f4f6", marginBottom: "8px" }}></div>
                  <div style={{ height: "16px", width: "80px", backgroundColor: "#f3f4f6" }}></div>
                </div>
                <div style={{ marginBottom: "32px" }}>
                  {[1, 2, 3, 4, 5, 6].map((j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                      <div
                        style={{ height: "16px", width: "16px", backgroundColor: "#f3f4f6", borderRadius: "50%" }}
                      ></div>
                      <div style={{ height: "16px", flex: "1", backgroundColor: "#f3f4f6" }}></div>
                    </div>
                  ))}
                </div>
                <div style={{ height: "48px", width: "100%", backgroundColor: "#f3f4f6" }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}