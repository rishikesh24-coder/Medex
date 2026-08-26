import React from "react";
import "./css/HospitalDashboard.css";

const inventorySummary = [
  {
    label: "Total Medicines",
    value: "1,245",
    description: "Units in inventory",
    icon: "💊",
    className: "total",
  },
  {
    label: "Active Listings",
    value: "18",
    description: "Medicines listed for sale",
    icon: "🏷️",
    className: "listings",
  },
  {
    label: "Low Stock",
    value: "6",
    description: "Need replenishment",
    icon: "📉",
    className: "low",
  },
  {
    label: "Expiring Soon",
    value: "9",
    description: "Require attention",
    icon: "⏳",
    className: "expiry",
  },
];

const lowStockMedicines = [
  {
    name: "Amoxicillin 250mg",
    category: "Capsules",
    stock: 45,
    minimum: 100,
  },
  {
    name: "Insulin Injection",
    category: "Injections",
    stock: 18,
    minimum: 50,
  },
  {
    name: "Azithromycin 500mg",
    category: "Tablets",
    stock: 32,
    minimum: 75,
  },
];

const expiringMedicines = [
  {
    name: "Paracetamol 500mg",
    batch: "PCM-A123",
    quantity: 500,
    expiry: "15 Sep 2026",
    daysLeft: 33,
  },
  {
    name: "Ceftriaxone 1g",
    batch: "CEF-E109",
    quantity: 75,
    expiry: "05 Oct 2026",
    daysLeft: 53,
  },
  {
    name: "Azithromycin 500mg",
    batch: "AZI-D221",
    quantity: 200,
    expiry: "30 Oct 2026",
    daysLeft: 78,
  },
];

const incomingRequests = [
  {
    id: "REQ-2026-014",
    hospital: "Apollo Care Hospital",
    medicine: "Paracetamol 500mg",
    quantity: 100,
    date: "13 Aug 2026",
    status: "Pending",
  },
  {
    id: "REQ-2026-015",
    hospital: "Green Valley Hospital",
    medicine: "Amoxicillin 250mg",
    quantity: 150,
    date: "13 Aug 2026",
    status: "Pending",
  },
  {
    id: "REQ-2026-011",
    hospital: "LifeCare Hospital",
    medicine: "Ceftriaxone 1g",
    quantity: 50,
    date: "12 Aug 2026",
    status: "Accepted",
  },
];

const recentTransfers = [
  {
    id: "TRF-2026-001",
    medicine: "Paracetamol 500mg",
    hospital: "Apollo Care Hospital",
    quantity: 100,
    amount: 350,
    status: "In Transit",
    date: "13 Aug 2026",
  },
  {
    id: "TRF-2026-004",
    medicine: "Azithromycin 500mg",
    hospital: "Green Valley Hospital",
    quantity: 300,
    amount: 2400,
    status: "Delivered",
    date: "09 Aug 2026",
  },
];

