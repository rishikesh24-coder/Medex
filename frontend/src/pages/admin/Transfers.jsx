import React, { useMemo, useState } from "react";
import "./Transfers.css";
const initialTransfers = [
  {
    id: "TRF-2026-001",
    from: "City Hospital",
    to: "Apollo Care Hospital",
    medicine: "Paracetamol 500mg",
    category: "Tablets",
    batchNumber: "PCM-A123",
    quantity: 500,
    medicineAmount: 1750,
    logisticsCharge: 180,
    totalAmount: 1930,
    trackingId: "MED-784512",
    status: "In Transit",
    createdAt: "13 Aug 2026",
    estimatedDelivery: "15 Aug 2026",
  },
  {
    id: "TRF-2026-002",
    from: "Green Valley Hospital",
    to: "City Hospital",
    medicine: "Amoxicillin 250mg",
    category: "Capsules",
    batchNumber: "AMX-B442",
    quantity: 200,
    medicineAmount: 1200,
    logisticsCharge: 150,
    totalAmount: 1350,
    trackingId: "MED-784513",
    status: "Delivered",
    createdAt: "11 Aug 2026",
    estimatedDelivery: "13 Aug 2026",
  },
  {
    id: "TRF-2026-003",
    from: "LifeCare Hospital",
    to: "Sunrise Medical Centre",
    medicine: "Insulin Injection",
    category: "Injections",
    batchNumber: "INS-C881",
    quantity: 100,
    medicineAmount: 4500,
    logisticsCharge: 250,
    totalAmount: 4750,
    trackingId: "MED-784514",
    status: "Pickup Scheduled",
    createdAt: "13 Aug 2026",
    estimatedDelivery: "16 Aug 2026",
  },
  {
    id: "TRF-2026-004",
    from: "Apollo Care Hospital",
    to: "Green Valley Hospital",
    medicine: "Azithromycin 500mg",
    category: "Tablets",
    batchNumber: "AZI-D221",
    quantity: 300,
    medicineAmount: 2100,
    logisticsCharge: 175,
    totalAmount: 2275,
    trackingId: "MED-784515",
    status: "Delivered",
    createdAt: "09 Aug 2026",
    estimatedDelivery: "11 Aug 2026",
  },
];

const statusOptions = [
  "All",
  "Pickup Scheduled",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
];

