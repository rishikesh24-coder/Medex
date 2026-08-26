import React, { useMemo, useState } from "react";
import "./HospitalInventory.css";
import { createMedicine } from "../services/medicineService";
const initialInventory = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    genericName: "Paracetamol",
    category: "Tablets",
    batchNumber: "PCM-A123",
    quantity: 500,
    minimumStock: 100,
    initialCost: 5,
    sellingPrice: 3.5,
    concession: 30,
    expiryDate: "15 Sep 2026",
    status: "Listed",
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    genericName: "Amoxicillin",
    category: "Capsules",
    batchNumber: "AMX-B442",
    quantity: 45,
    minimumStock: 100,
    initialCost: 8,
    sellingPrice: 5.6,
    concession: 30,
    expiryDate: "18 Nov 2026",
    status: "Not Listed",
  },
  {
    id: 3,
    name: "Insulin Injection",
    genericName: "Human Insulin",
    category: "Injections",
    batchNumber: "INS-C881",
    quantity: 18,
    minimumStock: 50,
    initialCost: 55,
    sellingPrice: 42,
    concession: 24,
    expiryDate: "20 Dec 2026",
    status: "Not Listed",
  },
  {
    id: 4,
    name: "Azithromycin 500mg",
    genericName: "Azithromycin",
    category: "Tablets",
    batchNumber: "AZI-D221",
    quantity: 200,
    minimumStock: 75,
    initialCost: 12,
    sellingPrice: 8,
    concession: 33,
    expiryDate: "30 Oct 2026",
    status: "Listed",
  },
  {
    id: 5,
    name: "Ceftriaxone 1g",
    genericName: "Ceftriaxone",
    category: "Injections",
    batchNumber: "CEF-E109",
    quantity: 75,
    minimumStock: 50,
    initialCost: 120,
    sellingPrice: 82,
    concession: 32,
    expiryDate: "05 Oct 2026",
    status: "Not Listed",
  },
  {
    id: 6,
    name: "Cough Syrup 100ml",
    genericName: "Dextromethorphan",
    category: "Syrups",
    batchNumber: "CS-F204",
    quantity: 150,
    minimumStock: 50,
    initialCost: 90,
    sellingPrice: 68,
    concession: 24,
    expiryDate: "25 Jan 2027",
    status: "Listed",
  },
  {
    id: 7,
    name: "Ranitidine 150mg",
    genericName: "Ranitidine",
    category: "Tablets",
    batchNumber: "RAN-X410",
    quantity: 120,
    minimumStock: 25,
    initialCost: 6,
    sellingPrice: 4,
    concession: 33,
    expiryDate: "15 Jul 2026",
    status: "Not Listed",
  },
];

const categories = [
  "All",
  "Tablets",
  "Capsules",
  "Injections",
  "Syrups",
  "Other",
];

const getDaysUntilExpiry = (expiryDate) => {
  const expiry = new Date(expiryDate);
  if (Number.isNaN(expiry.getTime())) return null;
  return Math.ceil((expiry.getTime() - Date.now()) / 86400000);
};

