import React, { useMemo, useState } from "react";
import "./Reports.css";
const monthlyTransfers = [
  { month: "Mar", value: 18 },
  { month: "Apr", value: 25 },
  { month: "May", value: 31 },
  { month: "Jun", value: 28 },
  { month: "Jul", value: 42 },
  { month: "Aug", value: 36 },
];

const inventoryCategories = [
  {
    category: "Tablets",
    units: 5240,
    percentage: 42,
    icon: "💊",
  },
  {
    category: "Capsules",
    units: 3120,
    percentage: 25,
    icon: "💊",
  },
  {
    category: "Injections",
    units: 2180,
    percentage: 18,
    icon: "💉",
  },
  {
    category: "Syrups",
    units: 1210,
    percentage: 10,
    icon: "🧴",
  },
  {
    category: "Other",
    units: 700,
    percentage: 5,
    icon: "🧪",
  },
];

const recentActivity = [
  {
    id: 1,
    title: "Hospital verification completed",
    description:
      "City Hospital was approved by the administrator.",
    type: "verification",
    time: "Today, 10:30 AM",
  },
  {
    id: 2,
    title: "Medicine transfer completed",
    description:
      "200 units of Amoxicillin were delivered successfully.",
    type: "transfer",
    time: "Today, 09:15 AM",
  },
  {
    id: 3,
    title: "New medicine listing created",
    description:
      "Sunrise Medical Centre listed Paracetamol 500mg.",
    type: "listing",
    time: "Yesterday, 06:40 PM",
  },
  {
    id: 4,
    title: "Low stock alert generated",
    description:
      "Amoxicillin stock fell below the minimum threshold.",
    type: "alert",
    time: "Yesterday, 04:20 PM",
  },
];

