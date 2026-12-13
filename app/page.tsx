import Link from "next/link";

const menu = [
  { label: "Dashboard", href: "/" },
  { label: "Asset Management", href: "/assets" },
  { label: "Maintenance", href: "/maintenance" },
  { label: "Work Request", href: "/work-request" },
  { label: "Work Order", href: "/work-order" },
  { label: "Inventory", href: "/inventory" },
  { label: "Report", href: "/report" },
  { label: "Master Data", href: "/master-data" },
  { label: "User Management", href: "/users" },
];

export default function Home() {
  return (
    <main className="cmms-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">◇</div>
          <div>
            <strong>CMMS</strong>
            <span>Engineer.PU</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menu.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${
                index === 0 ? "nav-link-active" : ""
              }`}
            >
              <span className="nav-icon">
                {["⌂", "▣", "↻", "◫", "✓", "▤", "▥", "⚙", "♙"][index]}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          ⓘ &nbsp; Help & Support
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="menu-button">☰</button>

          <input
            className="global-search"
            placeholder="Search anything..."
          />

          <div className="topbar-user">
            <span>♧</span>
            <span className="avatar">AD</span>

            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>

            <span>⌄</span>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="page-heading">
            <div>
              <h1>Dashboard</h1>
              <p>Engineering maintenance overview</p>
            </div>

            <div className="date-chip">
              September 2026
            </div>
          </div>

          <div className="welcome-card">
            <div>
              <span className="eyebrow">
                ENGINEER.PU CMMS
              </span>

              <h2>Maintenance Management Center</h2>

              <p>
                Kelola asset, preventive maintenance,
                work order, dan histori pekerjaan
                dalam satu sistem.
              </p>
            </div>

            <Link href="/assets" className="primary-button">
              Open Asset Management →
            </Link>
          </div>

          <div className="kpi-grid">
            <div className="kpi-card">
              <span>Total Assets</span>
              <strong>1,247</strong>
              <small>Registered assets</small>
            </div>

            <div className="kpi-card">
              <span>Active</span>
              <strong>1,188</strong>
              <small>95.3% of assets</small>
            </div>

            <div className="kpi-card">
              <span>PM This Month</span>
              <strong>86</strong>
              <small>Scheduled activities</small>
            </div>

            <div className="kpi-card">
              <span>Open WO</span>
              <strong>14</strong>
              <small>Need attention</small>
            </div>
          </div>

          <div className="dashboard-grid">
            <section className="panel">
              <h3>Maintenance Activity</h3>
              <p>Current operational snapshot</p>

              <div className="activity-list">
                <div>
                  <span className="activity-dot green" />
                  <div>
                    <strong>PM completed</strong>
                    <small>
                      AHU Gedung Utama — 08:40
                    </small>
                  </div>
                  <b>Completed</b>
                </div>

                <div>
                  <span className="activity-dot yellow" />
                  <div>
                    <strong>WO in progress</strong>
                    <small>
                      Genset 01 — Electrical
                    </small>
                  </div>
                  <b>In Progress</b>
                </div>

                <div>
                  <span className="activity-dot red" />
                  <div>
                    <strong>Asset out of service</strong>
                    <small>
                      Cooling Tower 01 — Gedung G
                    </small>
                  </div>
                  <b>Attention</b>
                </div>
              </div>
            </section>

            <section className="panel quick-panel">
              <h3>Quick Access</h3>

              <Link href="/assets">
                ▣ Asset Management
              </Link>

              <Link href="/work-request">
                ◫ Create Work Request
              </Link>

              <Link href="/work-order">
                ✓ Work Order
              </Link>

              <Link href="/report">
                ▥ Reports & KPI
              </Link>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}