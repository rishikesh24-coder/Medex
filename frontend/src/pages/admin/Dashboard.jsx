import React from "react";

export default function Dashboard() {
  return (
    <div className="admin-dashboard-page">

      {/* PAGE HEADER */}
      <header className="dashboard-header">

        <div>
          <span className="dashboard-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>Dashboard</h1>

          <p>
            Monitor hospitals, medicine inventory, transfers
            and MediStock activity.
          </p>
        </div>

        <div className="dashboard-admin">

          <div className="dashboard-admin-avatar">
            A
          </div>

          <div>
            <strong>Admin User</strong>
            <span>System Administrator</span>
          </div>

        </div>

      </header>


      {/* STATISTICS */}
      <section className="dashboard-stats">

        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon">
            🏥
          </div>

          <div>
            <span>Registered Hospitals</span>
            <strong>24</strong>
            <small>Hospitals connected to MediStock</small>
          </div>

        </div>


        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon">
            💊
          </div>

          <div>
            <span>Medicine Inventory</span>
            <strong>12,450</strong>
            <small>Medicine units across hospitals</small>
          </div>

        </div>


        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon">
            ✅
          </div>

          <div>
            <span>Hospital Verification</span>
            <strong>7</strong>
            <small>Hospitals awaiting verification</small>
          </div>

        </div>


        <div className="dashboard-stat-card">

          <div className="dashboard-stat-icon">
            🔄
          </div>

          <div>
            <span>Active Transfers</span>
            <strong>18</strong>
            <small>Medicine transfers in progress</small>
          </div>

        </div>

      </section>


      {/* ADMIN MONITORING */}
      <section className="dashboard-section">

        <div className="dashboard-section-heading">

          <div>
            <h2>Admin Monitoring</h2>

            <p>
              Review and manage the MediStock network.
            </p>
          </div>

        </div>


        <div className="dashboard-monitoring-grid">

          <div className="dashboard-action-card">

            <div className="dashboard-action-icon">
              🏥
            </div>

            <div>
              <h3>Manage Hospitals</h3>

              <p>
                View all registered hospitals and their
                current status.
              </p>
            </div>

            <span className="dashboard-action-arrow">
              →
            </span>

          </div>


          <div className="dashboard-action-card">

            <div className="dashboard-action-icon">
              ✅
            </div>

            <div>
              <h3>Hospital Verification</h3>

              <p>
                Review hospital documents and verification
                requests.
              </p>
            </div>

            <span className="dashboard-action-arrow">
              →
            </span>

          </div>


          <div className="dashboard-action-card">

            <div className="dashboard-action-icon">
              🔎
            </div>

            <div>
              <h3>Monitor Inventory</h3>

              <p>
                Search medicine availability across
                registered hospitals.
              </p>
            </div>

            <span className="dashboard-action-arrow">
              →
            </span>

          </div>


          <div className="dashboard-action-card">

            <div className="dashboard-action-icon">
              🚚
            </div>

            <div>
              <h3>Track Transfers</h3>

              <p>
                Monitor medicine movement between hospitals.
              </p>
            </div>

            <span className="dashboard-action-arrow">
              →
            </span>

          </div>

        </div>

      </section>


      {/* NETWORK OVERVIEW */}
      <section className="dashboard-section">

        <div className="dashboard-section-heading">

          <div>
            <h2>System Overview</h2>

            <p>
              Current MediStock network activity.
            </p>
          </div>

        </div>


        <div className="dashboard-overview-grid">

          <div className="dashboard-overview-card">
            <span>Registered Hospitals</span>
            <strong>24</strong>
            <small>Connected institutions</small>
          </div>


          <div className="dashboard-overview-card">
            <span>Total Medicines</span>
            <strong>12,450</strong>
            <small>Units currently recorded</small>
          </div>


          <div className="dashboard-overview-card">
            <span>Pending Verification</span>
            <strong>7</strong>
            <small>Require admin review</small>
          </div>


          <div className="dashboard-overview-card">
            <span>Active Transfers</span>
            <strong>18</strong>
            <small>Currently in progress</small>
          </div>

        </div>

      </section>


      {/* RECENT ACTIVITY */}
      <section className="dashboard-section">

        <div className="dashboard-section-heading">

          <div>
            <h2>Recent Activity</h2>

            <p>
              Latest activity across the MediStock network.
            </p>
          </div>

        </div>


        <div className="dashboard-activity">

          <div className="dashboard-activity-row">
            <span className="activity-dot">✓</span>

            <div>
              <strong>Hospital registration received</strong>
              <p>New hospital submitted registration documents.</p>
            </div>

            <small>Today</small>
          </div>


          <div className="dashboard-activity-row">
            <span className="activity-dot">💊</span>

            <div>
              <strong>Medicine inventory updated</strong>
              <p>Hospital medicine inventory has been updated.</p>
            </div>

            <small>Today</small>
          </div>


          <div className="dashboard-activity-row">
            <span className="activity-dot">🔄</span>

            <div>
              <strong>Medicine transfer initiated</strong>
              <p>A medicine transfer is currently in progress.</p>
            </div>

            <small>Yesterday</small>
          </div>

        </div>

      </section>

    </div>
  );
}