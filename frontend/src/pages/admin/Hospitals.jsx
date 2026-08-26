import React, { useMemo, useState } from "react";
import "./Hospitals.css";
const initialHospitals = [
  {
    id: 1,
    name: "City Hospital",
    registrationNumber: "HSP-2026-001",
    city: "Mumbai",
    state: "Maharashtra",
    email: "admin@cityhospital.com",
    phone: "+91 98765 43210",
    status: "Verified",
    medicines: 1240,
    joined: "12 Aug 2026",
  },
  {
    id: 2,
    name: "Apollo Care Hospital",
    registrationNumber: "HSP-2026-002",
    city: "Delhi",
    state: "Delhi",
    email: "contact@apollocare.com",
    phone: "+91 98765 12345",
    status: "Verified",
    medicines: 890,
    joined: "10 Aug 2026",
  },
  {
    id: 3,
    name: "Sunrise Medical Centre",
    registrationNumber: "HSP-2026-003",
    city: "Pune",
    state: "Maharashtra",
    email: "info@sunrisemedical.com",
    phone: "+91 91234 56789",
    status: "Pending",
    medicines: 560,
    joined: "13 Aug 2026",
  },
  {
    id: 4,
    name: "Green Valley Hospital",
    registrationNumber: "HSP-2026-004",
    city: "Bengaluru",
    state: "Karnataka",
    email: "admin@greenvalley.com",
    phone: "+91 99887 66554",
    status: "Verified",
    medicines: 735,
    joined: "08 Aug 2026",
  },
  {
    id: 5,
    name: "LifeCare Hospital",
    registrationNumber: "HSP-2026-005",
    city: "Hyderabad",
    state: "Telangana",
    email: "contact@lifecare.com",
    phone: "+91 90000 11223",
    status: "Pending",
    medicines: 425,
    joined: "13 Aug 2026",
  },
];