export default function Reports() {
  const [period, setPeriod] = useState("6 Months");

  const totalInventory = useMemo(
    () =>
      inventoryCategories.reduce(
        (total, item) => total + item.units,
        0
      ),
    []
  );

  const maxTransferValue = Math.max(
    ...monthlyTransfers.map((item) => item.value)
  );

  return (
    <div className="reports-page">

      {/* HEADER */}

      <header className="admin-page-header">

        <div>
          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>Reports & Analytics</h1>

          <p>
            Monitor MediStock performance, inventory,
            transfers and network activity.
          </p>
        </div>

        <div className="reports-header-actions">

          <select
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value)
            }
          >
            <option value="7 Days">7 Days</option>
            <option value="30 Days">30 Days</option>
            <option value="6 Months">6 Months</option>
            <option value="1 Year">1 Year</option>
          </select>

        </div>

      </header>


      {/* KEY METRICS */}

      <section className="reports-metrics-grid">

        <div className="report-metric-card">

          <div className="report-metric-icon hospitals">
            🏥
          </div>

          <div>
            <span>Registered Hospitals</span>
            <strong>24</strong>
            <small>+4 this month</small>
          </div>

        </div>


        <div className="report-metric-card">

          <div className="report-metric-icon medicines">
            💊
          </div>

          <div>
            <span>Medicine Inventory</span>
            <strong>
              {totalInventory.toLocaleString()}
            </strong>
            <small>Units across hospitals</small>
          </div>

        </div>


        <div className="report-metric-card">

          <div className="report-metric-icon transfers">
            🔄
          </div>

          <div>
            <span>Total Transfers</span>
            <strong>180</strong>
            <small>+12.5% this month</small>
          </div>

        </div>


        <div className="report-metric-card">

          <div className="report-metric-icon value">
            ₹
          </div>

          <div>
            <span>Medicine Value</span>
            <strong>₹8.42L</strong>
            <small>Across completed transfers</small>
          </div>

        </div>

      </section>


      {/* VERIFICATION + MARKETPLACE */}

      <section className="reports-secondary-grid">

        <div className="report-panel">

          <div className="report-panel-header">

            <div>
              <h2>Hospital Verification</h2>

              <p>
                Current verification status.
              </p>
            </div>

            <span className="report-panel-icon">
              ✅
            </span>

          </div>


          <div className="verification-report-content">

            <div className="verification-donut">

              <div className="verification-donut-inner">
                <strong>24</strong>
                <span>Total</span>
              </div>

            </div>


            <div className="verification-report-list">

              <div>
                <span>
                  <i className="report-dot verified" />
                  Verified
                </span>

                <strong>17</strong>
              </div>


              <div>
                <span>
                  <i className="report-dot pending" />
                  Pending
                </span>

                <strong>7</strong>
              </div>


              <div>
                <span>
                  <i className="report-dot rejected" />
                  Rejected
                </span>

                <strong>0</strong>
              </div>

            </div>

          </div>

        </div>


        <div className="report-panel">

          <div className="report-panel-header">

            <div>
              <h2>Marketplace Overview</h2>

              <p>
                Current medicine listing activity.
              </p>
            </div>

            <span className="report-panel-icon">
              🛒
            </span>

          </div>


          <div className="marketplace-report-stats">

            <div>
              <span>Active Listings</span>
              <strong>42</strong>
            </div>

            <div>
              <span>Completed Sales</span>
              <strong>128</strong>
            </div>

            <div>
              <span>Pending Requests</span>
              <strong>16</strong>
            </div>

            <div>
              <span>Expired Listings</span>
              <strong>8</strong>
            </div>

          </div>


          <div className="marketplace-report-progress">

            <div className="progress-label">

              <span>
                Listing activity
              </span>

              <strong>
                76%
              </strong>

            </div>

            <div className="report-progress-bar">

              <span
                style={{
                  width: "76%",
                }}
              />

            </div>

          </div>

        </div>

      </section>


      {/* TRANSFER CHART */}

      <section className="report-panel report-chart-panel">

        <div className="report-panel-header">

          <div>
            <h2>Transfer Activity</h2>

            <p>
              Medicine transfers across the network.
            </p>
          </div>

          <span className="report-period">
            {period}
          </span>

        </div>


        <div className="transfer-chart">

          <div className="chart-y-axis">

            <span>50</span>
            <span>40</span>
            <span>30</span>
            <span>20</span>
            <span>10</span>
            <span>0</span>

          </div>


          <div className="chart-area">

            <div className="chart-grid-lines">

              <span />
              <span />
              <span />
              <span />
              <span />
              <span />

            </div>


            <div className="chart-bars">

              {monthlyTransfers.map((item) => {

                const height =
                  (item.value / maxTransferValue) * 100;

                return (
                  <div
                    className="chart-column"
                    key={item.month}
                  >

                    <div className="chart-value">
                      {item.value}
                    </div>

                    <div className="chart-bar-container">

                      <span
                        className="chart-bar"
                        style={{
                          height: `${height}%`,
                        }}
                      />

                    </div>

                    <span className="chart-label">
                      {item.month}
                    </span>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </section>


      {/* INVENTORY + ACTIVITY */}

      <section className="reports-bottom-grid">

        {/* INVENTORY */}

        <div className="report-panel">

          <div className="report-panel-header">

            <div>
              <h2>Inventory by Category</h2>

              <p>
                Medicine units currently recorded.
              </p>
            </div>

            <span className="report-panel-icon">
              💊
            </span>

          </div>


          <div className="inventory-report-list">

            {inventoryCategories.map((item) => (

              <div
                className="inventory-report-row"
                key={item.category}
              >

                <div className="inventory-report-name">

                  <span className="inventory-report-icon">
                    {item.icon}
                  </span>

                  <div>
                    <strong>
                      {item.category}
                    </strong>

                    <span>
                      {item.units.toLocaleString()} units
                    </span>
                  </div>

                </div>


                <div className="inventory-report-bar">

                  <span
                    style={{
                      width: `${item.percentage}%`,
                    }}
                  />

                </div>


                <strong className="inventory-report-percent">
                  {item.percentage}%
                </strong>

              </div>

            ))}

          </div>

        </div>


        {/* RECENT ACTIVITY */}

        <div className="report-panel">

          <div className="report-panel-header">

            <div>
              <h2>Recent Activity</h2>

              <p>
                Latest network events.
              </p>
            </div>

            <span className="report-panel-icon">
              🕒
            </span>

          </div>


          <div className="report-activity-list">

            {recentActivity.map((activity) => (

              <div
                className="report-activity-item"
                key={activity.id}
              >

                <div
                  className={`report-activity-icon ${activity.type}`}
                >
                  {activity.type === "verification" &&
                    "✓"}

                  {activity.type === "transfer" &&
                    "↔"}

                  {activity.type === "listing" &&
                    "💊"}

                  {activity.type === "alert" &&
                    "!"}
                </div>


                <div>

                  <strong>
                    {activity.title}
                  </strong>

                  <p>
                    {activity.description}
                  </p>

                  <span>
                    {activity.time}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* REPORT NOTE */}

      <section className="reports-note">

        <span>ℹ️</span>

        <div>
          <strong>
            About these reports
          </strong>

          <p>
            These dashboard figures are currently demonstration
            data. Once the backend and database are connected,
            these reports will be calculated from verified
            hospitals, medicine inventory, marketplace
            transactions and completed transfers.
          </p>
        </div>

      </section>

    </div>
  );
}