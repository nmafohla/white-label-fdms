import { useState, type ChangeEvent } from 'react'
import { Building2, FileText, Users, ShieldCheck, LayoutDashboard, Calendar, Cpu } from 'lucide-react'

const PASSWORD = 'fiscalise'

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [tab, setTab] = useState<'dashboard' | 'clients' | 'invoices' | 'fiscal' | 'devices' | 'settings'>('dashboard')
  const [brand, setBrand] = useState({ name: 'ZimFiscal', color: '#6366f1', logo: '' })

  if (!authed) {
    return (
      <div className="gate">
        <div className="gate-card">
          <h1>ZimFiscal</h1>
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
        <div className="logo" style={{ color: brand.color }}>{brand.logo ? <img src={brand.logo} alt="" style={{ height: 24, verticalAlign: 'middle', marginRight: 8 }} /> : null}{brand.name}</div>
        {activeClient && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Viewing:</span>
            <strong>{clients.find(c => c.id === activeClient)?.name}</strong>
            <button className="btn outline" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => setActiveClient(null)}>Exit</button>
          </div>
        )}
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
        {tab === 'dashboard' && <Dashboard activeClient={activeClient} />}
        {tab === 'clients' && <Clients clients={clients} onSelect={setActiveClient} />}
        {tab === 'invoices' && <Invoices activeClient={activeClient} clients={clients} />}
        {tab === 'fiscal' && <FiscalDay />}
        {tab === 'devices' && <Devices />}
        {tab === 'settings' && <Settings brand={brand} setBrand={setBrand} />}
      </main>
    </div>
  )
}

