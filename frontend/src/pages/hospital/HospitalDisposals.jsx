import React, { useState } from "react";
import "./HospitalDisposals.css";
import { createDisposal, getBioCentres, getDisposals, getExpiredBatches } from "../../data/disposalStorage";

const formatDate = (value) => new Date(value).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function HospitalDisposals() {
  const [expiredBatches] = useState(getExpiredBatches);
  const [records, setRecords] = useState(getDisposals);
  const [centreId, setCentreId] = useState(getBioCentres()[0].id);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const submittedBatchIds = new Set(records.map((record) => record.batchNumber));

  const submitForDisposal = (batch) => {
    const record = createDisposal(batch, centreId);
    setRecords((current) => [record, ...current]);
    setSelectedRecord(record);
  };

  return (
    <div className="hospital-disposals-page">
      <header className="hospital-disposals-header">
        <div><span className="hospital-dashboard-eyebrow">HOSPITAL PORTAL / WASTE MANAGEMENT</span><h1>Expired medicine disposal</h1><p>Expired batches are detected automatically and sent to an approved bio centre with a complete chain-of-custody record.</p></div>
        <div className="disposal-header-mark">♻</div>
      </header>

      <section className="disposal-summary-grid">
        <div><span>Expired batches</span><strong>{expiredBatches.length}</strong><small>Detected in inventory</small></div>
        <div><span>Requests submitted</span><strong>{records.length}</strong><small>Across your hospital</small></div>
        <div><span>In progress</span><strong>{records.filter((item) => item.status !== "Disposed").length}</strong><small>Being safely handled</small></div>
        <div><span>Completed</span><strong>{records.filter((item) => item.status === "Disposed").length}</strong><small>Certificate available</small></div>
      </section>

      <section className="disposal-panel">
        <div className="disposal-panel-heading"><div><h2>Expired batches ready for collection</h2><p>Review every batch before assigning it to a bio centre.</p></div><span className="automation-pill">● AUTOMATIC CHECK ACTIVE</span></div>
        {expiredBatches.length === 0 ? <div className="empty-disposal">No expired medicines detected in the current inventory.</div> : <div className="expired-batch-list">{expiredBatches.map((batch) => <article className="expired-batch" key={batch.batchNumber}><div className="batch-icon">!</div><div className="batch-main"><strong>{batch.name}</strong><span>{batch.genericName} · {batch.category} · Batch {batch.batchNumber}</span><small>Expired {formatDate(batch.expiryDate)} · {batch.quantity} units</small></div><div className="batch-action">{submittedBatchIds.has(batch.batchNumber) ? <span className="submitted-label">✓ Submitted</span> : <><select value={centreId} onChange={(event) => setCentreId(event.target.value)} aria-label="Choose bio centre">{getBioCentres().map((centre) => <option key={centre.id} value={centre.id}>{centre.name} · {centre.city}</option>)}</select><button type="button" onClick={() => submitForDisposal(batch)}>Schedule pickup</button></>}</div></article>)}</div>}
      </section>

      <section className="disposal-panel">
        <div className="disposal-panel-heading"><div><h2>My disposal tracking</h2><p>Follow submitted medicines from pickup to final disposal.</p></div></div>
        {records.length === 0 ? <div className="empty-disposal">Submitted disposal requests will appear here.</div> : <div className="tracking-list">{records.map((record) => <button type="button" className="tracking-row" key={record.id} onClick={() => setSelectedRecord(record)}><div><strong>{record.name}</strong><span>{record.trackingId} · Batch {record.batchNumber}</span></div><span className={`disposal-status ${record.status.toLowerCase().replaceAll(" ", "-")}`}>{record.status}</span><div className="tracking-centre"><span>{record.centreName}</span><small>{formatDate(record.submittedAt)}</small></div><b>›</b></button>)}</div>}
      </section>

      {selectedRecord && <div className="disposal-modal-backdrop" onClick={() => setSelectedRecord(null)}><section className="disposal-modal" onClick={(event) => event.stopPropagation()}><button type="button" className="close-disposal" onClick={() => setSelectedRecord(null)} aria-label="Close details">×</button><span className="hospital-dashboard-eyebrow">TRACKING ID {selectedRecord.trackingId}</span><h2>{selectedRecord.name}</h2><p>{selectedRecord.quantity} units · Batch {selectedRecord.batchNumber} · Expired {formatDate(selectedRecord.expiryDate)}</p><div className="detail-grid"><div><span>Bio centre</span><strong>{selectedRecord.centreName}</strong></div><div><span>Current status</span><strong>{selectedRecord.status}</strong></div></div><div className="timeline">{selectedRecord.events.map((event, index) => <div className="timeline-item" key={`${event.status}-${index}`}><i className={index === selectedRecord.events.length - 1 ? "current" : ""}></i><div><strong>{event.status}</strong><span>{formatDate(event.date)} · {event.note}</span></div></div>)}</div></section></div>}
    </div>
  );
}
