const DISPOSALS_KEY = "medistock_disposals";

const bioCentres = [
  { id: "BIO-001", name: "GreenCycle Bio Centre", city: "Mumbai" },
  { id: "BIO-002", name: "SafeMed Waste Facility", city: "Pune" },
  { id: "BIO-003", name: "EcoCare Bio Centre", city: "Nashik" },
];

const defaultExpiredBatches = [
  {
    id: "EXP-2026-001",
    name: "Ranitidine 150mg",
    genericName: "Ranitidine",
    category: "Tablets",
    batchNumber: "RAN-X410",
    quantity: 120,
    expiryDate: "15 Jul 2026",
    hospitalName: "City Hospital",
    hospitalId: "CITY-HOSPITAL",
  },
];

const readDisposals = () => {
  try {
    return JSON.parse(localStorage.getItem(DISPOSALS_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveDisposals = (records) => localStorage.setItem(DISPOSALS_KEY, JSON.stringify(records));

export function getBioCentres() {
  return bioCentres;
}

export function getExpiredBatches() {
  return defaultExpiredBatches.filter((batch) => new Date(batch.expiryDate) < new Date());
}

export function getDisposals() {
  return readDisposals();
}

export function createDisposal(batch, centreId) {
  const centre = bioCentres.find((item) => item.id === centreId) || bioCentres[0];
  const now = new Date().toISOString();
  const record = {
    ...batch,
    id: `DSP-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
    trackingId: `BIO-${String(Date.now()).slice(-8)}`,
    centreId: centre.id,
    centreName: centre.name,
    centreCity: centre.city,
    status: "Pickup Scheduled",
    submittedAt: now,
    updatedAt: now,
    events: [
      { status: "Disposal Request Created", date: now, note: "Expired batch submitted for compliant disposal." },
      { status: "Pickup Scheduled", date: now, note: `${centre.name} assigned for collection.` },
    ],
  };
  const records = [record, ...readDisposals()];
  saveDisposals(records);
  return record;
}

export function advanceDisposal(disposalId) {
  const flow = ["Pickup Scheduled", "Picked Up", "At Bio Centre", "Disposed"];
  const records = readDisposals();
  const record = records.find((item) => item.id === disposalId);
  if (!record) return null;
  const index = flow.indexOf(record.status);
  if (index === -1 || index === flow.length - 1) return record;
  const status = flow[index + 1];
  const now = new Date().toISOString();
  const updated = {
    ...record,
    status,
    updatedAt: now,
    events: [...record.events, { status, date: now, note: status === "Disposed" ? "Certificate of destruction recorded by the bio centre." : "Chain of custody updated by the waste management team." }],
  };
  saveDisposals(records.map((item) => item.id === disposalId ? updated : item));
  return updated;
}
