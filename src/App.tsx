function FiscalDay() {
  return (
    <>
      <h2 style={{ marginBottom: 24 }}>Fiscal Day</h2>
      <div className="cards">
        <div className="card">
          <h3>Status</h3>
          <div className="value" style={{ color: 'var(--accent)' }}>Open</div>
        </div>
        <div className="card">
          <h3>Opened</h3>
          <div className="value" style={{ fontSize: '1.25rem' }}>11 Dec 2026, 08:00</div>
        </div>
        <div className="card">
          <h3>Invoices today</h3>
          <div className="value">14</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button style={{ padding: '12px 24px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
          Close Fiscal Day
        </button>
        <button style={{ padding: '12px 24px', background: 'transparent', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer' }}>
          View Z-Report
        </button>
      </div>
    </>
  )
}
