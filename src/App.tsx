import { useState } from 'react'
import { Building2, FileText, Users, ShieldCheck } from 'lucide-react'

const PASSWORD = 'fiscalise'

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [tab, setTab] = useState<'dashboard' | 'clients' | 'invoices'>('dashboard')

  if (!authed) {
    return (
      <div className="gate">
        <div className="gate-card">
          <h1>Fiscalise</h1>
          <p>White-label FDMS Platform</p>
          <input
            type="password"
            placeholder="Password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && pw === PASSWORD && setAuthed(true)}
          />
          <button onClick={() => pw === PASSWORD && setAuthed(true)}>
            Enter
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">Fiscalise</div>
        <nav className="nav">
          <button className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}>
            Dashboard
          </button>
          <button className={tab === 'clients' ? 'active' : ''} onClick={() => setTab('clients')}>
            Clients
          </button>
          <button className={tab === 'invoices' ? 'active' : ''} onClick={() => setTab('invoices')}>
            Invoices
          </button>
        </nav>
      </header>

      <main className="main">
        {tab === 'dashboard' && <Dashboard />}
        {tab === 'clients' && <Clients />}
        {tab === 'invoices' && <Invoices />}
      </main>
    </div>
  )
}

function Dashboard() {
  return (
    <>
      <h2 style={{ marginBottom: 24 }}>Consultancy Dashboard</h2>
      <div className="cards">
        <div className="card">
          <h3><Users size={16} style={{ verticalAlign: 'middle' }} /> Clients</h3>
          <div className="value">12</div>
        </div>
        <div className="card">
          <h3><FileText size={16} style={{ verticalAlign: 'middle' }} /> Invoices this month</h3>
          <div className="value">184</div>
        </div>
        <div className="card">
          <h3><ShieldCheck size={16} style={{ verticalAlign: 'middle' }} /> Fiscalised</h3>
          <div className="value">100%</div>
        </div>
        <div className="card">
          <h3><Building2 size={16} style={{ verticalAlign: 'middle' }} /> Active devices</h3>
          <div className="value">12</div>
        </div>
      </div>
      <p style={{ color: 'var(--muted)' }}>
        White-label ZIMRA FDMS platform. Multi-tenant, source code owned by the consultancy.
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
      <h2 style={{ marginBottom: 24 }}>Clients</h2>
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
              <td>{c.name}</td>
              <td>{c.tin}</td>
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
      <h2 style={{ marginBottom: 24 }}>Recent Invoices</h2>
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
            <td>INV-0011</td>
            <td>Canlap Investments</td>
            <td>USD 1,250.00</td>
            <td><span className="badge green">Fiscalised</span></td>
          </tr>
          <tr>
            <td>INV-0010</td>
            <td>Harare Supplies</td>
            <td>USD 840.00</td>
            <td><span className="badge green">Fiscalised</span></td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
