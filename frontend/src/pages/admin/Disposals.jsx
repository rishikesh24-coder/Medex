import React, { useState } from "react";
import "./Disposals.css";
import { advanceDisposal, getDisposals } from "../../data/disposalStorage";

const formatDate = (value) => new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const statusFlow = ["Pickup Scheduled", "Picked Up", "At Bio Centre", "Disposed"];

export default function Disposals() {
  const [records, setRecords] = useState(getDisposals);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const filtered = records.filter((record) => {
    const text = `${record.name} ${record.batchNumber} ${record.hospitalName} ${record.centreName} ${record.trackingId}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (status === "All" || record.status === status);
  });

  const updateStatus = (id) => {
    const updated = advanceDisposal(id);
    if (updated) setRecords((current) => current.map((record) => record.id === id ? updated : record));
  };

  return <div className="admin-disposals-page"><header className="admin-page-header"><div><span className="admin-page-eyebrow">ADMIN PORTAL / COMPLIANCE</span><h1>Waste management tracking</h1><p>Audit expired medicines from hospital submission through certified disposal.</p></div><div className="admin-disposals-mark">♻</div></header><section className="admin-disposal-metrics"><div><span>Total consignments</span><strong>{records.length}</strong></div><div><span>Awaiting pickup</span><strong>{records.filter((item) => item.status === "Pickup Scheduled").length}</strong></div><div><span>At bio centres</span><strong>{records.filter((item) => item.status === "At Bio Centre").length}</strong></div><div><span>Disposed</span><strong>{records.filter((item) => item.status === "Disposed").length}</strong></div></section><section className="admin-disposal-panel"><div className="admin-disposal-toolbar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search hospital, medicine, batch or tracking ID" aria-label="Search disposal records" /><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option>All</option>{statusFlow.map((item) => <option key={item}>{item}</option>)}</select></div><div className="admin-disposal-table-wrap"><table><thead><tr><th>Medicine / batch</th><th>Hospital</th><th>Submitted</th><th>Bio centre</th><th>Status</th><th>Next action</th></tr></thead><tbody>{filtered.map((record) => <tr key={record.id}><td><strong>{record.name}</strong><span>{record.batchNumber} · {record.quantity} units</span><small>{record.trackingId}</small></td><td>{record.hospitalName}</td><td>{formatDate(record.submittedAt)}</td><td><strong>{record.centreName}</strong><span>{record.centreCity}</span></td><td><span className={`admin-disposal-status ${record.status.toLowerCase().replaceAll(" ", "-")}`}>{record.status}</span></td><td>{record.status === "Disposed" ? <span className="certificate-label">✓ Certificate logged</span> : <button type="button" onClick={() => updateStatus(record.id)}>Advance status</button>}</td></tr>)}</tbody></table>{filtered.length === 0 && <div className="admin-empty-disposals">No disposal records match these filters.</div>}</div></section></div>;
}
