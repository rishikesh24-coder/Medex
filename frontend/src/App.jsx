import React, { useState } from "react";
import "./App.css";

// ============================================================
// ADMIN PAGES
// ============================================================

import Hospitals from "./pages/admin/Hospitals.jsx";
import HospitalVerification from "./pages/admin/HospitalVerification.jsx";
import Requirements from "./pages/admin/Requirements.jsx";
import Transfers from "./pages/admin/Transfers.jsx";
import Reports from "./pages/admin/Reports.jsx";
import SearchMedicines from "./pages/admin/SearchMedicines.jsx";
import Profile from "./pages/admin/Profile.jsx";
import Orders from "./pages/admin/Orders.jsx";
import Disposals from "./pages/admin/Disposals.jsx";

// Alerts is directly inside pages/


// ============================================================
// HOSPITAL PAGES
// ============================================================

import HospitalLogin from "./pages/hospital/HospitalLogin.jsx";
import HospitalRegister from "./pages/hospital/HospitalRegister.jsx";
import HospitalDashboard from "./pages/hospital/HospitalDashboard.jsx";
import HospitalInventory from "./pages/hospital/HospitalInventory.jsx";
import HospitalMarketplace from "./pages/hospital/HospitalMarketplace.jsx";
import HospitalIncomingRequests from "./pages/hospital/HospitalIncomingRequests.jsx";
import HospitalDisposals from "./pages/hospital/HospitalDisposals.jsx";

// ============================================================
// ADMIN DASHBOARD
// ============================================================