export default function HospitalDashboard({ setActivePage }) {
  const pendingRequests = incomingRequests.filter(
    (request) => request.status === "Pending"
  ).length;

  return (
    <div className="hospital-dashboard-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="hospital-dashboard-header">

        <div>

          <span className="hospital-dashboard-eyebrow">
            HOSPITAL PORTAL
          </span>

          <h1>
            Hospital Dashboard
          </h1>

          <p>
            Manage your medicine inventory, listings,
            requests and transfers from one place.
          </p>

        </div>


        <div className="hospital-dashboard-identity">

          <div className="hospital-dashboard-avatar">
            C
          </div>

          <div>

            <strong>
              City Hospital
            </strong>

            <span>
              Verified Hospital
            </span>

          </div>

          <span className="hospital-verified-badge">
            ✓
          </span>

        </div>

      </header>


      {/* =====================================================
          SUMMARY CARDS
      ===================================================== */}

      <section className="hospital-dashboard-summary">

        {inventorySummary.map((item) => (

          <div
            className="hospital-dashboard-summary-card"
            key={item.label}
          >

            <div
              className={`hospital-dashboard-summary-icon ${item.className}`}
            >
              {item.icon}
            </div>

            <div>

              <span>
                {item.label}
              </span>

              <strong>
                {item.value}
              </strong>

              <small>
                {item.description}
              </small>

            </div>

          </div>

        ))}

      </section>


      {/* =====================================================
          QUICK ACTIONS
      ===================================================== */}

      <section className="hospital-dashboard-quick-actions">

        <div className="hospital-dashboard-section-heading">

          <div>

            <h2>
              Quick Actions
            </h2>

            <p>
              Common hospital operations.
            </p>

          </div>

        </div>


        <div className="hospital-quick-action-grid">

          <button
            className="hospital-quick-action"
            type="button"
            onClick={() => setActivePage("inventory")}
          >

            <span className="hospital-quick-action-icon">
              ➕
            </span>

            <div>

              <strong>
                Add Inventory
              </strong>

              <span>
                Add medicines and batch details
              </span>

            </div>

            <span className="hospital-quick-arrow">
              →
            </span>

          </button>


          <button
            className="hospital-quick-action"
            type="button"
            onClick={() => setActivePage("inventory")}
          >

            <span className="hospital-quick-action-icon">
              🏷️
            </span>

            <div>

              <strong>
                List Medicine
              </strong>

              <span>
                Sell excess or near-expiry stock
              </span>

            </div>

            <span className="hospital-quick-arrow">
              →
            </span>

          </button>


          <button
            className="hospital-quick-action"
            type="button"
            onClick={() => setActivePage("marketplace")}
          >

            <span className="hospital-quick-action-icon">
              🔎
            </span>

            <div>

              <strong>
                Find Medicine
              </strong>

              <span>
                Search other hospital listings
              </span>

            </div>

            <span className="hospital-quick-arrow">
              →
            </span>

          </button>


          <button
            className="hospital-quick-action"
            type="button"
            onClick={() => setActivePage("requests")}
          >

            <span className="hospital-quick-action-icon">
              📋
            </span>

            <div>

              <strong>
                View Requests
              </strong>

              <span>
                {pendingRequests} requests waiting
              </span>

            </div>

            <span className="hospital-quick-arrow">
              →
            </span>

          </button>

        </div>

      </section>


      {/* =====================================================
          MAIN TWO COLUMN AREA
      ===================================================== */}

      <section className="hospital-dashboard-main-grid">

        {/* LOW STOCK */}

        <div className="hospital-dashboard-panel">

          <div className="hospital-dashboard-panel-header">

            <div>

              <h2>
                Low Stock
              </h2>

              <p>
                Medicines below their minimum threshold.
              </p>

            </div>

            <span className="hospital-panel-alert-icon">
              📉
            </span>

          </div>


          <div className="hospital-low-stock-list">

            {lowStockMedicines.map((medicine) => {

              const percentage = Math.min(
                (medicine.stock / medicine.minimum) * 100,
                100
              );

              return (
                <div
                  className="hospital-low-stock-item"
                  key={medicine.name}
                >

                  <div className="hospital-low-stock-top">

                    <div>

                      <strong>
                        {medicine.name}
                      </strong>

                      <span>
                        {medicine.category}
                      </span>

                    </div>

                    <strong className="hospital-low-stock-number">
                      {medicine.stock}
                    </strong>

                  </div>


                  <div className="hospital-stock-progress">

                    <span
                      style={{
                        width: `${percentage}%`,
                      }}
                    />

                  </div>


                  <div className="hospital-low-stock-bottom">

                    <span>
                      Current stock: {medicine.stock}
                    </span>

                    <span>
                      Minimum: {medicine.minimum}
                    </span>

                  </div>

                </div>
              );
            })}

          </div>


          <button
            className="hospital-panel-link"
            type="button"
            onClick={() => setActivePage("inventory")}
          >
            View Full Inventory →
          </button>

        </div>


        {/* EXPIRING */}

        <div className="hospital-dashboard-panel">

          <div className="hospital-dashboard-panel-header">

            <div>

              <h2>
                Expiring Soon
              </h2>

              <p>
                Stock that needs attention before expiry.
              </p>

            </div>

            <span className="hospital-panel-alert-icon expiry">
              ⏳
            </span>

          </div>


          <div className="hospital-expiring-list">

            {expiringMedicines.map((medicine) => (

              <div
                className="hospital-expiring-item"
                key={medicine.batch}
              >

                <div className="hospital-expiring-icon">
                  💊
                </div>


                <div className="hospital-expiring-content">

                  <strong>
                    {medicine.name}
                  </strong>

                  <span>
                    Batch: {medicine.batch}
                  </span>

                  <span>
                    {medicine.quantity} units
                  </span>

                </div>


                <div className="hospital-expiry-date">

                  <strong>
                    {medicine.expiry}
                  </strong>

                  <span>
                    {medicine.daysLeft} days left
                  </span>

                </div>

              </div>

            ))}

          </div>


          <button
            className="hospital-panel-link"
            type="button"
            onClick={() => setActivePage("inventory")}
          >
            View Expiring Medicines →
          </button>

        </div>

      </section>


      {/* =====================================================
          REQUESTS + TRANSFERS
      ===================================================== */}

      <section className="hospital-dashboard-main-grid">

        {/* REQUESTS */}

        <div className="hospital-dashboard-panel">

          <div className="hospital-dashboard-panel-header">

            <div>

              <h2>
                Incoming Requests
              </h2>

              <p>
                Other hospitals requesting your medicines.
              </p>

            </div>

            <span className="hospital-request-count">
              {pendingRequests} Pending
            </span>

          </div>


          <div className="hospital-request-list">

            {incomingRequests.map((request) => (

              <div
                className="hospital-request-item"
                key={request.id}
              >

                <div className="hospital-request-avatar">
                  {request.hospital.charAt(0)}
                </div>


                <div className="hospital-request-content">

                  <strong>
                    {request.hospital}
                  </strong>

                  <span>
                    {request.medicine}
                  </span>

                  <small>
                    {request.quantity} units •{" "}
                    {request.date}
                  </small>

                </div>


                <span
                  className={`hospital-request-status ${request.status.toLowerCase()}`}
                >
                  {request.status}
                </span>

              </div>

            ))}

          </div>


          <button
            className="hospital-panel-link"
            type="button"
            onClick={() => setActivePage("requests")}
          >
            Manage Requests →
          </button>

        </div>


        {/* TRANSFERS */}

        <div className="hospital-dashboard-panel">

          <div className="hospital-dashboard-panel-header">

            <div>

              <h2>
                Recent Transfers
              </h2>

              <p>
                Latest medicine movement from your hospital.
              </p>

            </div>

            <span className="hospital-panel-alert-icon">
              🚚
            </span>

          </div>


          <div className="hospital-transfer-list">

            {recentTransfers.map((transfer) => (

              <div
                className="hospital-transfer-item"
                key={transfer.id}
              >

                <div className="hospital-transfer-icon">
                  🚚
                </div>


                <div className="hospital-transfer-content">

                  <strong>
                    {transfer.medicine}
                  </strong>

                  <span>
                    To: {transfer.hospital}
                  </span>

                  <small>
                    {transfer.quantity} units •{" "}
                    ₹{transfer.amount.toLocaleString()}
                  </small>

                </div>


                <div className="hospital-transfer-status">

                  <span
                    className={`hospital-transfer-badge ${transfer.status
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
                    {transfer.status}
                  </span>

                  <small>
                    {transfer.date}
                  </small>

                </div>

              </div>

            ))}

          </div>


          <button
            className="hospital-panel-link"
            type="button"
            onClick={() => setActivePage("requests")}
          >
            View Transfer History →
          </button>

        </div>

      </section>


      {/* =====================================================
          EXPIRY / LISTING NOTICE
      ===================================================== */}

      <section className="hospital-dashboard-notice">

        <div className="hospital-dashboard-notice-icon">
          💡
        </div>

        <div>

          <strong>
            Reduce medicine wastage
          </strong>

          <p>
            Have excess medicines that are approaching expiry?
            List eligible batches on MediStock with an appropriate
            concession so another verified hospital can use them
            before they expire.
          </p>

        </div>


        <button
          type="button"
          className="hospital-notice-button"
          onClick={() => setActivePage("inventory")}
        >
          List Medicine →
        </button>

      </section>

    </div>
  );
}