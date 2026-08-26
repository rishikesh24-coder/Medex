import React, { useMemo, useState } from "react";

const initialAlerts = [
  {
    id: 1,
    type: "Low Stock",
    severity: "High",
    medicine: "Amoxicillin 250mg",
    category: "Capsules",
    hospital: "City Hospital",
    batchNumber: "AMX-2026-44",
    currentStock: 45,
    minimumStock: 100,
    expiryDate: "18 Nov 2026",
    message:
      "Current stock has fallen below the configured minimum level.",
    createdAt: "13 Aug 2026, 10:30 AM",
    active: true,
  },
  {
    id: 2,
    type: "Low Stock",
    severity: "Medium",
    medicine: "Insulin Injection",
    category: "Injections",
    hospital: "Green Valley Hospital",
    batchNumber: "INS-2026-81",
    currentStock: 75,
    minimumStock: 100,
    expiryDate: "20 Dec 2026",
    message:
      "Inventory is approaching the minimum stock threshold.",
    createdAt: "13 Aug 2026, 09:15 AM",
    active: true,
  },
  {
    id: 3,
    type: "Expiring Soon",
    severity: "High",
    medicine: "Paracetamol 500mg",
    category: "Tablets",
    hospital: "Sunrise Medical Centre",
    batchNumber: "PCM-2026-12",
    currentStock: 600,
    minimumStock: 150,
    expiryDate: "15 Sep 2026",
    message:
      "This batch is approaching its expiry date and should be listed or transferred if eligible.",
    createdAt: "13 Aug 2026, 08:45 AM",
    active: true,
  },
  {
    id: 4,
    type: "Expiring Soon",
    severity: "Medium",
    medicine: "Azithromycin 500mg",
    category: "Tablets",
    hospital: "Apollo Care Hospital",
    batchNumber: "AZI-2026-22",
    currentStock: 320,
    minimumStock: 100,
    expiryDate: "30 Oct 2026",
    message:
      "This batch has a limited remaining shelf life.",
    createdAt: "12 Aug 2026, 05:20 PM",
    active: true,
  },
  {
    id: 5,
    type: "Expired",
    severity: "Critical",
    medicine: "Ceftriaxone 1g",
    category: "Injections",
    hospital: "LifeCare Hospital",
    batchNumber: "CEF-2026-09",
    currentStock: 25,
    minimumStock: 50,
    expiryDate: "10 Aug 2026",
    message:
      "This medicine has expired and must be removed from marketplace availability.",
    createdAt: "11 Aug 2026, 07:10 AM",
    active: true,
  },
];

