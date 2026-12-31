
import { useState } from 'react'
import {
  LayoutDashboard, Users, Wifi, CreditCard, Receipt,
  Settings, Bell, Search, LogOut, IndianRupee,
  Plus, Download, Filter, Activity, TrendingUp
} from 'lucide-react'
import './App.css'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Customers', icon: Users },
  { name: 'Internet Plans', icon: Wifi },
  { name: 'Recharge', icon: CreditCard },
  { name: 'Payments', icon: Receipt },
  { name: 'Settings', icon: Settings },
]

const customers = [
  { name: 'Rahul Sharma', email: 'rahul@email.com', phone: '9876543210', plan: 'Premium 100 Mbps', amount: '₹799', status: 'Active' },
  { name: 'Priya Patel', email: 'priya@email.com', phone: '9876543211', plan: 'Basic 50 Mbps', amount: '₹499', status: 'Active' },
  { name: 'Amit Verma', email: 'amit@email.com', phone: '9876543212', plan: 'Standard 75 Mbps', amount: '₹649', status: 'Pending' },
  { name: 'Sneha Joshi', email: 'sneha@email.com', phone: '9876543213', plan: 'Premium 100 Mbps', amount: '₹799', status: 'Active' },
]

function Dashboard() {
  return (
    <>
      <div className="welcome">
        <div><h1>Welcome back, Admin! 👋</h1><p>Here's what's happening with your ISP business today.</p></div>
        <span className="date-button">30 December 2026</span>
      </div>

      <div className="stats-grid">
        {[
          ['Total Customers', '2,845', 'purple'],
          ['Active Connections', '2,410', 'blue'],
          ['Monthly Revenue', '₹4,28,500', 'green'],
          ['Pending Payments', '₹32,800', 'orange'],
        ].map(([label, value, color]) => (
          <div className="stat-card" key={label}>
            <div className="stat-top"><span>{label}</span><div className={`stat-icon ${color}`}><Activity /></div></div>
            <h2>{value}</h2>
            <p className="positive"><TrendingUp size={15}/> 12.5% <span>vs last month</span></p>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="panel-heading"><div><h3>Recent Customers</h3><p>Latest customer registrations</p></div></div>
        <CustomerTable />
      </div>
    </>
  )
}

function CustomerTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Customer</th><th>Phone</th><th>Plan</th><th>Monthly Fee</th><th>Status</th></tr></thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.phone}>
              <td><strong>{c.name}</strong><small>{c.email}</small></td>
              <td>{c.phone}</td><td>{c.plan}</td><td>{c.amount}</td>
              <td><span className={`status ${c.status === 'Active' ? 'active-status' : 'pending-status'}`}>{c.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Customers() {
  return (
    <div className="panel">
      <div className="panel-heading">
        <div><h3>Customer Management</h3><p>Manage all your internet subscribers here.</p></div>
        <button className="primary-button"><Plus size={16}/> Add Customer</button>
      </div>
      <div className="stats-grid mini-stats">
        <div className="stat-card"><span>Total Customers</span><h2>2,845</h2></div>
        <div className="stat-card"><span>Active Customers</span><h2>2,410</h2></div>
      </div>
      <CustomerTable />
    </div>
  )
}

function InternetPlans() {
  const plans = [
    { name: 'Basic', speed: '50 Mbps', price: '₹499', duration: '30 Days' },
    { name: 'Standard', speed: '75 Mbps', price: '₹649', duration: '30 Days' },
    { name: 'Premium', speed: '100 Mbps', price: '₹799', duration: '30 Days' },
    { name: 'Ultra', speed: '200 Mbps', price: '₹1,199', duration: '30 Days' },
  ]

  return (
    <div className="panel">
      <div className="panel-heading">
        <div><h3>Internet Plans</h3><p>Manage your available broadband packages.</p></div>
        <button className="primary-button"><Plus size={16}/> Create Plan</button>
      </div>
      <div className="plans-grid">
        {plans.map(plan => (
          <div className="plan-card" key={plan.name}>
            <Wifi size={25}/>
            <h3>{plan.name}</h3>
            <h2>{plan.price}<small>/month</small></h2>
            <p>{plan.speed} speed</p>
            <p>{plan.duration} validity</p>
            <button className="secondary-button">Edit Plan</button>
          </div>
        ))}
      </div>
    </div>
  )
}

function Recharge() {
  return (
    <div className="panel">
      <h3>Customer Recharge</h3>
      <p>Recharge an existing customer connection.</p>
      <div className="recharge-form">
        <label>Customer Mobile Number</label>
        <input placeholder="Enter 10-digit mobile number"/>
        <label>Select Internet Plan</label>
        <select><option>Select a plan</option><option>Basic - ₹499</option><option>Standard - ₹649</option><option>Premium - ₹799</option><option>Ultra - ₹1,199</option></select>
        <label>Recharge Amount</label>
        <input placeholder="Enter amount" type="number"/>
        <button className="primary-button">Proceed with Recharge</button>
      </div>
    </div>
  )
}

function Payments() {
  return (
    <div className="panel">
      <div className="panel-heading"><div><h3>Payment Management</h3><p>Track customer payments and outstanding balances.</p></div><button className="primary-button"><Download size={16}/> Export</button></div>
      <div className="stats-grid mini-stats">
        <div className="stat-card"><span>Total Collected</span><h2>₹4,28,500</h2></div>
        <div className="stat-card"><span>Pending Amount</span><h2>₹32,800</h2></div>
      </div>
      <CustomerTable />
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="panel">
      <h3>Settings</h3>
      <p>Manage your ISP company details and preferences.</p>
      <div className="recharge-form">
        <label>Company Name</label><input defaultValue="FiberFlow Internet Services"/>
        <label>Contact Email</label><input defaultValue="admin@fiberflow.in"/>
        <label>Contact Number</label><input defaultValue="9876543210"/>
        <button className="primary-button">Save Settings</button>
      </div>
    </div>
  )
}

function App() {
  const [activeMenu, setActiveMenu] = useState('Dashboard')

  const pages = {
    Dashboard: <Dashboard />,
    Customers: <Customers />,
    'Internet Plans': <InternetPlans />,
    Recharge: <Recharge />,
    Payments: <Payments />,
    Settings: <SettingsPage />,
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Wifi size={25}/></div>
          <div><h2>FiberFlow</h2><span>ISP MANAGEMENT</span></div>
        </div>
        <div className="menu-label">MAIN MENU</div>
        <nav>
          {menuItems.map(item => {
            const Icon = item.icon
            return <button key={item.name} className={`menu-item ${activeMenu === item.name ? 'active' : ''}`} onClick={() => setActiveMenu(item.name)}>
              <Icon size={19}/><span>{item.name}</span>
            </button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="profile"><div className="avatar">A</div><div><strong>Admin User</strong><small>Administrator</small></div><LogOut size={18}/></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="breadcrumb">Pages / {activeMenu}</span><h2>{activeMenu}</h2></div>
          <div className="top-actions">
            <div className="search-box"><Search size={18}/><input placeholder="Search anything..."/></div>
            <button className="notification"><Bell size={20}/></button>
            <div className="top-avatar">A</div>
          </div>
        </header>
        <section className="dashboard">{pages[activeMenu]}</section>
      </main>
    </div>
  )
}

export default App