export default function Transfers() {
  const [transfers, setTransfers] =
    useState(initialTransfers);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [selectedTransfer, setSelectedTransfer] =
    useState(null);


  const filteredTransfers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return transfers.filter((transfer) => {

      const matchesSearch =
        !query ||
        transfer.id.toLowerCase().includes(query) ||
        transfer.from.toLowerCase().includes(query) ||
        transfer.to.toLowerCase().includes(query) ||
        transfer.medicine.toLowerCase().includes(query) ||
        transfer.trackingId.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        transfer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transfers, search, statusFilter]);


  const totalTransferValue = transfers.reduce(
    (total, transfer) =>
      total + transfer.medicineAmount,
    0
  );

  const totalLogistics = transfers.reduce(
    (total, transfer) =>
      total + transfer.logisticsCharge,
    0
  );

  const activeTransfers = transfers.filter(
    (transfer) =>
      transfer.status !== "Delivered"
  ).length;

  const deliveredTransfers = transfers.filter(
    (transfer) =>
      transfer.status === "Delivered"
  ).length;


  const getNextStatus = (status) => {

    const flow = [
      "Pickup Scheduled",
      "Picked Up",
      "In Transit",
      "Out for Delivery",
      "Delivered",
    ];

    const index = flow.indexOf(status);

    if (index === -1 || index === flow.length - 1) {
      return status;
    }

    return flow[index + 1];
  };


  const advanceTransfer = (id) => {

    setTransfers((current) =>
      current.map((transfer) =>
        transfer.id === id
          ? {
              ...transfer,
              status: getNextStatus(
                transfer.status
              ),
            }
          : transfer
      )
    );

    setSelectedTransfer((current) => {

      if (!current || current.id !== id) {
        return current;
      }

      return {
        ...current,
        status: getNextStatus(
          current.status
        ),
      };
    });
  };


  return (
    <div className="transfers-page">

      {/* HEADER */}

      <header className="admin-page-header">

        <div>

          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>
            Medicine Transfers
          </h1>

          <p>
            Monitor medicine movement, transaction values,
            logistics and delivery status across hospitals.
          </p>

        </div>


        <div className="transfers-header-icon">
          🚚
        </div>

      </header>


      {/* SUMMARY */}

      <section className="transfers-summary-grid">

        <div className="transfers-summary-card">

          <div className="transfers-summary-icon active">
            🔄
          </div>

          <div>

            <span>
              Active Transfers
            </span>

            <strong>
              {activeTransfers}
            </strong>

            <small>
              Currently moving
            </small>

          </div>

        </div>


        <div className="transfers-summary-card">

          <div className="transfers-summary-icon delivered">
            ✓
          </div>

          <div>

            <span>
              Delivered
            </span>

            <strong>
              {deliveredTransfers}
            </strong>

            <small>
              Successfully completed
            </small>

          </div>

        </div>


        <div className="transfers-summary-card">

          <div className="transfers-summary-icon money">
            ₹
          </div>

          <div>

            <span>
              Medicine Value
            </span>

            <strong>
              ₹{totalTransferValue.toLocaleString()}
            </strong>

            <small>
              Across all transfers
            </small>

          </div>

        </div>


        <div className="transfers-summary-card">

          <div className="transfers-summary-icon logistics">
            📦
          </div>

          <div>

            <span>
              Logistics Charges
            </span>

            <strong>
              ₹{totalLogistics.toLocaleString()}
            </strong>

            <small>
              Delivery charges
            </small>

          </div>

        </div>

      </section>


      {/* TRANSFER FLOW */}

      <section className="transfer-flow-banner">

        <div className="transfer-flow-step">
          <span>🏥</span>
          <strong>Seller Hospital</strong>
        </div>

        <div className="transfer-flow-line">
          →
        </div>

        <div className="transfer-flow-step">
          <span>💊</span>
          <strong>Medicine</strong>
        </div>

        <div className="transfer-flow-line">
          →
        </div>

        <div className="transfer-flow-step">
          <span>🚚</span>
          <strong>Logistics</strong>
        </div>

        <div className="transfer-flow-line">
          →
        </div>

        <div className="transfer-flow-step">
          <span>🏥</span>
          <strong>Buyer Hospital</strong>
        </div>

      </section>


      {/* TRANSFER LIST */}

      <section className="transfers-list-section">

        <div className="transfers-list-header">

          <div>

            <h2>
              Transfer History
            </h2>

            <p>
              Monitor all medicine transfers between hospitals.
            </p>

          </div>

          <span className="transfers-count">
            {filteredTransfers.length} Transfers
          </span>

        </div>


        {/* FILTERS */}

        <div className="transfers-filters">

          <div className="transfers-search">

            <span>
              🔎
            </span>

            <input
              type="text"
              value={search}
              placeholder="Search transfer, hospital, medicine or tracking ID..."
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

            {statusOptions.map((status) => (
              <option
                key={status}
                value={status}
              >
                {status === "All"
                  ? "All Status"
                  : status}
              </option>
            ))}

          </select>

        </div>


        {/* TABLE */}

        <div className="transfers-table-wrapper">

          <table className="transfers-table">

            <thead>

              <tr>

                <th>
                  Transfer
                </th>

                <th>
                  From
                </th>

                <th>
                  To
                </th>

                <th>
                  Medicine
                </th>

                <th>
                  Quantity
                </th>

                <th>
                  Amount
                </th>

                <th>
                  Status
                </th>

                <th>
                  Track
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredTransfers.length === 0 ? (

                <tr>

                  <td
                    colSpan="8"
                    className="transfers-empty"
                  >

                    <div>

                      <span>
                        🔎
                      </span>

                      <strong>
                        No transfers found
                      </strong>

                      <p>
                        Try changing your search or status filter.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                filteredTransfers.map(
                  (transfer) => (

                    <tr key={transfer.id}>

                      {/* TRANSFER */}

                      <td>

                        <div className="transfer-id-cell">

                          <strong>
                            {transfer.id}
                          </strong>

                          <span>
                            {transfer.createdAt}
                          </span>

                        </div>

                      </td>


                      {/* FROM */}

                      <td>

                        <div className="transfer-hospital-cell">

                          <span className="transfer-hospital-icon">
                            🏥
                          </span>

                          <strong>
                            {transfer.from}
                          </strong>

                        </div>

                      </td>


                      {/* TO */}

                      <td>

                        <div className="transfer-hospital-cell">

                          <span className="transfer-hospital-icon">
                            🏥
                          </span>

                          <strong>
                            {transfer.to}
                          </strong>

                        </div>

                      </td>


                      {/* MEDICINE */}

                      <td>

                        <div className="transfer-medicine-cell">

                          <strong>
                            {transfer.medicine}
                          </strong>

                          <span>
                            Batch: {transfer.batchNumber}
                          </span>

                        </div>

                      </td>


                      {/* QUANTITY */}

                      <td>

                        <strong>
                          {transfer.quantity.toLocaleString()}
                        </strong>

                        <span className="transfer-category">
                          {transfer.category}
                        </span>

                      </td>


                      {/* AMOUNT */}

                      <td>

                        <div className="transfer-amount-cell">

                          <strong>
                            ₹{transfer.totalAmount.toLocaleString()}
                          </strong>

                          <span>
                            Medicine ₹
                            {transfer.medicineAmount.toLocaleString()}
                          </span>

                          <span>
                            Logistics ₹
                            {transfer.logisticsCharge.toLocaleString()}
                          </span>

                        </div>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={`transfer-status ${transfer.status
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        >

                          {transfer.status ===
                            "Delivered" && "✓"}

                          {transfer.status ===
                            "In Transit" && "→"}

                          {transfer.status ===
                            "Pickup Scheduled" && "⏳"}

                          {transfer.status ===
                            "Picked Up" && "📦"}

                          {transfer.status ===
                            "Out for Delivery" && "🚚"}

                          {transfer.status}

                        </span>

                      </td>


                      {/* TRACK */}

                      <td>

                        <button
                          className="transfer-track-button"
                          onClick={() =>
                            setSelectedTransfer(
                              transfer
                            )
                          }
                        >
                          Track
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


      {/* TRACKING MODAL */}

      {selectedTransfer && (

        <div
          className="transfer-modal-overlay"
          onClick={() =>
            setSelectedTransfer(null)
          }
        >

          <div
            className="transfer-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* HEADER */}

            <div className="transfer-modal-header">

              <div>

                <span className="admin-page-eyebrow">
                  TRANSFER TRACKING
                </span>

                <h2>
                  {selectedTransfer.id}
                </h2>

                <p>
                  Tracking ID:{" "}
                  <strong>
                    {selectedTransfer.trackingId}
                  </strong>
                </p>

              </div>


              <button
                className="transfer-modal-close"
                onClick={() =>
                  setSelectedTransfer(null)
                }
              >
                ×
              </button>

            </div>


            {/* ROUTE */}

            <div className="transfer-route">

              <div className="transfer-route-point">

                <div className="transfer-route-icon">
                  🏥
                </div>

                <strong>
                  {selectedTransfer.from}
                </strong>

                <span>
                  Seller Hospital
                </span>

              </div>


              <div className="transfer-route-arrow">
                →
              </div>


              <div className="transfer-route-point">

                <div className="transfer-route-icon logistics">
                  🚚
                </div>

                <strong>
                  Logistics
                </strong>

                <span>
                  Delivery Network
                </span>

              </div>


              <div className="transfer-route-arrow">
                →
              </div>


              <div className="transfer-route-point">

                <div className="transfer-route-icon">
                  🏥
                </div>

                <strong>
                  {selectedTransfer.to}
                </strong>

                <span>
                  Buyer Hospital
                </span>

              </div>

            </div>


            {/* STATUS TIMELINE */}

            <div className="transfer-timeline">

              <TrackingStep
                label="Transfer Created"
                description="Medicine transfer has been created."
                completed
              />

              <TrackingStep
                label="Pickup Scheduled"
                description="Logistics pickup has been scheduled."
                completed={[
                  "Pickup Scheduled",
                  "Picked Up",
                  "In Transit",
                  "Out for Delivery",
                  "Delivered",
                ].includes(
                  selectedTransfer.status
                )}
              />

              <TrackingStep
                label="Picked Up"
                description="Medicine has been collected from seller."
                completed={[
                  "Picked Up",
                  "In Transit",
                  "Out for Delivery",
                  "Delivered",
                ].includes(
                  selectedTransfer.status
                )}
              />

              <TrackingStep
                label="In Transit"
                description="Medicine is moving to the buyer hospital."
                completed={[
                  "In Transit",
                  "Out for Delivery",
                  "Delivered",
                ].includes(
                  selectedTransfer.status
                )}
              />

              <TrackingStep
                label="Out for Delivery"
                description="Medicine is near the destination."
                completed={[
                  "Out for Delivery",
                  "Delivered",
                ].includes(
                  selectedTransfer.status
                )}
              />

              <TrackingStep
                label="Delivered"
                description="Medicine has reached the buyer hospital."
                completed={
                  selectedTransfer.status ===
                  "Delivered"
                }
              />

            </div>


            {/* TRANSFER INFORMATION */}

            <div className="transfer-detail-grid">

              <div>
                <span>
                  Medicine
                </span>

                <strong>
                  {selectedTransfer.medicine}
                </strong>
              </div>


              <div>
                <span>
                  Batch Number
                </span>

                <strong>
                  {selectedTransfer.batchNumber}
                </strong>
              </div>


              <div>
                <span>
                  Quantity
                </span>

                <strong>
                  {selectedTransfer.quantity.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Medicine Amount
                </span>

                <strong>
                  ₹{selectedTransfer.medicineAmount.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Logistics Charge
                </span>

                <strong>
                  ₹{selectedTransfer.logisticsCharge.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Final Amount
                </span>

                <strong>
                  ₹{selectedTransfer.totalAmount.toLocaleString()}
                </strong>
              </div>

            </div>


            {/* ESTIMATE */}

            <div className="transfer-delivery-info">

              <div>
                <span>
                  Estimated Delivery
                </span>

                <strong>
                  {selectedTransfer.estimatedDelivery}
                </strong>
              </div>

              <span>
                🚚 Tracking provided by logistics partner
              </span>

            </div>


            {/* DEMO STATUS CONTROL */}

            {selectedTransfer.status !==
              "Delivered" && (

              <button
                className="transfer-update-button"
                onClick={() =>
                  advanceTransfer(
                    selectedTransfer.id
                  )
                }
              >
                Advance Transfer Status →
              </button>

            )}

          </div>

        </div>

      )}

    </div>
  );
}


/* =========================================================
   TRACKING STEP
   ========================================================= */

function TrackingStep({
  label,
  description,
  completed,
}) {

  return (
    <div
      className={`tracking-step ${
        completed ? "completed" : ""
      }`}
    >

      <div className="tracking-step-marker">
        {completed ? "✓" : ""}
      </div>

      <div className="tracking-step-content">

        <strong>
          {label}
        </strong>

        <span>
          {description}
        </span>

      </div>

    </div>
  );
}