export default function Alerts() {
  const [alerts, setAlerts] =
    useState(initialAlerts);

  const [typeFilter, setTypeFilter] =
    useState("All");

  const [severityFilter, setSeverityFilter] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [selectedAlert, setSelectedAlert] =
    useState(null);


  const activeAlerts = alerts.filter(
    (alert) => alert.active
  );


  const filteredAlerts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return activeAlerts.filter((alert) => {

      const matchesSearch =
        !query ||
        alert.medicine
          .toLowerCase()
          .includes(query) ||
        alert.hospital
          .toLowerCase()
          .includes(query) ||
        alert.batchNumber
          .toLowerCase()
          .includes(query);

      const matchesType =
        typeFilter === "All" ||
        alert.type === typeFilter;

      const matchesSeverity =
        severityFilter === "All" ||
        alert.severity === severityFilter;

      return (
        matchesSearch &&
        matchesType &&
        matchesSeverity
      );
    });
  }, [
    activeAlerts,
    search,
    typeFilter,
    severityFilter,
  ]);


  const lowStockCount = activeAlerts.filter(
    (alert) =>
      alert.type === "Low Stock"
  ).length;

  const expiringCount = activeAlerts.filter(
    (alert) =>
      alert.type === "Expiring Soon"
  ).length;

  const expiredCount = activeAlerts.filter(
    (alert) =>
      alert.type === "Expired"
  ).length;

  const criticalCount = activeAlerts.filter(
    (alert) =>
      alert.severity === "Critical"
  ).length;


  const dismissAlert = (id) => {
    setAlerts((current) =>
      current.map((alert) =>
        alert.id === id
          ? {
              ...alert,
              active: false,
            }
          : alert
      )
    );

    setSelectedAlert(null);
  };


  const dismissAllExpired = () => {
    setAlerts((current) =>
      current.map((alert) =>
        alert.type === "Expired"
          ? {
              ...alert,
              active: false,
            }
          : alert
      )
    );
  };


  return (
    <div className="alerts-page">

      {/* HEADER */}

      <header className="admin-page-header">

        <div>

          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>
            Alerts
          </h1>

          <p>
            Monitor low-stock, expiring and expired medicines
            across the MediStock network.
          </p>

        </div>


        <div className="alerts-header-status">

          <span className="alerts-status-dot" />

          <span>
            {activeAlerts.length} Active Alerts
          </span>

        </div>

      </header>


      {/* SUMMARY */}

      <section className="alerts-summary-grid">

        <div className="alerts-summary-card">

          <div className="alerts-summary-icon low-stock">
            📉
          </div>

          <div>

            <span>
              Low Stock
            </span>

            <strong>
              {lowStockCount}
            </strong>

            <small>
              Medicines below threshold
            </small>

          </div>

        </div>


        <div className="alerts-summary-card">

          <div className="alerts-summary-icon expiring">
            ⏳
          </div>

          <div>

            <span>
              Expiring Soon
            </span>

            <strong>
              {expiringCount}
            </strong>

            <small>
              Medicines nearing expiry
            </small>

          </div>

        </div>


        <div className="alerts-summary-card">

          <div className="alerts-summary-icon expired">
            ✕
          </div>

          <div>

            <span>
              Expired
            </span>

            <strong>
              {expiredCount}
            </strong>

            <small>
              Medicines removed from sale
            </small>

          </div>

        </div>


        <div className="alerts-summary-card">

          <div className="alerts-summary-icon critical">
            !
          </div>

          <div>

            <span>
              Critical
            </span>

            <strong>
              {criticalCount}
            </strong>

            <small>
              Require immediate attention
            </small>

          </div>

        </div>

      </section>


      {/* IMPORTANT INFORMATION */}

      <section className="alerts-info-banner">

        <div className="alerts-info-icon">
          🔔
        </div>

        <div>

          <strong>
            Alert visibility
          </strong>

          <p>
            Low-stock and medicine-expiry alerts should be
            visible to the Admin and the respective hospital.
            Expired medicines should automatically lose their
            marketplace availability.
          </p>

        </div>

      </section>


      {/* EXPIRED ACTION */}

      {expiredCount > 0 && (

        <div className="expired-action-banner">

          <div>

            <strong>
              {expiredCount} expired medicine
              {expiredCount > 1 ? "s" : ""} detected
            </strong>

            <p>
              Expired inventory should not remain available
              for purchase.
            </p>

          </div>


          <button
            onClick={dismissAllExpired}
          >
            Dismiss Expired Alerts
          </button>

        </div>

      )}


      {/* ALERT LIST */}

      <section className="alerts-list-section">

        <div className="alerts-list-header">

          <div>

            <h2>
              Active Alerts
            </h2>

            <p>
              Review medicine issues that require attention.
            </p>

          </div>

          <span className="alerts-count">
            {filteredAlerts.length} Alerts
          </span>

        </div>


        {/* FILTERS */}

        <div className="alerts-filters">

          <div className="alerts-search">

            <span>
              🔎
            </span>

            <input
              type="text"
              value={search}
              placeholder="Search medicine, hospital or batch..."
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>


          <select
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
          >

            <option value="All">
              All Alert Types
            </option>

            <option value="Low Stock">
              Low Stock
            </option>

            <option value="Expiring Soon">
              Expiring Soon
            </option>

            <option value="Expired">
              Expired
            </option>

          </select>


          <select
            value={severityFilter}
            onChange={(event) =>
              setSeverityFilter(event.target.value)
            }
          >

            <option value="All">
              All Severity
            </option>

            <option value="Critical">
              Critical
            </option>

            <option value="High">
              High
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="Low">
              Low
            </option>

          </select>

        </div>


        {/* ALERT CARDS */}

        <div className="alerts-list">

          {filteredAlerts.length === 0 ? (

            <div className="alerts-empty">

              <div className="alerts-empty-icon">
                ✓
              </div>

              <h3>
                No active alerts
              </h3>

              <p>
                There are no alerts matching your current
                filters.
              </p>

            </div>

          ) : (

            filteredAlerts.map((alert) => (

              <article
                key={alert.id}
                className={`alert-item ${alert.type
                  .toLowerCase()
                  .replaceAll(" ", "-")}`}
              >

                {/* ICON */}

                <div
                  className={`alert-item-icon ${alert.severity.toLowerCase()}`}
                >
                  {alert.type === "Low Stock" && "📉"}

                  {alert.type === "Expiring Soon" && "⏳"}

                  {alert.type === "Expired" && "✕"}
                </div>


                {/* MAIN CONTENT */}

                <div className="alert-item-content">

                  <div className="alert-item-top">

                    <div>

                      <span
                        className={`alert-type ${alert.type
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {alert.type}
                      </span>

                      <span
                        className={`alert-severity ${alert.severity.toLowerCase()}`}
                      >
                        {alert.severity}
                      </span>

                    </div>

                    <small>
                      {alert.createdAt}
                    </small>

                  </div>


                  <h3>
                    {alert.medicine}
                  </h3>


                  <p>
                    {alert.message}
                  </p>


                  <div className="alert-item-details">

                    <div>
                      <span>
                        Hospital
                      </span>

                      <strong>
                        {alert.hospital}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Category
                      </span>

                      <strong>
                        {alert.category}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Batch
                      </span>

                      <strong>
                        {alert.batchNumber}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Current Stock
                      </span>

                      <strong>
                        {alert.currentStock.toLocaleString()}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Minimum Stock
                      </span>

                      <strong>
                        {alert.minimumStock.toLocaleString()}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Expiry
                      </span>

                      <strong
                        className={
                          alert.type === "Expired"
                            ? "expiry-danger"
                            : ""
                        }
                      >
                        {alert.expiryDate}
                      </strong>
                    </div>

                  </div>


                  {/* ACTIONS */}

                  <div className="alert-item-actions">

                    <button
                      className="alert-view-button"
                      onClick={() =>
                        setSelectedAlert(alert)
                      }
                    >
                      View Details
                    </button>


                    <button
                      className="alert-dismiss-button"
                      onClick={() =>
                        dismissAlert(alert.id)
                      }
                    >
                      Dismiss
                    </button>

                  </div>

                </div>

              </article>

            ))

          )}

        </div>

      </section>


      {/* DETAIL MODAL */}

      {selectedAlert && (

        <div
          className="alert-modal-overlay"
          onClick={() =>
            setSelectedAlert(null)
          }
        >

          <div
            className="alert-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="alert-modal-header">

              <div>

                <span className="admin-page-eyebrow">
                  ALERT DETAILS
                </span>

                <h2>
                  {selectedAlert.medicine}
                </h2>

                <p>
                  {selectedAlert.hospital}
                </p>

              </div>


              <button
                className="alert-modal-close"
                onClick={() =>
                  setSelectedAlert(null)
                }
              >
                ×
              </button>

            </div>


            {/* ALERT TYPE */}

            <div
              className={`alert-modal-type ${selectedAlert.severity.toLowerCase()}`}
            >

              <span>
                {selectedAlert.type ===
                  "Low Stock" && "📉"}

                {selectedAlert.type ===
                  "Expiring Soon" && "⏳"}

                {selectedAlert.type ===
                  "Expired" && "✕"}
              </span>

              <div>

                <strong>
                  {selectedAlert.type}
                </strong>

                <p>
                  Severity: {selectedAlert.severity}
                </p>

              </div>

            </div>


            {/* DETAILS */}

            <div className="alert-detail-grid">

              <div>
                <span>
                  Hospital
                </span>

                <strong>
                  {selectedAlert.hospital}
                </strong>
              </div>


              <div>
                <span>
                  Medicine
                </span>

                <strong>
                  {selectedAlert.medicine}
                </strong>
              </div>


              <div>
                <span>
                  Category
                </span>

                <strong>
                  {selectedAlert.category}
                </strong>
              </div>


              <div>
                <span>
                  Batch Number
                </span>

                <strong>
                  {selectedAlert.batchNumber}
                </strong>
              </div>


              <div>
                <span>
                  Current Stock
                </span>

                <strong>
                  {selectedAlert.currentStock.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Minimum Stock
                </span>

                <strong>
                  {selectedAlert.minimumStock.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Expiry Date
                </span>

                <strong
                  className={
                    selectedAlert.type === "Expired"
                      ? "expiry-danger"
                      : ""
                  }
                >
                  {selectedAlert.expiryDate}
                </strong>
              </div>


              <div>
                <span>
                  Alert Created
                </span>

                <strong>
                  {selectedAlert.createdAt}
                </strong>
              </div>

            </div>


            {/* MESSAGE */}

            <div className="alert-modal-message">

              <span>
                Alert
              </span>

              <p>
                {selectedAlert.message}
              </p>

            </div>


            {/* ACTION */}

            <div className="alert-modal-actions">

              <button
                className="alert-modal-cancel"
                onClick={() =>
                  setSelectedAlert(null)
                }
              >
                Close
              </button>


              <button
                className="alert-modal-dismiss"
                onClick={() =>
                  dismissAlert(
                    selectedAlert.id
                  )
                }
              >
                Dismiss Alert
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}