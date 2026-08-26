import React, { useState } from "react";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@medistock.com",
    phone: "+91 98765 43210",
    role: "System Administrator",
    organization: "MediStock",
  });

  const [editing, setEditing] = useState(false);

  const [saved, setSaved] = useState(false);

  const [notifications, setNotifications] = useState({
    lowStock: true,
    expiry: true,
    transfers: true,
    verification: true,
  });

  const handleChange = (field, value) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));

    setSaved(false);
  };

  const saveProfile = () => {
    setEditing(false);
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const toggleNotification = (key) => {
    setNotifications((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  return (
    <div className="profile-page">

      {/* HEADER */}

      <header className="admin-page-header">

        <div>
          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>Profile</h1>

          <p>
            Manage your administrator information and
            notification preferences.
          </p>
        </div>

        <div className="profile-header-avatar">
          A
        </div>

      </header>


      {/* PROFILE OVERVIEW */}

      <section className="profile-overview-card">

        <div className="profile-large-avatar">
          A
        </div>

        <div className="profile-overview-content">

          <span className="profile-role-badge">
            ADMINISTRATOR
          </span>

          <h2>
            {profile.name}
          </h2>

          <p>
            {profile.email}
          </p>

          <span className="profile-organization">
            🏢 {profile.organization}
          </span>

        </div>


        <div className="profile-account-status">

          <span className="profile-status-dot" />

          <div>
            <strong>
              Account Active
            </strong>

            <span>
              Administrator access enabled
            </span>
          </div>

        </div>

      </section>


      {/* PERSONAL INFORMATION */}

      <section className="profile-section">

        <div className="profile-section-header">

          <div>
            <h2>
              Personal Information
            </h2>

            <p>
              Your administrator account information.
            </p>
          </div>


          {!editing && (

            <button
              className="profile-edit-button"
              onClick={() => setEditing(true)}
            >
              ✎ Edit Profile
            </button>

          )}

        </div>


        <div className="profile-form-grid">

          <div className="profile-field">

            <label>
              Full Name
            </label>

            {editing ? (

              <input
                type="text"
                value={profile.name}
                onChange={(event) =>
                  handleChange(
                    "name",
                    event.target.value
                  )
                }
              />

            ) : (

              <div className="profile-field-value">
                {profile.name}
              </div>

            )}

          </div>


          <div className="profile-field">

            <label>
              Email Address
            </label>

            {editing ? (

              <input
                type="email"
                value={profile.email}
                onChange={(event) =>
                  handleChange(
                    "email",
                    event.target.value
                  )
                }
              />

            ) : (

              <div className="profile-field-value">
                {profile.email}
              </div>

            )}

          </div>


          <div className="profile-field">

            <label>
              Phone Number
            </label>

            {editing ? (

              <input
                type="tel"
                value={profile.phone}
                onChange={(event) =>
                  handleChange(
                    "phone",
                    event.target.value
                  )
                }
              />

            ) : (

              <div className="profile-field-value">
                {profile.phone}
              </div>

            )}

          </div>


          <div className="profile-field">

            <label>
              Role
            </label>

            <div className="profile-field-value locked">
              <span>
                🔒
              </span>

              {profile.role}
            </div>

          </div>


          <div className="profile-field">

            <label>
              Organization
            </label>

            {editing ? (

              <input
                type="text"
                value={profile.organization}
                onChange={(event) =>
                  handleChange(
                    "organization",
                    event.target.value
                  )
                }
              />

            ) : (

              <div className="profile-field-value">
                {profile.organization}
              </div>

            )}

          </div>

        </div>


        {editing && (

          <div className="profile-form-actions">

            <button
              className="profile-cancel-button"
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>

            <button
              className="profile-save-button"
              onClick={saveProfile}
            >
              ✓ Save Changes
            </button>

          </div>

        )}


        {saved && (

          <div className="profile-saved-message">
            ✓ Profile changes saved successfully.
          </div>

        )}

      </section>


      {/* NOTIFICATION SETTINGS */}

      <section className="profile-section">

        <div className="profile-section-header">

          <div>
            <h2>
              Notification Preferences
            </h2>

            <p>
              Choose which MediStock events should notify
              the administrator.
            </p>
          </div>

          <span className="profile-notification-icon">
            🔔
          </span>

        </div>


        <div className="profile-notification-list">

          <NotificationRow
            title="Low Stock Alerts"
            description="Notify when medicine stock falls below the configured threshold."
            enabled={notifications.lowStock}
            onToggle={() =>
              toggleNotification("lowStock")
            }
          />


          <NotificationRow
            title="Medicine Expiry Alerts"
            description="Notify when medicines are approaching or have reached expiry."
            enabled={notifications.expiry}
            onToggle={() =>
              toggleNotification("expiry")
            }
          />


          <NotificationRow
            title="Transfer Updates"
            description="Notify when medicine transfers change delivery status."
            enabled={notifications.transfers}
            onToggle={() =>
              toggleNotification("transfers")
            }
          />


          <NotificationRow
            title="Hospital Verification"
            description="Notify when a hospital submits documents for verification."
            enabled={notifications.verification}
            onToggle={() =>
              toggleNotification("verification")
            }
          />

        </div>

      </section>


      {/* SECURITY */}

      <section className="profile-section">

        <div className="profile-section-header">

          <div>
            <h2>
              Security
            </h2>

            <p>
              Manage your administrator account security.
            </p>
          </div>

          <span className="profile-security-icon">
            🔐
          </span>

        </div>


        <div className="profile-security-list">

          <div className="profile-security-row">

            <div className="profile-security-row-icon">
              🔑
            </div>

            <div>

              <strong>
                Password
              </strong>

              <span>
                Your password is securely protected.
              </span>

            </div>

            <button
              type="button"
              onClick={() =>
                alert(
                  "Password change flow will be connected to authentication later."
                )
              }
            >
              Change Password
            </button>

          </div>


          <div className="profile-security-row">

            <div className="profile-security-row-icon">
              🛡️
            </div>

            <div>

              <strong>
                Account Protection
              </strong>

              <span>
                Administrator access is restricted to authorized
                users.
              </span>

            </div>

            <span className="profile-security-enabled">
              Enabled
            </span>

          </div>

        </div>

      </section>


      {/* SYSTEM INFORMATION */}

      <section className="profile-system-card">

        <div className="profile-system-icon">
          ℹ️
        </div>

        <div>

          <strong>
            MediStock Administrator Account
          </strong>

          <p>
            This account is intended for monitoring hospital
            registrations, medicine inventory, transfers,
            alerts and network activity. Hospital operations
            remain separated from administrator access.
          </p>

        </div>

      </section>

    </div>
  );
}


/* =========================================================
   NOTIFICATION ROW
   ========================================================= */

function NotificationRow({
  title,
  description,
  enabled,
  onToggle,
}) {
  return (
    <div className="profile-notification-row">

      <div className="profile-notification-content">

        <strong>
          {title}
        </strong>

        <span>
          {description}
        </span>

      </div>


      <button
        type="button"
        className={`profile-toggle ${
          enabled ? "enabled" : ""
        }`}
        onClick={onToggle}
        aria-label={`Toggle ${title}`}
      >

        <span />

      </button>

    </div>
  );
}