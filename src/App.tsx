import { useState } from 'react'
import { Building2, FileText, Users, ShieldCheck, LayoutDashboard, Calendar } from 'lucide-react'

const PASSWORD = 'fiscalise'

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [tab, setTab] = useState<'dashboard' | 'clients' | 'invoices' | 'fiscal'>('dashboard')

  if (!authed) {
    return (
      <div className="gate">
        <div className="gate-card">
          <h1>Fiscalise</h1>
          <p>White-label ZIMRA FDMS Platform</p>
          <input
            type="password"
            placeholder="Enter password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && pw === PASSWORD && setAuthed(true)}
          />
          <button onClick={() => pw === PASSWORD && setAuthed(true)}>
            Continue
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">Fiscalise</div>
        <button className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}>
          <LayoutDashboard size={18} /> Dashboard
        </button>
        <button className={tab === 'clients' ? 'active' : ''} onClick={() => setTab('clients')}>
          <Users size={18} /> Clients
        </button>
        <button className={tab === 'invoices' ? 'active' : ''} onClick={() => setTab('invoices')}>
          <FileText size={18} /> Invoices
        </button>
        <button className={tab === 'fiscal' ? 'active' : ''} onClick={() => setTab('fiscal')}>
          <Calendar size={18} /> Fiscal Day
        </button>
      </aside>

      <main className="main">
        {tab === 'dashboard' && <Dashboard />}
        {tab === 'clients' && <Clients />}
        {tab === 'invoices' && <Invoices />}
        {tab === 'fiscal' && <FiscalDay />}
      </main>
    </div>
  )
}

function Dashboard() {
  return (
    <>
      <div className="page-header">
        <h1>Consultancy Dashboard</h1>
      </div>
      <div className="cards">
        <div className="card">
          <h3><Users size={14} /> Clients</h3>
          <div className="value">12</div>
        </div>
        <div className="card">
          <h3><FileText size={14} /> Invoices this month</h3>
          <div className="value">184</div>
        </div>
        <div className="card">
          <h3><ShieldCheck size={14} /> Fiscalised</h3>
          <div className="value" style={{ color: '#10b981' }}>100%</div>
        </div>
        <div className="card">
          <h3><Building2 size={14} /> Active devices</h3>
          <div className="value">12</div>
        </div>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
        Multi-tenant white-label ZIMRA FDMS. Consultancies own the source and brand it for their clients.
      </p>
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
        <button className="btn">+ Add Client</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Client</th>
            <th>TIN</th>
            <th>Status</th>
            <th>Invoices</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.tin}>
              <td style={{ fontWeight: 500 }}>{c.name}</td>
              <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{c.tin}</td>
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
        <h1>Recent Invoices</h1>
        <button className="btn">+ New Invoice</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Invoice</th>
            <th>Client</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ fontWeight: 500 }}>INV-0011</td>
            <td>Canlap Investments</td>
            <td>USD 1,250.00</td>
            <td><span className="badge green">Fiscalised</span></td>
          </tr>
          <tr>
            <td style={{ fontWeight: 500 }}>INV-0010</td>
            <td>Harare Supplies</td>
            <td>USD 840.00</td>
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
      <div className="page-header">
        <h1>Fiscal Day</h1>
      </div>
      <div className="cards">
        <div className="card">
          <h3>Status</h3>
          <div className="value" style={{ color: '#10b981' }}>Open</div>
        </div>
        <div className="card">
          <h3>Opened</h3>
          <div className="value" style={{ fontSize: '1.1rem' }}>11 Dec 2026<br/>08:00</div>
        </div>
        <div className="card">
          <h3>Invoices today</h3>
          <div className="value">14</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn">Close Fiscal Day</button>
        <button className="btn outline">View Z-Report</button>
      </div>
    </>
  )
}
