import React, { useState } from "react";
import "./HospitalVerification.css";
const initialApplications = [
  {
    id: 1,
    hospitalName: "Sunrise Medical Centre",
    registrationNumber: "HSP-2026-003",
    contactPerson: "Dr. Priya Sharma",
    email: "admin@sunrisemedical.com",
    phone: "+91 98765 43210",
    city: "Pune",
    state: "Maharashtra",
    submittedDate: "13 Aug 2026",
    status: "Pending",
    documents: {
      registrationCertificate: true,
      hospitalLicense: true,
      gstCertificate: true,
      authorizationLetter: true,
    },
  },
  {
    id: 2,
    hospitalName: "LifeCare Hospital",
    registrationNumber: "HSP-2026-005",
    contactPerson: "Dr. Rahul Mehta",
    email: "contact@lifecare.com",
    phone: "+91 90000 11223",
    city: "Hyderabad",
    state: "Telangana",
    submittedDate: "13 Aug 2026",
    status: "Pending",
    documents: {
      registrationCertificate: true,
      hospitalLicense: true,
      gstCertificate: true,
      authorizationLetter: true,
    },
  },
  {
    id: 3,
    hospitalName: "City Hospital",
    registrationNumber: "HSP-2026-001",
    contactPerson: "Dr. Arjun Patel",
    email: "admin@cityhospital.com",
    phone: "+91 99887 66554",
    city: "Mumbai",
    state: "Maharashtra",
    submittedDate: "12 Aug 2026",
    status: "Verified",
    documents: {
      registrationCertificate: true,
      hospitalLicense: true,
      gstCertificate: true,
      authorizationLetter: true,
    },
  },
];