export default function Hospitals() {
  const [hospitals, setHospitals] = useState(initialHospitals);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedHospital, setSelectedHospital] = useState(null);

  const filteredHospitals = useMemo(() => {
    const query = search.trim().toLowerCase();

    return hospitals.filter((hospital) => {
      const matchesSearch =
        !query ||
        hospital.name.toLowerCase().includes(query) ||
        hospital.registrationNumber.toLowerCase().includes(query) ||
        hospital.city.toLowerCase().includes(query) ||
        hospital.email.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        hospital.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [hospitals, search, statusFilter]);

  const verifiedCount = hospitals.filter(
    (hospital) => hospital.status === "Verified"
  ).length;

  const pendingCount = hospitals.filter(
    (hospital) => hospital.status === "Pending"
  ).length;

  const totalMedicines = hospitals.reduce(
    (total, hospital) => total + hospital.medicines,
    0
  );

  const handleStatusChange = (id, status) => {
    setHospitals((current) =>
      current.map((hospital) =>
        hospital.id === id
          ? { ...hospital, status }
          : hospital
      )
    );
  };

  return (
    <div className="admin-hospitals-page">

      {/* HEADER */}
      <header className="admin-page-header">
        <div>
          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>Hospitals</h1>

          <p>
            View and monitor hospitals registered with MediStock.
          </p>
        </div>

        <div className="admin-page-header-badge">
          🏥 {hospitals.length} Registered Hospitals
        </div>
      </header>


      {/* SUMMARY */}
      <section className="hospital-summary-grid">

        <div className="hospital-summary-card">
          <div className="hospital-summary-icon">
            🏥
          </div>

          <div>
            <span>Total Hospitals</span>
            <strong>{hospitals.length}</strong>
            <small>Registered on MediStock</small>
          </div>
        </div>


        <div className="hospital-summary-card">
          <div className="hospital-summary-icon verified">
            ✓
          </div>

          <div>
            <span>Verified Hospitals</span>
            <strong>{verifiedCount}</strong>
            <small>Legitimate institutions</small>
          </div>
        </div>


        <div className="hospital-summary-card">
          <div className="hospital-summary-icon pending">
            !
          </div>

          <div>
            <span>Pending Verification</span>
            <strong>{pendingCount}</strong>
            <small>Require admin review</small>
          </div>
        </div>


        <div className="hospital-summary-card">
          <div className="hospital-summary-icon medicine">
            💊
          </div>

          <div>
            <span>Total Medicine Units</span>
            <strong>
              {totalMedicines.toLocaleString()}
            </strong>
            <small>Across registered hospitals</small>
          </div>
        </div>

      </section>


      {/* HOSPITAL LIST */}
      <section className="hospital-list-section">

        <div className="hospital-list-header">

          <div>
            <h2>Registered Hospitals</h2>

            <p>
              Monitor registration status and hospital information.
            </p>
          </div>

        </div>


        {/* FILTERS */}
        <div className="hospital-filters">

          <div className="hospital-search">
            <span>🔎</span>

            <input
              type="text"
              placeholder="Search hospital, registration number or city..."
              value={search}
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
            <option value="All">All Status</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
          </select>

        </div>


        {/* TABLE */}
        <div className="hospital-table-wrapper">

          <table className="hospital-table">

            <thead>
              <tr>
                <th>Hospital</th>
                <th>Registration No.</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Medicines</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>


            <tbody>

              {filteredHospitals.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="hospital-empty"
                  >
                    <div>
                      <span>🔎</span>
                      <strong>No hospitals found</strong>
                      <p>
                        Try changing your search or filter.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredHospitals.map((hospital) => (

                  <tr key={hospital.id}>

                    <td>
                      <div className="hospital-name-cell">

                        <div className="hospital-avatar">
                          {hospital.name.charAt(0)}
                        </div>

                        <div>
                          <strong>{hospital.name}</strong>

                          <span>
                            Registered {hospital.joined}
                          </span>
                        </div>

                      </div>
                    </td>


                    <td>
                      <span className="registration-number">
                        {hospital.registrationNumber}
                      </span>
                    </td>


                    <td>
                      <div className="hospital-location">

                        <strong>
                          {hospital.city}
                        </strong>

                        <span>
                          {hospital.state}
                        </span>

                      </div>
                    </td>


                    <td>
                      <div className="hospital-contact">

                        <span>
                          {hospital.email}
                        </span>

                        <span>
                          {hospital.phone}
                        </span>

                      </div>
                    </td>


                    <td>
                      <strong>
                        {hospital.medicines.toLocaleString()}
                      </strong>
                    </td>


                    <td>

                      <span
                        className={`hospital-status ${
                          hospital.status.toLowerCase()
                        }`}
                      >
                        <span>
                          {hospital.status === "Verified"
                            ? "✓"
                            : "!"}
                        </span>

                        {hospital.status}
                      </span>

                    </td>


                    <td>

                      <button
                        className="hospital-view-button"
                        onClick={() =>
                          setSelectedHospital(hospital)
                        }
                      >
                        View Details
                      </button>

                    </td>

                  </tr>

                ))
              )}

            </tbody>

          </table>

        </div>

      </section>


      {/* DETAILS MODAL */}
      {selectedHospital && (

        <div
          className="hospital-modal-overlay"
          onClick={() => setSelectedHospital(null)}
        >

          <div
            className="hospital-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="hospital-modal-header">

              <div>
                <span className="admin-page-eyebrow">
                  HOSPITAL DETAILS
                </span>

                <h2>{selectedHospital.name}</h2>

                <p>
                  {selectedHospital.registrationNumber}
                </p>
              </div>

              <button
                className="hospital-modal-close"
                onClick={() =>
                  setSelectedHospital(null)
                }
              >
                ×
              </button>

            </div>


            <div className="hospital-detail-grid">

              <div>
                <span>Registration Number</span>
                <strong>
                  {selectedHospital.registrationNumber}
                </strong>
              </div>

              <div>
                <span>Status</span>

                <strong>
                  {selectedHospital.status}
                </strong>
              </div>

              <div>
                <span>Location</span>
                <strong>
                  {selectedHospital.city},{" "}
                  {selectedHospital.state}
                </strong>
              </div>

              <div>
                <span>Medicine Inventory</span>
                <strong>
                  {selectedHospital.medicines.toLocaleString()} units
                </strong>
              </div>

              <div>
                <span>Email</span>
                <strong>
                  {selectedHospital.email}
                </strong>
              </div>

              <div>
                <span>Phone</span>
                <strong>
                  {selectedHospital.phone}
                </strong>
              </div>

            </div>


            {selectedHospital.status === "Pending" && (

              <div className="hospital-modal-actions">

                <button
                  className="hospital-approve-button"
                  onClick={() => {
                    handleStatusChange(
                      selectedHospital.id,
                      "Verified"
                    );

                    setSelectedHospital({
                      ...selectedHospital,
                      status: "Verified",
                    });
                  }}
                >
                  ✓ Approve Hospital
                </button>


                <button
                  className="hospital-reject-button"
                  onClick={() => {
                    handleStatusChange(
                      selectedHospital.id,
                      "Rejected"
                    );

                    setSelectedHospital({
                      ...selectedHospital,
                      status: "Rejected",
                    });
                  }}
                >
                  ✕ Reject Hospital
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}