export default function HospitalInventory() {
  const [inventory, setInventory] =
    useState(initialInventory);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [stockFilter, setStockFilter] =
    useState("All");

  const [selectedMedicine, setSelectedMedicine] =
    useState(null);

  const [showListingForm, setShowListingForm] =
    useState(false);

  const [listingMedicine, setListingMedicine] =
    useState(null);

  const [showAddMedicineForm, setShowAddMedicineForm] =
    useState(false);

  const [newMedicine, setNewMedicine] = useState({
    name: "",
    brandName: "",
    genericName: "",
    strength: "",
    category: "Tablets",
    batchNumber: "",
    quantity: "",
    minimumStock: "",
    initialCost: "",
    sellingPrice: "",
    manufacturingDate: "",
    expiryDate: "",
    supplierName: "",
    invoiceNumber: "",
    bill: null,
  });

  const [addMedicineError, setAddMedicineError] = useState("");


  /* =====================================================
     SUMMARY
  ===================================================== */

  const totalUnits = inventory.reduce(
    (total, medicine) =>
      total + medicine.quantity,
    0
  );

  const listedCount = inventory.filter(
    (medicine) =>
      medicine.status === "Listed"
  ).length;

  const lowStockCount = inventory.filter(
    (medicine) =>
      medicine.quantity <= medicine.minimumStock
  ).length;

  const smartInsights = useMemo(() => {
    const lowStock = inventory.filter(
      (medicine) => medicine.quantity <= medicine.minimumStock
    );
    const expiringSoon = inventory.filter((medicine) => {
      const days = getDaysUntilExpiry(medicine.expiryDate);
      return days !== null && days >= 0 && days <= 90;
    });
    const missingBills = inventory.filter((medicine) => !medicine.bill);

    return { lowStock, expiringSoon, missingBills };
  }, [inventory]);


  /* =====================================================
     FILTER
  ===================================================== */

  const filteredInventory = useMemo(() => {
    const query = search.trim().toLowerCase();

    return inventory.filter((medicine) => {

      const matchesSearch =
        !query ||
        medicine.name
          .toLowerCase()
          .includes(query) ||
        medicine.genericName
          .toLowerCase()
          .includes(query) ||
        medicine.batchNumber
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        category === "All" ||
        medicine.category === category;

      const isLowStock =
        medicine.quantity <=
        medicine.minimumStock;

      const matchesStock =
        stockFilter === "All" ||
        (stockFilter === "Low Stock" &&
          isLowStock) ||
        (stockFilter === "Healthy Stock" &&
          !isLowStock);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [
    inventory,
    search,
    category,
    stockFilter,
  ]);


  /* =====================================================
     LIST MEDICINE
  ===================================================== */

  const openListingForm = (medicine) => {
    setListingMedicine(medicine);
    setShowListingForm(true);
  };


  const submitListing = () => {
    if (!listingMedicine) {
      return;
    }

    setInventory((current) =>
      current.map((medicine) =>
        medicine.id === listingMedicine.id
          ? {
              ...medicine,
              status: "Listed",
              sellingPrice:
                listingMedicine.sellingPrice,
              concession:
                listingMedicine.concession,
            }
          : medicine
      )
    );

    setShowListingForm(false);
    setListingMedicine(null);
  };


  /* =====================================================
     REMOVE LISTING
  ===================================================== */

  const removeListing = (id) => {
    setInventory((current) =>
      current.map((medicine) =>
        medicine.id === id
          ? {
              ...medicine,
              status: "Not Listed",
            }
          : medicine
      )
    );
  };

  const handleNewMedicineChange = (event) => {
    const { name, value, files } = event.target;
    setNewMedicine((current) => ({
      ...current,
      [name]: files ? files[0] : value,
    }));
  };

  const addMedicine = async (event) => {
    event.preventDefault();
    setAddMedicineError("");

    if (!newMedicine.bill) {
      setAddMedicineError("Please upload the medicine purchase bill.");
      return;
    }

    if (newMedicine.manufacturingDate >= newMedicine.expiryDate) {
      setAddMedicineError("Expiry date must be later than manufacturing date.");
      return;
    }

    if (newMedicine.bill.size > 10 * 1024 * 1024) {
      setAddMedicineError("Purchase bill must be smaller than 10 MB.");
      return;
    }

    const medicine = {
      ...newMedicine,
      id: Date.now(),
      quantity: Number(newMedicine.quantity),
      minimumStock: Number(newMedicine.minimumStock),
      initialCost: Number(newMedicine.initialCost),
      sellingPrice: Number(newMedicine.sellingPrice),
      status: "Not Listed",
    };

    try {
      const savedMedicine = await createMedicine({
        ...medicine,
        bill: {
          name: medicine.bill.name,
          type: medicine.bill.type,
          size: medicine.bill.size,
        },
      });
      setInventory((current) => [savedMedicine, ...current]);
    } catch (error) {
      setAddMedicineError(`Could not save medicine: ${error.message}`);
      return;
    }

    setShowAddMedicineForm(false);
    setNewMedicine({
      name: "", brandName: "", genericName: "", strength: "",
      category: "Tablets", batchNumber: "", quantity: "",
      minimumStock: "", initialCost: "", sellingPrice: "",
      manufacturingDate: "", expiryDate: "", supplierName: "",
      invoiceNumber: "", bill: null,
    });
  };


  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <div className="hospital-inventory-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="hospital-inventory-header">

        <div>

          <span className="hospital-dashboard-eyebrow">
            HOSPITAL PORTAL
          </span>

          <h1>
            Medicine Inventory
          </h1>

          <p>
            Manage your medicine stock, batches, expiry dates
            and marketplace listings.
          </p>

        </div>


        <div className="hospital-inventory-hospital">

          <div className="hospital-inventory-avatar">
            C
          </div>

          <div>

            <strong>
              City Hospital
            </strong>

            <span>
              Verified
            </span>

          </div>

        </div>

      </header>


      {/* =================================================
          SUMMARY
      ================================================= */}

      <section className="hospital-inventory-summary">

        <div className="hospital-inventory-summary-card">

          <div className="inventory-summary-icon">
            📦
          </div>

          <div>

            <span>
              Total Inventory
            </span>

            <strong>
              {totalUnits.toLocaleString()}
            </strong>

            <small>
              Units across all medicines
            </small>

          </div>

        </div>


        <div className="hospital-inventory-summary-card">

          <div className="inventory-summary-icon listed">
            🏷️
          </div>

          <div>

            <span>
              Active Listings
            </span>

            <strong>
              {listedCount}
            </strong>

            <small>
              Medicines available to other hospitals
            </small>

          </div>

        </div>


        <div className="hospital-inventory-summary-card">

          <div className="inventory-summary-icon low">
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


        <div className="hospital-inventory-summary-card">

          <div className="inventory-summary-icon expiry">
            ⏳
          </div>

          <div>

            <span>
              Expiry Monitoring
            </span>

            <strong>
              Active
            </strong>

            <small>
              Automatic expiry alerts enabled
            </small>

          </div>

        </div>

      </section>


      {/* =================================================
          EXPLANATION
      ================================================= */}

      <section className="hospital-inventory-info">

        <div className="hospital-inventory-info-icon">
          💡
        </div>

        <div>

          <strong>
            List excess medicine before it expires
          </strong>

          <p>
            Medicines with excess stock can be listed for
            other verified hospitals. The listing includes
            the batch number, expiry date, original cost,
            concession and final selling price.
          </p>

        </div>

      </section>

      <section className="inventory-smart-assistant" aria-label="Smart inventory assistant">
        <div className="inventory-smart-heading">
          <div className="inventory-smart-icon">✦</div>
          <div>
            <span className="hospital-dashboard-eyebrow">SMART INVENTORY ASSISTANT</span>
            <h2>Automated stock recommendations</h2>
            <p>Live checks based on quantity, minimum stock, expiry dates and uploaded bills.</p>
          </div>
          <span className="inventory-automation-status">● Monitoring active</span>
        </div>

        <div className="inventory-smart-insights">
          <button
            type="button"
            className="inventory-smart-insight"
            onClick={() => setStockFilter("Low Stock")}
          >
            <strong>{smartInsights.lowStock.length}</strong>
            <span>Replenishment recommendations</span>
            <small>Review low stock →</small>
          </button>
          <button
            type="button"
            className="inventory-smart-insight"
            onClick={() => setSearch("")}
          >
            <strong>{smartInsights.expiringSoon.length}</strong>
            <span>Batches expiring within 90 days</span>
            <small>Prioritize these batches</small>
          </button>
          <div className="inventory-smart-insight">
            <strong>{smartInsights.missingBills.length}</strong>
            <span>Records needing bill verification</span>
            <small>Required for audit readiness</small>
          </div>
        </div>
      </section>


      {/* =================================================
          INVENTORY SECTION
      ================================================= */}

      <section className="hospital-inventory-section">

        <div className="hospital-inventory-section-header">

          <div>

            <h2>
              Current Inventory
            </h2>

            <p>
              All medicines currently recorded at your hospital.
            </p>

          </div>

          <span className="hospital-inventory-count">
            {filteredInventory.length} Medicines
          </span>

          <button
            type="button"
            className="inventory-add-button"
            onClick={() => {
              setAddMedicineError("");
              setShowAddMedicineForm(true);
            }}
          >
            + Add Medicine
          </button>

        </div>


        {/* FILTERS */}

        <div className="hospital-inventory-filters">

          <div className="hospital-inventory-search">

            <span>
              🔎
            </span>

            <input
              type="text"
              value={search}
              placeholder="Search medicine or batch number..."
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>


          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >

            {categories.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}

          </select>


          <select
            value={stockFilter}
            onChange={(event) =>
              setStockFilter(event.target.value)
            }
          >

            <option value="All">
              All Stock
            </option>

            <option value="Low Stock">
              Low Stock
            </option>

            <option value="Healthy Stock">
              Healthy Stock
            </option>

          </select>

        </div>


        {/* TABLE */}

        <div className="hospital-inventory-table-wrapper">

          <table className="hospital-inventory-table">

            <thead>

              <tr>

                <th>
                  Medicine
                </th>

                <th>
                  Batch
                </th>

                <th>
                  Category
                </th>

                <th>
                  Quantity
                </th>

                <th>
                  Initial Cost
                </th>

                <th>
                  Selling Price
                </th>

                <th>
                  Expiry Date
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

              {filteredInventory.length === 0 ? (

                <tr>

                  <td
                    colSpan="9"
                    className="hospital-inventory-empty"
                  >

                    <div>

                      <span>
                        🔎
                      </span>

                      <strong>
                        No medicines found
                      </strong>

                      <p>
                        Try changing your search or filters.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                filteredInventory.map(
                  (medicine) => {

                    const lowStock =
                      medicine.quantity <=
                      medicine.minimumStock;

                    return (

                      <tr key={medicine.id}>

                        {/* MEDICINE */}

                        <td>

                          <div className="inventory-medicine-cell">

                            <div className="inventory-medicine-icon">
                              {medicine.category ===
                              "Injections"
                                ? "💉"
                                : medicine.category ===
                                  "Syrups"
                                ? "🧴"
                                : "💊"}
                            </div>

                            <div>

                              <strong>
                                {medicine.name}
                              </strong>

                              <span>
                                {medicine.genericName}
                              </span>

                            </div>

                          </div>

                        </td>


                        {/* BATCH */}

                        <td>

                          <span className="inventory-batch">
                            {medicine.batchNumber}
                          </span>

                        </td>


                        {/* CATEGORY */}

                        <td>

                          <span className="inventory-category">
                            {medicine.category}
                          </span>

                        </td>


                        {/* QUANTITY */}

                        <td>

                          <div className="inventory-quantity">

                            <strong>
                              {medicine.quantity.toLocaleString()}
                            </strong>

                            {lowStock && (
                              <span>
                                Low stock
                              </span>
                            )}

                          </div>

                        </td>


                        {/* INITIAL COST */}

                        <td>

                          <strong>
                            ₹{medicine.initialCost}
                          </strong>

                        </td>


                        {/* SELLING PRICE */}

                        <td>

                          <div className="inventory-selling-price">

                            <strong>
                              ₹{medicine.sellingPrice}
                            </strong>

                            <span>
                              {medicine.concession}% off
                            </span>

                          </div>

                        </td>


                        {/* EXPIRY */}

                        <td>

                          <strong className="inventory-expiry">
                            {medicine.expiryDate}
                          </strong>

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={`inventory-listing-status ${
                              medicine.status === "Listed"
                                ? "listed"
                                : "not-listed"
                            }`}
                          >
                            {medicine.status === "Listed"
                              ? "✓ Listed"
                              : "Not Listed"}
                          </span>

                        </td>


                        {/* ACTION */}

                        <td>

                          <div className="inventory-actions">

                            <button
                              type="button"
                              className="inventory-view-button"
                              onClick={() =>
                                setSelectedMedicine(
                                  medicine
                                )
                              }
                            >
                              View
                            </button>


                            {medicine.status ===
                            "Listed" ? (

                              <button
                                type="button"
                                className="inventory-remove-button"
                                onClick={() =>
                                  removeListing(
                                    medicine.id
                                  )
                                }
                              >
                                Remove
                              </button>

                            ) : (

                              <button
                                type="button"
                                className="inventory-list-button"
                                onClick={() =>
                                  openListingForm(
                                    medicine
                                  )
                                }
                              >
                                List
                              </button>

                            )}

                          </div>

                        </td>

                      </tr>

                    );
                  }
                )

              )}

            </tbody>

          </table>

        </div>

      </section>


      {showAddMedicineForm && (
        <div
          className="hospital-inventory-modal-overlay"
          onClick={() => setShowAddMedicineForm(false)}
        >
          <div
            className="hospital-inventory-modal add-medicine-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="hospital-inventory-modal-header">
              <div>
                <span className="hospital-dashboard-eyebrow">NEW INVENTORY</span>
                <h2>Add Medicine</h2>
                <p>All medicine and purchase-bill details are mandatory.</p>
              </div>
              <button
                type="button"
                className="hospital-inventory-modal-close"
                onClick={() => setShowAddMedicineForm(false)}
              >
                ×
              </button>
            </div>

            {addMedicineError && (
              <div className="inventory-form-error">⚠️ {addMedicineError}</div>
            )}

            <form className="add-medicine-form" onSubmit={addMedicine}>
              <div className="add-medicine-form-grid">
                <MedicineInput label="Medicine Name" name="name" value={newMedicine.name} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Brand Name" name="brandName" value={newMedicine.brandName} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Generic Name" name="genericName" value={newMedicine.genericName} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Strength / Power" name="strength" placeholder="e.g. 500 mg" value={newMedicine.strength} onChange={handleNewMedicineChange} required />
                <label className="add-medicine-field"><span>Category *</span><select name="category" value={newMedicine.category} onChange={handleNewMedicineChange} required>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
                <MedicineInput label="Batch Number" name="batchNumber" value={newMedicine.batchNumber} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Quantity" name="quantity" type="number" min="1" value={newMedicine.quantity} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Minimum Stock" name="minimumStock" type="number" min="0" value={newMedicine.minimumStock} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Manufacturing Date" name="manufacturingDate" type="date" value={newMedicine.manufacturingDate} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Expiry Date" name="expiryDate" type="date" value={newMedicine.expiryDate} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Initial Cost Per Unit" name="initialCost" type="number" min="0" step="0.01" value={newMedicine.initialCost} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Selling Price Per Unit" name="sellingPrice" type="number" min="0" step="0.01" value={newMedicine.sellingPrice} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Supplier Name" name="supplierName" value={newMedicine.supplierName} onChange={handleNewMedicineChange} required />
                <MedicineInput label="Purchase Invoice Number" name="invoiceNumber" value={newMedicine.invoiceNumber} onChange={handleNewMedicineChange} required />
                <label className="add-medicine-field add-medicine-bill-field"><span>Purchase Bill *</span><input type="file" name="bill" accept=".pdf,.jpg,.jpeg,.png" onChange={handleNewMedicineChange} required /><small>{newMedicine.bill ? newMedicine.bill.name : "PDF, JPG or PNG"}</small></label>
              </div>
              <div className="hospital-inventory-modal-actions add-medicine-actions">
                <button type="button" onClick={() => setShowAddMedicineForm(false)}>Cancel</button>
                <button type="submit" className="inventory-list-button">Save Medicine</button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* =================================================
          VIEW DETAILS MODAL
      ================================================= */}

      {selectedMedicine && (

        <div
          className="hospital-inventory-modal-overlay"
          onClick={() =>
            setSelectedMedicine(null)
          }
        >

          <div
            className="hospital-inventory-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="hospital-inventory-modal-header">

              <div>

                <span className="hospital-dashboard-eyebrow">
                  INVENTORY DETAILS
                </span>

                <h2>
                  {selectedMedicine.name}
                </h2>

                <p>
                  {selectedMedicine.genericName}
                </p>

              </div>


              <button
                className="hospital-inventory-modal-close"
                onClick={() =>
                  setSelectedMedicine(null)
                }
              >
                ×
              </button>

            </div>


            <div className="hospital-inventory-detail-grid">

              <div>
                <span>
                  Category
                </span>

                <strong>
                  {selectedMedicine.category}
                </strong>
              </div>


              <div>
                <span>
                  Batch Number
                </span>

                <strong>
                  {selectedMedicine.batchNumber}
                </strong>
              </div>


              <div>
                <span>
                  Quantity
                </span>

                <strong>
                  {selectedMedicine.quantity.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Minimum Stock
                </span>

                <strong>
                  {selectedMedicine.minimumStock}
                </strong>
              </div>


              <div>
                <span>
                  Initial Cost
                </span>

                <strong>
                  ₹{selectedMedicine.initialCost}
                </strong>
              </div>


              <div>
                <span>
                  Current Selling Price
                </span>

                <strong className="inventory-detail-selling">
                  ₹{selectedMedicine.sellingPrice}
                </strong>
              </div>


              <div>
                <span>
                  Concession
                </span>

                <strong>
                  {selectedMedicine.concession}%
                </strong>
              </div>


              <div>
                <span>
                  Expiry Date
                </span>

                <strong className="inventory-detail-expiry">
                  {selectedMedicine.expiryDate}
                </strong>
              </div>

            </div>


            <div className="hospital-inventory-price-box">

              <div>

                <span>
                  Initial Cost
                </span>

                <strong>
                  ₹{selectedMedicine.initialCost}
                </strong>

              </div>

              <span>
                →
              </span>

              <div>

                <span>
                  Concession
                </span>

                <strong>
                  {selectedMedicine.concession}%
                </strong>

              </div>

              <span>
                →
              </span>

              <div>

                <span>
                  Listing Price
                </span>

                <strong>
                  ₹{selectedMedicine.sellingPrice}
                </strong>

              </div>

            </div>


            <div className="hospital-inventory-modal-actions">

              <button
                type="button"
                onClick={() =>
                  setSelectedMedicine(null)
                }
              >
                Close
              </button>


              {selectedMedicine.status ===
                "Not Listed" && (

                <button
                  type="button"
                  className="inventory-list-button"
                  onClick={() => {
                    openListingForm(
                      selectedMedicine
                    );

                    setSelectedMedicine(null);
                  }}
                >
                  List This Medicine
                </button>

              )}

            </div>

          </div>

        </div>

      )}


      {/* =================================================
          LISTING MODAL
      ================================================= */}

      {showListingForm &&
        listingMedicine && (

          <div
            className="hospital-inventory-modal-overlay"
            onClick={() => {
              setShowListingForm(false);
              setListingMedicine(null);
            }}
          >

            <div
              className="hospital-listing-modal"
              onClick={(event) =>
                event.stopPropagation()
              }
            >

              <div className="hospital-inventory-modal-header">

                <div>

                  <span className="hospital-dashboard-eyebrow">
                    CREATE LISTING
                  </span>

                  <h2>
                    {listingMedicine.name}
                  </h2>

                  <p>
                    Enter the concession and selling price
                    for this medicine.
                  </p>

                </div>


                <button
                  className="hospital-inventory-modal-close"
                  onClick={() => {
                    setShowListingForm(false);
                    setListingMedicine(null);
                  }}
                >
                  ×
                </button>

              </div>


              {/* IMPORTANT BATCH / EXPIRY */}

              <div className="hospital-listing-warning">

                <span>
                  ⚠️
                </span>

                <div>

                  <strong>
                    Batch & expiry verification
                  </strong>

                  <p>
                    Batch number{" "}
                    <b>
                      {listingMedicine.batchNumber}
                    </b>{" "}
                    expires on{" "}
                    <b>
                      {listingMedicine.expiryDate}
                    </b>.
                    Verify these details before listing.
                  </p>

                </div>

              </div>


              {/* FORM */}

              <div className="hospital-listing-form">

                <div className="hospital-listing-field">

                  <label>
                    Available Quantity
                  </label>

                  <input
                    type="number"
                    value={listingMedicine.quantity}
                    readOnly
                  />

                </div>


                <div className="hospital-listing-field">

                  <label>
                    Initial Cost Per Unit
                  </label>

                  <input
                    type="number"
                    value={listingMedicine.initialCost}
                    readOnly
                  />

                </div>


                <div className="hospital-listing-field">

                  <label>
                    Concession (%)
                  </label>

                  <input
                    type="number"
                    min="0"
                    max="90"
                    value={
                      listingMedicine.concession
                    }
                    onChange={(event) => {

                      const concession =
                        Number(
                          event.target.value
                        );

                      const sellingPrice =
                        listingMedicine.initialCost *
                        (1 - concession / 100);

                      setListingMedicine({
                        ...listingMedicine,
                        concession,
                        sellingPrice:
                          Number(
                            sellingPrice.toFixed(2)
                          ),
                      });

                    }}
                  />

                </div>


                <div className="hospital-listing-field">

                  <label>
                    Final Selling Price
                  </label>

                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={
                      listingMedicine.sellingPrice
                    }
                    onChange={(event) => {

                      const sellingPrice =
                        Number(
                          event.target.value
                        );

                      const concession =
                        listingMedicine.initialCost
                          ? Math.max(
                              0,
                              Math.min(
                                100,
                                (
                                  1 -
                                  sellingPrice /
                                    listingMedicine.initialCost
                                ) * 100
                              )
                            )
                          : 0;

                      setListingMedicine({
                        ...listingMedicine,
                        sellingPrice,
                        concession:
                          Number(
                            concession.toFixed(1)
                          ),
                      });

                    }}
                  />

                </div>

              </div>


              {/* PRICE PREVIEW */}

              <div className="hospital-listing-price-preview">

                <div>

                  <span>
                    Initial Cost
                  </span>

                  <strong>
                    ₹{listingMedicine.initialCost}
                  </strong>

                </div>


                <span>
                  −
                </span>


                <div>

                  <span>
                    Concession
                  </span>

                  <strong>
                    {listingMedicine.concession}%
                  </strong>

                </div>


                <span>
                  =
                </span>


                <div>

                  <span>
                    Selling Price
                  </span>

                  <strong>
                    ₹
                    {Number(
                      listingMedicine.sellingPrice
                    ).toFixed(2)}
                  </strong>

                </div>

              </div>


              {/* ACTIONS */}

              <div className="hospital-listing-modal-actions">

                <button
                  type="button"
                  className="hospital-listing-cancel"
                  onClick={() => {
                    setShowListingForm(false);
                    setListingMedicine(null);
                  }}
                >
                  Cancel
                </button>


                <button
                  type="button"
                  className="hospital-listing-confirm"
                  onClick={submitListing}
                >
                  ✓ Publish Medicine Listing
                </button>

              </div>

            </div>

          </div>

        )}

    </div>
  );
}

function MedicineInput({ label, name, type = "text", placeholder, value, onChange, required, min, step }) {
  return (
    <label className="add-medicine-field">
      <span>{label} {required && <b>*</b>}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        min={min}
        step={step}
        required={required}
      />
    </label>
  );
}