export default function HospitalVerification() {
  const [applications, setApplications] = useState(
    initialApplications
  );

  const [selectedApplication, setSelectedApplication] =
    useState(null);

  const [rejectionReason, setRejectionReason] =
    useState("");

  const [showRejectBox, setShowRejectBox] =
    useState(false);

  const pendingCount = applications.filter(
    (application) => application.status === "Pending"
  ).length;

  const verifiedCount = applications.filter(
    (application) => application.status === "Verified"
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected"
  ).length;


  const approveHospital = (id) => {
    setApplications((current) =>
      current.map((application) =>
        application.id === id
          ? {
              ...application,
              status: "Verified",
            }
          : application
      )
    );

    setSelectedApplication(null);
    setShowRejectBox(false);
    setRejectionReason("");
  };


  const rejectHospital = (id) => {
    if (!rejectionReason.trim()) {
      return;
    }

    setApplications((current) =>
      current.map((application) =>
        application.id === id
          ? {
              ...application,
              status: "Rejected",
            }
          : application
      )
    );

    setSelectedApplication(null);
    setShowRejectBox(false);
    setRejectionReason("");
  };


  const openReview = (application) => {
    setSelectedApplication(application);
    setShowRejectBox(false);
    setRejectionReason("");
  };


  return (
    <div className="hospital-verification-page">

      {/* PAGE HEADER */}

      <header className="verification-page-header">

        <div>
          <span className="verification-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>
            Hospital Verification
          </h1>

          <p>
            Review hospital registration documents and verify
            their legitimacy before granting marketplace access.
          </p>
        </div>

        <div className="verification-header-icon">
          ✅
        </div>

      </header>


      {/* SUMMARY */}

      <section className="verification-summary-grid">

        <div className="verification-summary-card">

          <div className="verification-summary-icon pending">
            ⏳
          </div>

          <div>
            <span>Pending Review</span>
            <strong>{pendingCount}</strong>
            <small>Applications awaiting verification</small>
          </div>

        </div>


        <div className="verification-summary-card">

          <div className="verification-summary-icon verified">
            ✓
          </div>

          <div>
            <span>Verified Hospitals</span>
            <strong>{verifiedCount}</strong>
            <small>Approved healthcare institutions</small>
          </div>

        </div>


        <div className="verification-summary-card">

          <div className="verification-summary-icon rejected">
            ✕
          </div>

          <div>
            <span>Rejected</span>
            <strong>{rejectedCount}</strong>
            <small>Applications not approved</small>
          </div>

        </div>

      </section>


      {/* VERIFICATION INFORMATION */}

      <section className="verification-info-banner">

        <div className="verification-info-icon">
          🔐
        </div>

        <div>
          <strong>
            Hospital legitimacy verification
          </strong>

          <p>
            Review the submitted registration and licensing
            documents before approving a hospital. Official
            ABDM or other authorized verification services can
            be integrated here when the backend/API connection
            is implemented.
          </p>
        </div>

      </section>


      {/* APPLICATIONS */}

      <section className="verification-list-section">

        <div className="verification-list-header">

          <div>
            <h2>
              Verification Applications
            </h2>

            <p>
              Hospitals waiting for administrative verification.
            </p>
          </div>

          <span className="verification-count">
            {applications.length} Applications
          </span>

        </div>


        <div className="verification-table-wrapper">

          <table className="verification-table">

            <thead>
              <tr>
                <th>Hospital</th>
                <th>Registration</th>
                <th>Location</th>
                <th>Documents</th>
                <th>Submitted</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>


            <tbody>

              {applications.map((application) => {

                const documents = Object.values(
                  application.documents
                );

                const completedDocuments =
                  documents.filter(Boolean).length;

                return (
                  <tr key={application.id}>

                    {/* HOSPITAL */}

                    <td>

                      <div className="verification-hospital-cell">

                        <div className="verification-hospital-avatar">
                          {application.hospitalName.charAt(0)}
                        </div>

                        <div>
                          <strong>
                            {application.hospitalName}
                          </strong>

                          <span>
                            {application.contactPerson}
                          </span>
                        </div>

                      </div>

                    </td>


                    {/* REGISTRATION */}

                    <td>
                      <span className="verification-registration">
                        {application.registrationNumber}
                      </span>
                    </td>


                    {/* LOCATION */}

                    <td>

                      <div className="verification-location">

                        <strong>
                          {application.city}
                        </strong>

                        <span>
                          {application.state}
                        </span>

                      </div>

                    </td>


                    {/* DOCUMENTS */}

                    <td>

                      <span
                        className={
                          completedDocuments ===
                          documents.length
                            ? "documents-complete"
                            : "documents-incomplete"
                        }
                      >
                        {completedDocuments}/{documents.length}
                        {" "}Complete
                      </span>

                    </td>


                    {/* DATE */}

                    <td>
                      {application.submittedDate}
                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={`verification-status ${
                          application.status.toLowerCase()
                        }`}
                      >
                        {application.status === "Pending" && "⏳"}

                        {application.status === "Verified" && "✓"}

                        {application.status === "Rejected" && "✕"}

                        {application.status}
                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <button
                        className="verification-review-button"
                        onClick={() =>
                          openReview(application)
                        }
                      >
                        Review
                      </button>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

      </section>


      {/* REVIEW MODAL */}

      {selectedApplication && (

        <div
          className="verification-modal-overlay"
          onClick={() =>
            setSelectedApplication(null)
          }
        >

          <div
            className="verification-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="verification-modal-header">

              <div>

                <span className="verification-eyebrow">
                  VERIFICATION REVIEW
                </span>

                <h2>
                  {selectedApplication.hospitalName}
                </h2>

                <p>
                  {selectedApplication.registrationNumber}
                </p>

              </div>


              <button
                className="verification-modal-close"
                onClick={() =>
                  setSelectedApplication(null)
                }
              >
                ×
              </button>

            </div>


            {/* HOSPITAL INFORMATION */}

            <div className="verification-detail-section">

              <h3>
                Hospital Information
              </h3>


              <div className="verification-detail-grid">

                <div>
                  <span>Hospital Name</span>
                  <strong>
                    {selectedApplication.hospitalName}
                  </strong>
                </div>


                <div>
                  <span>Registration Number</span>
                  <strong>
                    {selectedApplication.registrationNumber}
                  </strong>
                </div>


                <div>
                  <span>Contact Person</span>
                  <strong>
                    {selectedApplication.contactPerson}
                  </strong>
                </div>


                <div>
                  <span>Email</span>
                  <strong>
                    {selectedApplication.email}
                  </strong>
                </div>


                <div>
                  <span>Phone</span>
                  <strong>
                    {selectedApplication.phone}
                  </strong>
                </div>


                <div>
                  <span>Location</span>
                  <strong>
                    {selectedApplication.city},{" "}
                    {selectedApplication.state}
                  </strong>
                </div>

              </div>

            </div>


            {/* DOCUMENTS */}

            <div className="verification-detail-section">

              <div className="verification-documents-heading">

                <div>
                  <h3>
                    Submitted Documents
                  </h3>

                  <p>
                    Review each document before making a
                    verification decision.
                  </p>
                </div>

              </div>


              <div className="verification-documents-list">

                <DocumentRow
                  label="Hospital Registration Certificate"
                  available={
                    selectedApplication.documents
                      .registrationCertificate
                  }
                />

                <DocumentRow
                  label="Hospital License"
                  available={
                    selectedApplication.documents
                      .hospitalLicense
                  }
                />

                <DocumentRow
                  label="GST Certificate"
                  available={
                    selectedApplication.documents
                      .gstCertificate
                  }
                />

                <DocumentRow
                  label="Authorization Letter"
                  available={
                    selectedApplication.documents
                      .authorizationLetter
                  }
                />

              </div>

            </div>


            {/* ALREADY VERIFIED */}

            {selectedApplication.status === "Verified" && (

              <div className="verification-approved-message">

                <span>✓</span>

                <div>
                  <strong>
                    Hospital Verified
                  </strong>

                  <p>
                    This hospital has already been approved
                    and can participate in the MediStock network.
                  </p>
                </div>

              </div>

            )}


            {/* REJECTED */}

            {selectedApplication.status === "Rejected" && (

              <div className="verification-rejected-message">

                <span>✕</span>

                <div>
                  <strong>
                    Application Rejected
                  </strong>

                  <p>
                    This hospital is currently not approved
                    for participation in the MediStock network.
                  </p>
                </div>

              </div>

            )}


            {/* ACTIONS */}

            {selectedApplication.status === "Pending" && (

              <div className="verification-modal-actions">

                {!showRejectBox ? (

                  <>
                    <button
                      className="verification-reject-button"
                      onClick={() =>
                        setShowRejectBox(true)
                      }
                    >
                      ✕ Reject Application
                    </button>


                    <button
                      className="verification-approve-button"
                      onClick={() =>
                        approveHospital(
                          selectedApplication.id
                        )
                      }
                    >
                      ✓ Verify Hospital
                    </button>
                  </>

                ) : (

                  <div className="verification-rejection-form">

                    <label>
                      Rejection Reason
                    </label>

                    <textarea
                      value={rejectionReason}
                      onChange={(event) =>
                        setRejectionReason(
                          event.target.value
                        )
                      }
                      placeholder="Enter the reason for rejecting this hospital application..."
                      rows="4"
                    />


                    <div className="verification-rejection-actions">

                      <button
                        className="verification-cancel-button"
                        onClick={() => {
                          setShowRejectBox(false);
                          setRejectionReason("");
                        }}
                      >
                        Cancel
                      </button>


                      <button
                        className="verification-confirm-reject-button"
                        onClick={() =>
                          rejectHospital(
                            selectedApplication.id
                          )
                        }
                      >
                        Confirm Rejection
                      </button>

                    </div>

                  </div>

                )}

              </div>

            )}

          </div>

        </div>

      )}

    </div>
  );
}


/* =========================================================
   DOCUMENT ROW
   ========================================================= */

function DocumentRow({ label, available }) {
  return (
    <div className="verification-document-row">

      <div className="verification-document-icon">
        📄
      </div>

      <div className="verification-document-name">

        <strong>
          {label}
        </strong>

        <span>
          {available
            ? "Document submitted"
            : "Document missing"}
        </span>

      </div>


      <span
        className={
          available
            ? "document-status submitted"
            : "document-status missing"
        }
      >
        {available ? "✓ Submitted" : "✕ Missing"}
      </span>


      {available && (

        <button
          className="document-view-button"
          type="button"
          onClick={() => {
            alert(
              "Document preview will be connected to the uploaded document storage/API."
            );
          }}
        >
          View
        </button>

      )}

    </div>
  );
}