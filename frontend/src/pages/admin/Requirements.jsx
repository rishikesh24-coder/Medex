import React, { useMemo, useState } from "react";
import "./Requirements.css";
const initialRequirements = [
  {
    id: 1,
    hospital: "Apollo Care Hospital",
    medicine: "Paracetamol 500mg",
    category: "Tablets",
    requiredQuantity: 1000,
    availableQuantity: 180,
    urgency: "High",
    requestedDate: "13 Aug 2026",
    status: "Open",
  },
  {
    id: 2,
    hospital: "City Hospital",
    medicine: "Amoxicillin 250mg",
    category: "Capsules",
    requiredQuantity: 600,
    availableQuantity: 120,
    urgency: "High",
    requestedDate: "13 Aug 2026",
    status: "Open",
  },
  {
    id: 3,
    hospital: "Green Valley Hospital",
    medicine: "Insulin Injection",
    category: "Injections",
    requiredQuantity: 300,
    availableQuantity: 75,
    urgency: "Medium",
    requestedDate: "12 Aug 2026",
    status: "Open",
  },
  {
    id: 4,
    hospital: "LifeCare Hospital",
    medicine: "Azithromycin 500mg",
    category: "Tablets",
    requiredQuantity: 500,
    availableQuantity: 250,
    urgency: "Medium",
    requestedDate: "11 Aug 2026",
    status: "Partially Fulfilled",
  },
  {
    id: 5,
    hospital: "Sunrise Medical Centre",
    medicine: "Ceftriaxone 1g",
    category: "Injections",
    requiredQuantity: 200,
    availableQuantity: 40,
    urgency: "High",
    requestedDate: "10 Aug 2026",
    status: "Open",
  },
];