function AdminDashboard({ setActivePage }) {
  const cards = [
    {
      icon: "🏥",
      title: "Registered Hospitals",
      value: "24",
      text: "Hospitals connected to MediStock",
      page: "Hospitals",
    },
    {
      icon: "💊",
      title: "Medicine Inventory",
      value: "12,450",
      text: "Medicine units across hospitals",
      page: "Search Medicines",
    },
    {
      icon: "✅",
      title: "Hospital Verification",
      value: "7",
      text: "Hospitals awaiting verification",
      page: "Hospital Verification",
    },
    {
      icon: "🔄",
      title: "Active Transfers",
      value: "18",
      text: "Medicine transfers in progress",
      page: "Transfers",
    },
  ];

  return (
    <div className="admin-dashboard-page">
      <div className="page-header">
        <div>
          <span className="page-eyebrow">ADMIN PORTAL</span>

          <h1>Dashboard</h1>

          <p>
            Monitor hospitals, medicine inventory, transfers and
            MediStock activity.
          </p>
        </div>
      </div>

      {/* ======================================================
          STAT CARDS
      ====================================================== */}

      <div className="dashboard-stats">
        {cards.map((card) => (
          <button
            key={card.title}
            type="button"
            className="dashboard-stat-card"
            onClick={() => setActivePage(card.page)}
          >
            <div className="stat-icon">{card.icon}</div>

            <div className="stat-content">
              <span className="stat-title">{card.title}</span>

              <strong className="stat-value">
                {card.value}
              </strong>

              <span className="stat-description">
                {card.text}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* ======================================================
          ADMIN MONITORING
      ====================================================== */}

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Admin Monitoring</h2>

            <p>
              Review and manage the MediStock network.
            </p>
          </div>
        </div>

        <div className="quick-actions">
          <button
            type="button"
            className="quick-action-card"
            onClick={() => setActivePage("Hospitals")}
          >
            <span className="quick-icon">🏥</span>

            <strong>Manage Hospitals</strong>

            <span>
              View all registered hospitals.
            </span>

            <small>Open →</small>
          </button>

          <button
            type="button"
            className="quick-action-card verification-card"
            onClick={() =>
              setActivePage("Hospital Verification")
            }
          >
            <span className="quick-icon">✅</span>

            <strong>Hospital Verification</strong>

            <span>
              Verify hospitals and review submitted documents.
            </span>

            <small>Review →</small>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() => setActivePage("Search Medicines")}
          >
            <span className="quick-icon">🔎</span>

            <strong>Monitor Inventory</strong>

            <span>
              Search medicine availability across hospitals.
            </span>

            <small>Open →</small>
          </button>

          <button
            type="button"
            className="quick-action-card"
            onClick={() => setActivePage("Transfers")}
          >
            <span className="quick-icon">🚚</span>

            <strong>Track Transfers</strong>

            <span>
              Monitor medicine movement between hospitals.
            </span>

            <small>Track →</small>
          </button>
        </div>
      </section>

      {/* ======================================================
          SYSTEM OVERVIEW
      ====================================================== */}

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>System Overview</h2>

            <p>
              Current MediStock network activity.
            </p>
          </div>
        </div>

        <div className="overview-grid">
          <div className="overview-item">
            <span>🏥</span>

            <div>
              <strong>24 Hospitals</strong>
              <p>Registered on MediStock</p>
            </div>
          </div>

          <div className="overview-item">
            <span>💊</span>

            <div>
              <strong>12,450 Units</strong>
              <p>Medicine inventory</p>
            </div>
          </div>

          <div className="overview-item">
            <span>🚚</span>

            <div>
              <strong>18 Transfers</strong>
              <p>Currently being tracked</p>
            </div>
          </div>

          <div className="overview-item">
            <span>⚠️</span>

            <div>
              <strong>9 Alerts</strong>
              <p>Require attention</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// ADMIN PORTAL
// ============================================================

function AdminPortal({ setPortal }) {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    ["Dashboard", "📊"],
    ["Hospitals", "🏥"],
    ["Hospital Verification", "✅"],
    ["Requirements", "📋"],
    ["Transfers", "🔄"],
    ["Waste Management", "♻"],
  
    ["Reports", "📈"],
    ["Search Medicines", "🔎"],
  ];

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <AdminDashboard
            setActivePage={setActivePage}
          />
        );

      case "Hospitals":
        return (
          <Hospitals
            setActivePage={setActivePage}
          />
        );

      case "Hospital Verification":
        return (
          <HospitalVerification
            setActivePage={setActivePage}
          />
        );

      case "Requirements":
        return (
          <Requirements
            setActivePage={setActivePage}
          />
        );

      case "Transfers":
        return (
          <Transfers
            setActivePage={setActivePage}
          />
        );

      case "Waste Management":
        return <Disposals setActivePage={setActivePage} />;

      

      case "Reports":
        return (
          <Reports
            setActivePage={setActivePage}
          />
        );

      case "Search Medicines":
        return (
          <SearchMedicines
            setActivePage={setActivePage}
          />
        );

      case "Profile":
        return (
          <Profile
            setActivePage={setActivePage}
          />
        );

      case "Orders":
        return (
          <Orders
            setActivePage={setActivePage}
          />
        );

      default:
        return (
          <AdminDashboard
            setActivePage={setActivePage}
          />
        );
    }
  };

  return (
    <div className="admin-layout">
      {/* ====================================================
          SIDEBAR
      ==================================================== */}

      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">💊</div>

          <div>
            <strong>MediStock</strong>

            <span>
              Medicine Supply Network
            </span>
          </div>
        </div>

        <div className="sidebar-section-title">
          MAIN MENU
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(([name, icon]) => (
            <button
              key={name}
              type="button"
              className={
                activePage === name
                  ? "sidebar-item active"
                  : "sidebar-item"
              }
              onClick={() => setActivePage(name)}
            >
              <span className="sidebar-icon">
                {icon}
              </span>

              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-section-title account-title">
          ACCOUNT
        </div>

        <button
          type="button"
          className={
            activePage === "Profile"
              ? "sidebar-item active"
              : "sidebar-item"
          }
          onClick={() => setActivePage("Profile")}
        >
          <span className="sidebar-icon">
            👤
          </span>

          <span>Profile</span>
        </button>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="switch-portal-button"
            onClick={() => setPortal("selection")}
          >
            ⇄ Switch Portal
          </button>
        </div>
      </aside>

      {/* ====================================================
          ADMIN MAIN CONTENT
      ==================================================== */}

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="breadcrumb">
              MediStock
            </span>

            <span className="breadcrumb-separator">
              /
            </span>

            <strong>{activePage}</strong>
          </div>

          <div className="admin-user">
            <div className="notification-icon">
              🔔
            </div>

            <div className="user-avatar">
              A
            </div>

            <div className="user-info">
              <strong>Admin User</strong>

              <span>
                System Administrator
              </span>
            </div>
          </div>
        </header>

        <div className="admin-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

// ============================================================
// PORTAL SELECTION
// ============================================================

function PortalSelection({ setPortal }) {
  return (
    <div className="portal-choice-page">
      <div className="portal-choice-container">
        <div className="portal-logo">
          💊
        </div>

        <h1>Welcome to MediStock</h1>

        <p className="portal-subtitle">
          Medicine Supply Network
        </p>

        <p className="portal-description">
          Choose how you want to access the platform
        </p>

        <div className="portal-options">
          {/* ADMIN */}

          <button
            type="button"
            className="portal-card admin-portal-card"
            onClick={() => setPortal("admin")}
          >
            <div className="portal-card-icon">
              🧑‍💼
            </div>

            <span className="portal-card-label">
              ADMIN PORTAL
            </span>

            <h2>I am an Admin</h2>

            <p>
              Monitor hospitals, medicine inventory,
              transfers, alerts and the MediStock network.
            </p>

            <div className="portal-card-link">
              <span>
                Enter Admin Dashboard
              </span>

              <span>→</span>
            </div>
          </button>

          {/* HOSPITAL */}

          <button
            type="button"
            className="portal-card hospital-portal-card"
            onClick={() =>
              setPortal("hospital-login")
            }
          >
            <div className="portal-card-icon">
              🏥
            </div>

            <span className="portal-card-label hospital-label">
              HOSPITAL PORTAL
            </span>

            <h2>I am a Hospital</h2>

            <p>
              Login to your hospital account or
              register your hospital with the required
              documents.
            </p>

            <div className="portal-card-link hospital-link">
              <span>
                Enter Hospital Portal
              </span>

              <span>→</span>
            </div>
          </button>
        </div>

        <p className="portal-footer">
          Secure medicine supply management for
          connected healthcare institutions.
        </p>
      </div>
    </div>
  );
}

function HospitalPortal({ setPortal }) {
  const [activePage, setActivePage] = useState("dashboard");
  const pages = [
    ["dashboard", "Dashboard"],
    ["inventory", "Inventory"],
    ["marketplace", "Marketplace"],
    ["requests", "Requests"],
    ["disposals", "Waste management"],
  ];

  const renderPage = () => {
    if (activePage === "inventory") return <HospitalInventory />;
    if (activePage === "marketplace") return <HospitalMarketplace />;
    if (activePage === "requests") return <HospitalIncomingRequests />;
    if (activePage === "disposals") return <HospitalDisposals />;
    return <HospitalDashboard setActivePage={setActivePage} />;
  };

  return (
    <div className="hospital-portal-shell">
      <nav className="hospital-portal-nav" aria-label="Hospital portal">
        <button type="button" className="hospital-portal-brand" onClick={() => setActivePage("dashboard")}>
          <span className="hospital-portal-brand-icon">💊</span>
          <span><strong>MediStock</strong><small>Hospital network</small></span>
        </button>
        <div className="hospital-portal-links">
          {pages.map(([page, label]) => (
            <button key={page} type="button" className={activePage === page ? "active" : ""} onClick={() => setActivePage(page)}>
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="hospital-portal-logout" onClick={() => setPortal("selection")}>Log out</button>
      </nav>
      <main>{renderPage()}</main>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================

export default function App() {
  const [portal, setPortal] = useState("selection");

  // ==========================================================
  // PORTAL SELECTION
  // ==========================================================

  if (portal === "selection") {
    return (
      <PortalSelection
        setPortal={setPortal}
      />
    );
  }

  // ==========================================================
  // ADMIN PORTAL
  // ==========================================================

  if (portal === "admin") {
    return (
      <AdminPortal
        setPortal={setPortal}
      />
    );
  }

  // ==========================================================
  // HOSPITAL LOGIN
  // ==========================================================

  if (portal === "hospital-login") {
    return (
      <HospitalLogin
        setActivePage={(page) => {
          if (
            page === "HospitalRegister" ||
            page === "register"
          ) {
            setPortal("hospital-register");
          } else if (
            page === "HospitalDashboard" ||
            page === "dashboard"
          ) {
            setPortal("hospital-dashboard");
          } else if (
            page === "selection" ||
            page === "portal-selection"
          ) {
            setPortal("selection");
          }
        }}
      />
    );
  }

  // ==========================================================
  // HOSPITAL REGISTER
  // ==========================================================

  if (portal === "hospital-register") {
    return (
      <HospitalRegister
        setActivePage={(page) => {
          if (
            page === "HospitalLogin" ||
            page === "login"
          ) {
            setPortal("hospital-login");
          } else if (
            page === "HospitalDashboard" ||
            page === "dashboard"
          ) {
            setPortal("hospital-dashboard");
          } else if (
            page === "selection" ||
            page === "portal-selection"
          ) {
            setPortal("selection");
          }
        }}
      />
    );
  }

  // ==========================================================
  // HOSPITAL DASHBOARD
  // ==========================================================

  if (portal === "hospital-dashboard") {
    return <HospitalPortal setPortal={setPortal} />;
  }

  // ==========================================================
  // FALLBACK
  // ==========================================================

  return (
    <PortalSelection
      setPortal={setPortal}
    />
  );
}