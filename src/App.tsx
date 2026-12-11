import { useState } from 'react'
import { Building2, FileText, Users, ShieldCheck, LayoutDashboard, Calendar, Cpu } from 'lucide-react'

const PASSWORD = 'fiscalise'

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [tab, setTab] = useState<'dashboard' | 'clients' | 'invoices' | 'fiscal' | 'devices'>('dashboard')

  if (!authed) {
    return (
      <div className="gate">
        <div className="gate-card">
          <h1>Fiscalise</h1>
          <p>White-label ZIMRA FDMS</p>
          <input
            type="password"
            placeholder="Password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && pw === PASSWORD && setAuthed(true)}
          />
          <button onClick={() => pw === PASSWORD && setAuthed(true)}>Continue</button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">Fiscalise</div>
      </header>

      <nav className="nav">
        <button className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}>
          <LayoutDashboard size={16} /> Dashboard
        </button>
        <button className={tab === 'clients' ? 'active' : ''} onClick={() => setTab('clients')}>
          <Users size={16} /> Clients
        </button>
        <button className={tab === 'invoices' ? 'active' : ''} onClick={() => setTab('invoices')}>
          <FileText size={16} /> Invoices
        </button>
        <button className={tab === 'fiscal' ? 'active' : ''} onClick={() => setTab('fiscal')}>
          <Calendar size={16} /> Fiscal Day
        </button>
        <button className={tab === 'devices' ? 'active' : ''} onClick={() => setTab('devices')}>
          <Cpu size={16} /> Devices
        </button>
      </nav>

      <main className="main">
        {tab === 'dashboard' && <Dashboard />}
        {tab === 'clients' && <Clients />}
        {tab === 'invoices' && <Invoices />}
        {tab === 'fiscal' && <FiscalDay />}
        {tab === 'devices' && <Devices />}
      </main>
    </div>
  )
}

function Dashboard() {
  return (
    <>
      <div className="page-header"><h1>Dashboard</h1></div>
      <div className="cards">
        <div className="card">
          <h3><Users size={12} /> Clients</h3>
          <div className="value">12</div>
        </div>
        <div className="card">
          <h3><FileText size={12} /> Invoices</h3>
          <div className="value">184</div>
        </div>
        <div className="card">
          <h3><ShieldCheck size={12} /> Fiscalised</h3>
          <div className="value" style={{ color: 'var(--green)' }}>100%</div>
        </div>
        <div className="card">
          <h3><Building2 size={12} /> Devices</h3>
          <div className="value">12</div>
        </div>
      </div>
    </>
  )
}

function Clients() {
  const clients = [
    { name: 'Canlap Investments', tin: '2000123456', status: 'Active', invoices: 42 },
    { name: 'Harare Supplies', tin: '2000987654', status: 'Active', invoices: 28 },
    { name: 'Bulawayo Traders', tin: '2000555123', status: 'Pending', invoices: 0 },
  ]
  return (
    <>
      <div className="page-header">
        <h1>Clients</h1>
        <button className="btn">+ Add</button>
      </div>
      <table>
        <thead>
          <tr><th>Client</th><th>TIN</th><th>Status</th><th>Invoices</th></tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.tin}>
              <td style={{ fontWeight: 500 }}>{c.name}</td>
              <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{c.tin}</td>
              <td><span className={`badge ${c.status === 'Active' ? 'green' : 'yellow'}`}>{c.status}</span></td>
              <td>{c.invoices}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

function Invoices() {
  return (
    <>
      <div className="page-header">
        <h1>Invoices</h1>
        <button className="btn">+ New</button>
      </div>
      <table>
        <thead>
          <tr><th>Invoice</th><th>Client</th><th>Amount</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ fontWeight: 500 }}>INV-0011</td>
            <td>Canlap Investments</td>
            <td>USD 1,250</td>
            <td><span className="badge green">Fiscalised</span></td>
          </tr>
          <tr>
            <td style={{ fontWeight: 500 }}>INV-0010</td>
            <td>Harare Supplies</td>
            <td>USD 840</td>
            <td><span className="badge green">Fiscalised</span></td>
          </tr>
        </tbody>
      </table>
    </>
  )
}

function FiscalDay() {
  return (
    <>
      <div className="page-header"><h1>Fiscal Day</h1></div>
      <div className="cards">
        <div className="card">
          <h3>Status</h3>
          <div className="value" style={{ color: 'var(--green)' }}>Open</div>
        </div>
        <div className="card">
          <h3>Today</h3>
          <div className="value">14</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn">Close Day</button>
        <button className="btn outline">Z-Report</button>
      </div>
    </>
  )
}

function Devices() {
  return (
    <>
      <div className="page-header">
        <h1>Virtual Devices</h1>
        <button className="btn">+ Request</button>
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.5 }}>
          Each client needs a ZIMRA virtual device. Enter credentials or request a new one once test access is approved.
        </p>
      </div>
      <table>
        <thead>
          <tr><th>Client</th><th>Device ID</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ fontWeight: 500 }}>Canlap Investments</td>
            <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>VFD-001234</td>
            <td><span className="badge green">Active</span></td>
          </tr>
          <tr>
            <td style={{ fontWeight: 500 }}>Harare Supplies</td>
            <td>—</td>
            <td><span className="badge yellow">Pending</span></td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