function Dashboard({ activeClient }: { activeClient: string | null }) {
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

function Clients({ clients, onSelect }: { clients: { id: string; name: string; tin: string; status: string; invoices: number }[]; onSelect: (id: string) => void }) {
  const exportCSV = () => {
    const header = 'Name,TIN,Status,Invoices'
    const rows = clients.map(c => `${c.name},${c.tin},${c.status},${c.invoices}`).join('\n')
    const blob = new Blob([header + '\n' + rows], { type: 'text/csv' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'clients.csv'
    a.click()
  }

  const importCSV = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = reader.result as string
      const lines = text.split('\n').slice(1)
      alert(`Imported ${lines.filter(l => l.trim()).length} rows (demo — not saved yet)`)
    }
    reader.readAsText(file)
  }

  return (
    <>
      <div className="page-header">
        <h1>Clients</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn outline" onClick={exportCSV}>Export CSV</button>
          <label className="btn outline" style={{ cursor: 'pointer' }}>
            Import CSV
            <input type="file" accept=".csv" onChange={importCSV} style={{ display: 'none' }} />
          </label>
          <button className="btn">+ Add</button>
        </div>
      </div>
      <table>
        <thead>
          <tr><th>Client</th><th>TIN</th><th>Status</th><th>Invoices</th><th></th></tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.id}>
              <td style={{ fontWeight: 500 }}>{c.name}</td>
              <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{c.tin}</td>
              <td><span className={`badge ${c.status === 'Active' ? 'green' : 'yellow'}`}>{c.status}</span></td>
              <td>{c.invoices}</td>
              <td><button className="btn outline" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={() => onSelect(c.id)}>Open</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

function Invoices({ activeClient, clients }: { activeClient: string | null; clients: { id: string; name: string }[] }) {
  const clientName = activeClient ? clients.find(c => c.id === activeClient)?.name : null
  const [showForm, setShowForm] = useState(false)
  const [invoice, setInvoice] = useState({ client: 'Canlap Investments', amount: '', description: '' })
  const [created, setCreated] = useState<{ id: string; qr: string } | null>(null)

  const handleCreate = () => {
    const id = `INV-${String(Date.now()).slice(-4)}`
    const verification = Math.random().toString(36).slice(2, 10).toUpperCase()
    setCreated({ id, qr: `https://fiscalise.hakili.online/verify/${id}?code=${verification}` })
    setShowForm(false)
  }

  return (
    <>
      <div className="page-header">
        <h1>Invoices{clientName ? ` — ${clientName}` : ''}</h1>
        <button className="btn" onClick={() => setShowForm(true)}>+ New</button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>New Invoice</h3>
          <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
            <select value={invoice.client} onChange={e => setInvoice({ ...invoice, client: e.target.value })} style={{ padding: 8, borderRadius: 6, background: '#111', color: '#fff', border: '1px solid #333' }}>
              <option>Canlap Investments</option>
              <option>Harare Supplies</option>
              <option>Bulawayo Traders</option>
            </select>
            <input placeholder="Description" value={invoice.description} onChange={e => setInvoice({ ...invoice, description: e.target.value })} style={{ padding: 8, borderRadius: 6, background: '#111', color: '#fff', border: '1px solid #333' }} />
            <input placeholder="Amount (USD)" type="number" value={invoice.amount} onChange={e => setInvoice({ ...invoice, amount: e.target.value })} style={{ padding: 8, borderRadius: 6, background: '#111', color: '#fff', border: '1px solid #333' }} />
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn" onClick={handleCreate}>Create & Fiscalise</button>
              <button className="btn outline" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {created && (
        <div className="card" style={{ marginBottom: 16, textAlign: 'center' }}>
          <h3>{created.id} — Fiscalised</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Verification QR</p>
          <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(created.qr)}`} alt="QR" style={{ margin: '12px auto', display: 'block' }} />
          <p style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--muted)' }}>{created.qr}</p>
        </div>
      )}

      <table>
        <thead>
          <tr><th>Invoice</th><th>Client</th><th>Amount</th><th>Status</th></tr>
        </thead>
        <tbody>
          {created && (
            <tr>
              <td style={{ fontWeight: 500 }}>{created.id}</td>
              <td>{invoice.client}</td>
              <td>USD {invoice.amount || '0'}</td>
              <td><span className="badge green">Fiscalised</span></td>
            </tr>
          )}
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
  const [open, setOpen] = useState(true)
  const [showReport, setShowReport] = useState(false)
  return (
    <>
      <div className="page-header"><h1>Fiscal Day</h1></div>
      <div className="cards">
        <div className="card">
          <h3>Status</h3>
          <div className="value" style={{ color: open ? 'var(--green)' : 'var(--yellow)' }}>{open ? 'Open' : 'Closed'}</div>
        </div>
        <div className="card">
          <h3>Today</h3>
          <div className="value">14</div>
        </div>
        <div className="card">
          <h3>Total</h3>
          <div className="value">$2,090</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn" onClick={() => setOpen(!open)}>{open ? 'Close Day' : 'Open Day'}</button>
        <button className="btn outline" onClick={() => setShowReport(!showReport)}>Z-Report</button>
      </div>
      {showReport && (
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Z-Report — {new Date().toLocaleDateString()}</h3>
          <p style={{ color: 'var(--muted)', marginTop: 8 }}>Invoices: 14</p>
          <p style={{ color: 'var(--muted)' }}>Total: USD 2,090</p>
          <p style={{ color: 'var(--muted)' }}>Status: {open ? 'Day still open' : 'Day closed'}</p>
        </div>
      )}
    </>
  )
}

function Settings({ brand, setBrand }: { brand: { name: string; color: string; logo: string }; setBrand: (b: { name: string; color: string; logo: string }) => void }) {
  const handleLogo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setBrand({ ...brand, logo: reader.result as string })
    reader.readAsDataURL(file)
  }
  return (
    <>
      <div className="page-header"><h1>Branding</h1></div>
      <div className="card" style={{ maxWidth: 400 }}>
        <div style={{ display: 'grid', gap: 12 }}>
          <label>Company name
            <input value={brand.name} onChange={e => setBrand({ ...brand, name: e.target.value })} style={{ width: '100%', padding: 8, borderRadius: 6, background: '#111', color: '#fff', border: '1px solid #333', marginTop: 4 }} />
          </label>
          <label>Primary colour
            <input type="color" value={brand.color} onChange={e => setBrand({ ...brand, color: e.target.value })} style={{ width: '100%', height: 40, marginTop: 4, border: 'none', background: 'transparent' }} />
          </label>
          <label>Logo
            <input type="file" accept="image/*" onChange={handleLogo} style={{ marginTop: 4 }} />
          </label>
          {brand.logo && <img src={brand.logo} alt="Logo" style={{ height: 48, marginTop: 8 }} />}
        </div>
      </div>
    </>
  )
}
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
