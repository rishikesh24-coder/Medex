import React, { useMemo, useState } from "react";
import "./SearchMedicines.css";
const initialMedicines = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    genericName: "Paracetamol",
    category: "Tablets",
    hospital: "City Hospital",
    batchNumber: "PCM-A123",
    quantity: 500,
    originalPrice: 5,
    sellingPrice: 3.5,
    concession: 30,
    expiryDate: "15 Sep 2026",
    status: "Available",
    distance: 8,
  },
  {
    id: 2,
    name: "Amoxicillin 250mg",
    genericName: "Amoxicillin",
    category: "Capsules",
    hospital: "Apollo Care Hospital",
    batchNumber: "AMX-B442",
    quantity: 300,
    originalPrice: 8,
    sellingPrice: 5.6,
    concession: 30,
    expiryDate: "18 Nov 2026",
    status: "Available",
    distance: 14,
  },
  {
    id: 3,
    name: "Insulin Injection",
    genericName: "Human Insulin",
    category: "Injections",
    hospital: "Green Valley Hospital",
    batchNumber: "INS-C881",
    quantity: 100,
    originalPrice: 55,
    sellingPrice: 42,
    concession: 24,
    expiryDate: "20 Dec 2026",
    status: "Available",
    distance: 21,
  },
  {
    id: 4,
    name: "Azithromycin 500mg",
    genericName: "Azithromycin",
    category: "Tablets",
    hospital: "LifeCare Hospital",
    batchNumber: "AZI-D221",
    quantity: 200,
    originalPrice: 12,
    sellingPrice: 8,
    concession: 33,
    expiryDate: "30 Oct 2026",
    status: "Available",
    distance: 17,
  },
  {
    id: 5,
    name: "Ceftriaxone 1g",
    genericName: "Ceftriaxone",
    category: "Injections",
    hospital: "Sunrise Medical Centre",
    batchNumber: "CEF-E109",
    quantity: 75,
    originalPrice: 120,
    sellingPrice: 82,
    concession: 32,
    expiryDate: "05 Oct 2026",
    status: "Available",
    distance: 11,
  },
  {
    id: 6,
    name: "Cough Syrup 100ml",
    genericName: "Dextromethorphan",
    category: "Syrups",
    hospital: "City Hospital",
    batchNumber: "CS-F204",
    quantity: 150,
    originalPrice: 90,
    sellingPrice: 68,
    concession: 24,
    expiryDate: "25 Jan 2027",
    status: "Available",
    distance: 8,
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

export default function SearchMedicines() {
  const [medicines] = useState(initialMedicines);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [hospital, setHospital] = useState("All");

  const [sortBy, setSortBy] = useState("expiry");

  const [selectedMedicine, setSelectedMedicine] =
    useState(null);


  const hospitals = useMemo(() => {
    return [
      "All",
      ...new Set(
        medicines.map((medicine) => medicine.hospital)
      ),
    ];
  }, [medicines]);


  const filteredMedicines = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = medicines.filter((medicine) => {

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
          .includes(query) ||
        medicine.hospital
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        category === "All" ||
        medicine.category === category;

      const matchesHospital =
        hospital === "All" ||
        medicine.hospital === hospital;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesHospital
      );
    });


    return [...result].sort((a, b) => {

      if (sortBy === "price-low") {
        return a.sellingPrice - b.sellingPrice;
      }

      if (sortBy === "price-high") {
        return b.sellingPrice - a.sellingPrice;
      }

      if (sortBy === "distance") {
        return a.distance - b.distance;
      }

      if (sortBy === "quantity") {
        return b.quantity - a.quantity;
      }

      return (
        new Date(a.expiryDate) -
        new Date(b.expiryDate)
      );
    });

  }, [
    medicines,
    search,
    category,
    hospital,
    sortBy,
  ]);


  const totalUnits = medicines.reduce(
    (total, medicine) =>
      total + medicine.quantity,
    0
  );


  const totalListings = medicines.length;


  const averageConcession =
    medicines.reduce(
      (total, medicine) =>
        total + medicine.concession,
      0
    ) / medicines.length;


  return (
    <div className="search-medicines-page">

      {/* HEADER */}

      <header className="admin-page-header">

        <div>

          <span className="admin-page-eyebrow">
            ADMIN PORTAL
          </span>

          <h1>
            Search Medicines
          </h1>

          <p>
            Monitor medicine listings and availability across
            verified hospitals.
          </p>

        </div>


        <div className="medicine-search-header-icon">
          💊
        </div>

      </header>


      {/* SUMMARY */}

      <section className="medicine-search-summary">

        <div className="medicine-search-summary-card">

          <div className="medicine-summary-icon">
            💊
          </div>

          <div>
            <span>
              Active Listings
            </span>

            <strong>
              {totalListings}
            </strong>

            <small>
              Medicines listed for transfer
            </small>
          </div>

        </div>


        <div className="medicine-search-summary-card">

          <div className="medicine-summary-icon">
            📦
          </div>

          <div>
            <span>
              Available Units
            </span>

            <strong>
              {totalUnits.toLocaleString()}
            </strong>

            <small>
              Across registered hospitals
            </small>
          </div>

        </div>


        <div className="medicine-search-summary-card">

          <div className="medicine-summary-icon">
            🏥
          </div>

          <div>
            <span>
              Hospitals Listing
            </span>

            <strong>
              {hospitals.length - 1}
            </strong>

            <small>
              Hospitals with active listings
            </small>
          </div>

        </div>


        <div className="medicine-search-summary-card">

          <div className="medicine-summary-icon">
            %
          </div>

          <div>
            <span>
              Average Concession
            </span>

            <strong>
              {Math.round(averageConcession)}%
            </strong>

            <small>
              Average listing concession
            </small>
          </div>

        </div>

      </section>


      {/* SEARCH AREA */}

      <section className="medicine-search-panel">

        <div className="medicine-search-main">

          <span>
            🔎
          </span>

          <input
            type="text"
            value={search}
            placeholder="Search medicine, hospital, generic name or batch number..."
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}

        </div>


        <div className="medicine-search-filters">

          <div className="medicine-filter">

            <label>
              Category
            </label>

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

          </div>


          <div className="medicine-filter">

            <label>
              Hospital
            </label>

            <select
              value={hospital}
              onChange={(event) =>
                setHospital(event.target.value)
              }
            >

              {hospitals.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}

            </select>

          </div>


          <div className="medicine-filter">

            <label>
              Sort By
            </label>

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
            >

              <option value="expiry">
                Expiry Date
              </option>

              <option value="distance">
                Distance
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>

              <option value="quantity">
                Quantity
              </option>

            </select>

          </div>

        </div>

      </section>


      {/* CATEGORY FILTERS */}

      <div className="medicine-category-tabs">

        {categories.map((item) => (

          <button
            key={item}
            className={
              category === item
                ? "active"
                : ""
            }
            onClick={() =>
              setCategory(item)
            }
          >
            {item}
          </button>

        ))}

      </div>


      {/* RESULTS */}

      <section className="medicine-results-section">

        <div className="medicine-results-header">

          <div>

            <h2>
              Medicine Listings
            </h2>

            <p>
              {filteredMedicines.length} medicines found
            </p>

          </div>

        </div>


        {filteredMedicines.length === 0 ? (

          <div className="medicine-empty-state">

            <div>
              🔎
            </div>

            <h3>
              No medicines found
            </h3>

            <p>
              Try changing your search or filters.
            </p>

          </div>

        ) : (

          <div className="medicine-results-grid">

            {filteredMedicines.map(
              (medicine) => (

                <article
                  className="medicine-result-card"
                  key={medicine.id}
                >

                  {/* TOP */}

                  <div className="medicine-result-top">

                    <div className="medicine-result-icon">
                      {medicine.category === "Injections"
                        ? "💉"
                        : medicine.category === "Syrups"
                        ? "🧴"
                        : "💊"}
                    </div>


                    <span className="medicine-category-badge">
                      {medicine.category}
                    </span>

                  </div>


                  {/* NAME */}

                  <div className="medicine-result-name">

                    <h3>
                      {medicine.name}
                    </h3>

                    <p>
                      {medicine.genericName}
                    </p>

                  </div>


                  {/* HOSPITAL */}

                  <div className="medicine-result-hospital">

                    <span>
                      🏥
                    </span>

                    <div>

                      <strong>
                        {medicine.hospital}
                      </strong>

                      <small>
                        {medicine.distance} km away
                      </small>

                    </div>

                  </div>


                  {/* MEDICINE DETAILS */}

                  <div className="medicine-result-details">

                    <div>
                      <span>
                        Batch
                      </span>

                      <strong>
                        {medicine.batchNumber}
                      </strong>
                    </div>


                    <div>
                      <span>
                        Available
                      </span>

                      <strong>
                        {medicine.quantity.toLocaleString()}
                      </strong>
                    </div>


                    <div className="medicine-expiry">

                      <span>
                        Expiry
                      </span>

                      <strong>
                        {medicine.expiryDate}
                      </strong>

                    </div>

                  </div>


                  {/* PRICE */}

                  <div className="medicine-result-price">

                    <div>

                      <span>
                        Original
                      </span>

                      <strong>
                        ₹{medicine.originalPrice}
                      </strong>

                    </div>


                    <div>

                      <span>
                        Concession
                      </span>

                      <strong className="concession">
                        {medicine.concession}%
                      </strong>

                    </div>


                    <div>

                      <span>
                        Selling
                      </span>

                      <strong className="selling-price">
                        ₹{medicine.sellingPrice}
                      </strong>

                    </div>

                  </div>


                  {/* ACTION */}

                  <button
                    className="medicine-view-details-button"
                    onClick={() =>
                      setSelectedMedicine(
                        medicine
                      )
                    }
                  >
                    View Details →
                  </button>

                </article>

              )
            )}

          </div>

        )}

      </section>


      {/* DETAIL MODAL */}

      {selectedMedicine && (

        <div
          className="medicine-modal-overlay"
          onClick={() =>
            setSelectedMedicine(null)
          }
        >

          <div
            className="medicine-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="medicine-modal-header">

              <div>

                <span className="admin-page-eyebrow">
                  MEDICINE LISTING
                </span>

                <h2>
                  {selectedMedicine.name}
                </h2>

                <p>
                  {selectedMedicine.genericName}
                </p>

              </div>


              <button
                className="medicine-modal-close"
                onClick={() =>
                  setSelectedMedicine(null)
                }
              >
                ×
              </button>

            </div>


            {/* HOSPITAL */}

            <div className="medicine-modal-hospital">

              <div className="medicine-modal-hospital-icon">
                🏥
              </div>

              <div>

                <span>
                  Listed by
                </span>

                <strong>
                  {selectedMedicine.hospital}
                </strong>

                <small>
                  {selectedMedicine.distance} km away
                </small>

              </div>

            </div>


            {/* DETAILS */}

            <div className="medicine-modal-detail-grid">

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
                  Available Quantity
                </span>

                <strong>
                  {selectedMedicine.quantity.toLocaleString()}
                </strong>
              </div>


              <div>
                <span>
                  Expiry Date
                </span>

                <strong className="medicine-expiry-danger">
                  {selectedMedicine.expiryDate}
                </strong>
              </div>


              <div>
                <span>
                  Original Price
                </span>

                <strong>
                  ₹{selectedMedicine.originalPrice}
                </strong>
              </div>


              <div>
                <span>
                  Concession
                </span>

                <strong className="medicine-concession">
                  {selectedMedicine.concession}%
                </strong>
              </div>


              <div>
                <span>
                  Selling Price
                </span>

                <strong className="medicine-selling-price">
                  ₹{selectedMedicine.sellingPrice}
                </strong>
              </div>


              <div>
                <span>
                  Listing Status
                </span>

                <strong>
                  {selectedMedicine.status}
                </strong>
              </div>

            </div>


            {/* PRICE EXPLANATION */}

            <div className="medicine-price-explanation">

              <div>

                <span>
                  Initial Cost
                </span>

                <strong>
                  ₹{selectedMedicine.originalPrice}
                </strong>

              </div>


              <span>
                −
              </span>


              <div>

                <span>
                  {selectedMedicine.concession}% Concession
                </span>

                <strong>
                  ₹
                  {(
                    selectedMedicine.originalPrice -
                    selectedMedicine.sellingPrice
                  ).toFixed(2)}
                </strong>

              </div>


              <span>
                =
              </span>


              <div>

                <span>
                  Current Selling Price
                </span>

                <strong>
                  ₹{selectedMedicine.sellingPrice}
                </strong>

              </div>

            </div>


            {/* CLOSE */}

            <div className="medicine-modal-actions">

              <button
                onClick={() =>
                  setSelectedMedicine(null)
                }
              >
                Close

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}