export default function Requirements() {
  const [requirements, setRequirements] =
    useState(initialRequirements);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [urgencyFilter, setUrgencyFilter] =
    useState("All");

  const [selectedRequirement, setSelectedRequirement] =
    useState(null);


  const filteredRequirements = useMemo(() => {
    const query = search.trim().toLowerCase();

    return requirements.filter((requirement) => {

      const matchesSearch =
        !query ||
        requirement.medicine
          .toLowerCase()
          .includes(query) ||
        requirement.hospital
          .toLowerCase()
          .includes(query) ||
        requirement.category
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        requirement.status === statusFilter;

      const matchesUrgency =
        urgencyFilter === "All" ||
        requirement.urgency === urgencyFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesUrgency
      );
    });
  }, [
    requirements,
    search,
    statusFilter,
    urgencyFilter,
  ]);


  const openCount = requirements.filter(
    (requirement) =>
      requirement.status === "Open"
  ).length;

  const highUrgencyCount = requirements.filter(
    (requirement) =>
      requirement.urgency === "High"
  ).length;

  const totalRequired = requirements.reduce(
    (total, requirement) =>
      total + requirement.requiredQuantity,
    0
  );

  const totalAvailable = requirements.reduce(
    (total, requirement) =>
      total + requirement.availableQuantity,
    0
  );


  const markFulfilled = (id) => {
    setRequirements((current) =>
      current.map((requirement) =>
        requirement.id === id
          ? {
              ...requirement,
              status: "Fulfilled",
            }
          : requirement
      )
    );

    setSelectedRequirement(null);
  };


  return (
    <div className="requirements-page">

      {/* HEADER */}

      <header className="admin-page-header">

        <div>

          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>
            Medicine Requirements
          </h1>

          <p>
            Monitor medicine requirements submitted by
            hospitals across the MediStock network.
          </p>

        </div>

        <div className="requirements-header-icon">
          📋
        </div>

      </header>


      {/* SUMMARY */}

      <section className="requirements-summary-grid">

        <div className="requirements-summary-card">

          <div className="requirements-summary-icon">
            📋
          </div>

          <div>
            <span>Open Requirements</span>

            <strong>
              {openCount}
            </strong>

            <small>
              Requirements waiting for supply
            </small>
          </div>

        </div>


        <div className="requirements-summary-card">

          <div className="requirements-summary-icon urgent">
            ⚠
          </div>

          <div>
            <span>High Priority</span>

            <strong>
              {highUrgencyCount}
            </strong>

            <small>
              Require immediate attention
            </small>
          </div>

        </div>


        <div className="requirements-summary-card">

          <div className="requirements-summary-icon">
            💊
          </div>

          <div>
            <span>Total Required</span>

            <strong>
              {totalRequired.toLocaleString()}
            </strong>

            <small>
              Medicine units requested
            </small>
          </div>

        </div>


        <div className="requirements-summary-card">

          <div className="requirements-summary-icon available">
            ✓
          </div>

          <div>
            <span>Currently Available</span>

            <strong>
              {totalAvailable.toLocaleString()}
            </strong>

            <small>
              Units currently available
            </small>
          </div>

        </div>

      </section>


      {/* INFORMATION BANNER */}

      <section className="requirements-info-banner">

        <div className="requirements-info-icon">
          💡
        </div>

        <div>

          <strong>
            Why requirements matter
          </strong>

          <p>
            Requirements help identify hospitals that need
            medicines and make it easier to match available
            excess inventory from other verified hospitals.
          </p>

        </div>

      </section>


      {/* REQUIREMENT LIST */}

      <section className="requirements-list-section">

        <div className="requirements-list-header">

          <div>

            <h2>
              Hospital Requirements
            </h2>

            <p>
              View current medicine requirements and their
              fulfillment status.
            </p>

          </div>

          <span className="requirements-count">
            {filteredRequirements.length} Results
          </span>

        </div>


        {/* FILTERS */}

        <div className="requirements-filters">

          <div className="requirements-search">

            <span>
              🔎
            </span>

            <input
              type="text"
              value={search}
              placeholder="Search medicine or hospital..."
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>


          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Open">
              Open
            </option>

            <option value="Partially Fulfilled">
              Partially Fulfilled
            </option>

            <option value="Fulfilled">
              Fulfilled
            </option>
          </select>


          <select
            value={urgencyFilter}
            onChange={(event) =>
              setUrgencyFilter(event.target.value)
            }
          >
            <option value="All">
              All Priority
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


        {/* TABLE */}

        <div className="requirements-table-wrapper">

          <table className="requirements-table">

            <thead>

              <tr>

                <th>
                  Hospital
                </th>

                <th>
                  Medicine
                </th>

                <th>
                  Category
                </th>

                <th>
                  Required
                </th>

                <th>
                  Available
                </th>

                <th>
                  Priority
                </th>

                <th>
                  Status
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredRequirements.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="requirements-empty"
                  >

                    <div>

                      <span>
                        🔎
                      </span>

                      <strong>
                        No requirements found
                      </strong>

                      <p>
                        Try changing your search or filters.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                filteredRequirements.map(
                  (requirement) => (

                    <tr key={requirement.id}>

                      {/* HOSPITAL */}

                      <td>

                        <div className="requirement-hospital">

                          <div className="requirement-hospital-avatar">
                            {requirement.hospital.charAt(0)}
                          </div>

                          <strong>
                            {requirement.hospital}
                          </strong>

                        </div>

                      </td>


                      {/* MEDICINE */}

                      <td>

                        <div className="requirement-medicine">

                          <strong>
                            {requirement.medicine}
                          </strong>

                          <span>
                            Requested{" "}
                            {requirement.requestedDate}
                          </span>

                        </div>

                      </td>


                      {/* CATEGORY */}

                      <td>

                        <span className="requirement-category">
                          {requirement.category}
                        </span>

                      </td>


                      {/* REQUIRED */}

                      <td>

                        <strong>
                          {requirement.requiredQuantity.toLocaleString()}
                        </strong>

                      </td>


                      {/* AVAILABLE */}

                      <td>

                        <div className="requirement-availability">

                          <strong>
                            {requirement.availableQuantity.toLocaleString()}
                          </strong>

                          <div className="requirement-progress">

                            <span
                              style={{
                                width: `${Math.min(
                                  (
                                    requirement.availableQuantity /
                                    requirement.requiredQuantity
                                  ) * 100,
                                  100
                                )}%`,
                              }}
                            />

                          </div>

                        </div>

                      </td>


                      {/* URGENCY */}

                      <td>

                        <span
                          className={`requirement-urgency ${requirement.urgency.toLowerCase()}`}
                        >

                          {requirement.urgency ===
                            "High" && "🔴"}

                          {requirement.urgency ===
                            "Medium" && "🟡"}

                          {requirement.urgency ===
                            "Low" && "🟢"}

                          {requirement.urgency}

                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`requirement-status ${requirement.status
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >

                          {requirement.status ===
                            "Open" && "●"}

                          {requirement.status ===
                            "Partially Fulfilled" && "◐"}

                          {requirement.status ===
                            "Fulfilled" && "✓"}

                          {requirement.status}

                        </span>

                      </td>


                      {/* ACTION */}

                      <td>

                        <button
                          className="requirement-view-button"
                          onClick={() =>
                            setSelectedRequirement(
                              requirement
                            )
                          }
                        >
                          View
                        </button>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </section>


      {/* DETAIL MODAL */}

      {selectedRequirement && (

        <div
          className="requirement-modal-overlay"
          onClick={() =>
            setSelectedRequirement(null)
          }
        >

          <div
            className="requirement-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="requirement-modal-header">

              <div>

                <span className="admin-page-eyebrow">
                  REQUIREMENT DETAILS
                </span>

                <h2>
                  {selectedRequirement.medicine}
                </h2>

                <p>
                  {selectedRequirement.hospital}
                </p>

              </div>


              <button
                className="requirement-modal-close"
                onClick={() =>
                  setSelectedRequirement(null)
                }
              >
                ×
              </button>

            </div>


            <div className="requirement-detail-grid">

              <div>
                <span>Hospital</span>

                <strong>
                  {selectedRequirement.hospital}
                </strong>
              </div>


              <div>
                <span>Medicine</span>

                <strong>
                  {selectedRequirement.medicine}
                </strong>
              </div>


              <div>
                <span>Category</span>

                <strong>
                  {selectedRequirement.category}
                </strong>
              </div>


              <div>
                <span>Required Quantity</span>

                <strong>
                  {selectedRequirement.requiredQuantity.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>Currently Available</span>

                <strong>
                  {selectedRequirement.availableQuantity.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>Urgency</span>

                <strong>
                  {selectedRequirement.urgency}
                </strong>
              </div>


              <div>
                <span>Requested Date</span>

                <strong>
                  {selectedRequirement.requestedDate}
                </strong>
              </div>


              <div>
                <span>Status</span>

                <strong>
                  {selectedRequirement.status}
                </strong>
              </div>

            </div>


            {/* SHORTAGE */}

            <div className="requirement-shortage-box">

              <div>
                <span>
                  Medicine Shortage
                </span>

                <strong>
                  {Math.max(
                    selectedRequirement.requiredQuantity -
                    selectedRequirement.availableQuantity,
                    0
                  ).toLocaleString()}{" "}
                  units
                </strong>
              </div>

              <span>
                units still required
              </span>

            </div>


            {/* ACTION */}

            {selectedRequirement.status !==
              "Fulfilled" && (

              <div className="requirement-modal-actions">

                <button
                  className="requirement-close-button"
                  onClick={() =>
                    setSelectedRequirement(null)
                  }
                >
                  Close
                </button>


                <button
                  className="requirement-fulfill-button"
                  onClick={() =>
                    markFulfilled(
                      selectedRequirement.id
                    )
                  }
                >
                  ✓ Mark as Fulfilled
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}