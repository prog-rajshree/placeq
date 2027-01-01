import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../../styles/tpo-dashboard.css";

const INITIAL_COMPANIES = [
  { id: 1, name: "Zeta", initials: "ZE", detail: "Frontend Intern · ₹30k/month · Remote", meta: "Requested on 24 Dec · Expected 40 students", status: "pending", tags: ["React", "JavaScript"] },
  { id: 2, name: "Deloitte", initials: "DE", detail: "Analyst, Technology · ₹7.6 LPA · Bangalore", meta: "Requested on 25 Dec · Expected 120 students", status: "pending", tags: ["SQL", "Java", "Communication"] },
  { id: 3, name: "Microsoft", initials: "MS", detail: "Software Engineer · ₹18 LPA · Hyderabad", meta: "Requested on 26 Dec · CGPA cutoff 9.0", status: "pending", tags: ["DSA", "Java", "System Design"] },
  { id: 4, name: "TCS", initials: "TC", detail: "Frontend Developer · ₹7 LPA · Bangalore", meta: "Drive on 30 Dec · 142 applicants", status: "approved", tags: ["React", "JavaScript"] },
  { id: 5, name: "Infosys", initials: "IN", detail: "Systems Engineer · ₹6.5 LPA · Hyderabad", meta: "Drive on 02 Jan · 218 applicants", status: "approved", tags: ["Java", "SQL", "DSA"] },
];

const INITIAL_NOTICES = [
  { id: 1, title: "TCS drive reporting time", text: "All shortlisted students report at 9:00 AM on 30 Dec in Seminar Hall 1 with college ID.", meta: "Sent today · All final year students" },
  { id: 2, title: "Resume verification deadline", text: "Students who have not verified their resume must visit TPO office before 03 Jan.", meta: "Sent yesterday · Unplaced students" },
];

const BRANCHES = [
  { name: "Computer Science", placed: 286, total: 360 },
  { name: "Information Technology", placed: 214, total: 280 },
  { name: "Electronics", placed: 168, total: 260 },
  { name: "Mechanical", placed: 96, total: 190 },
  { name: "Civil", placed: 67, total: 150 },
];

const DRIVES = [
  { day: "30", month: "DEC", name: "TCS Ninja", info: "142 students · Aptitude + Coding", pill: "Confirmed" },
  { day: "02", month: "JAN", name: "Infosys", info: "98 students · Technical interviews", pill: "Confirmed" },
  { day: "05", month: "JAN", name: "Wipro", info: "Pre-placement talk · Seminar Hall", pill: "Venue pending", wait: true },
  { day: "08", month: "JAN", name: "Accenture", info: "76 students · Online assessment", pill: "Confirmed" },
];

const REPORTS = [
  { title: "Placement summary 2026", info: "Company, package and branch wise", file: "Placement summary 2026", type: "Excel" },
  { title: "NAAC placement data", info: "Format required for accreditation", file: "NAAC placement data", type: "Excel" },
  { title: "Unplaced students list", info: "409 students · With skill gaps", file: "Unplaced students list", type: "Excel" },
  { title: "Offer letters issued", info: "340 offers · Company wise", file: "Offer letters list", type: "PDF" },
];

const EMPTY_NOTICE = { title: "", audience: "All final year students", message: "" };

export default function TpoDashboard() {
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [filter, setFilter] = useState("all");
  const [barsFilled, setBarsFilled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_NOTICE);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "TPO Dashboard | PlaceQ";
    const barTimer = setTimeout(() => setBarsFilled(true), 200);
    return () => {
      document.title = previousTitle;
      clearTimeout(barTimer);
      clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3400);
  };

  const totalStudents = BRANCHES.reduce((sum, b) => sum + b.total, 0);
  const placedStudents = BRANCHES.reduce((sum, b) => sum + b.placed, 0);
  const placementRate = Math.round((placedStudents / totalStudents) * 100);
  const pending = companies.filter((c) => c.status === "pending").length;
  const approved = companies.filter((c) => c.status === "approved").length;
  const list = companies.filter((c) => filter === "all" || c.status === filter);

  const changeCompany = (company, status) => {
    setCompanies((items) => items.map((c) => (c.id === company.id ? { ...c, status } : c)));

    if (status === "approved") showToast(`${company.name} approved. Recruiter can now post jobs for students.`);
    if (status === "rejected") showToast(`${company.name} rejected. Recruiter has been notified.`);
    if (status === "pending") showToast(`${company.name} moved back to pending approvals.`);
  };

  const downloadReport = (name) =>
    showToast(`${name} is being prepared. Download will start in full version.`);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const sendNotice = (e) => {
    e.preventDefault();
    setNotices((items) => [
      {
        id: Date.now(),
        title: form.title.trim(),
        text: form.message.trim(),
        meta: `Sent just now · ${form.audience}`,
      },
      ...items,
    ]);
    setModalOpen(false);
    setForm(EMPTY_NOTICE);
    showToast(`Notice sent to ${form.audience.toLowerCase()}.`);
  };

  return (
    <div id="td">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link className="active" to="/tpo">Dashboard</Link>
            <Link to="/tpo/drives">Companies <span className="badge">{pending}</span></Link>
            <Link to="/tpo/drives">Placement Drives</Link>
            <Link to="/tpo/students">Students</Link>
            <Link to="/tpo/reports">Reports</Link>
            <Link to="/tpo/notices">Notices</Link>
          </nav>
          <div className="side-profile">
            <div className="avatar">RM</div>
            <b>Dr. Rajesh Mehta</b>
            <span>Training and Placement Officer</span>
            <div className="logout"><Link to="/login">Logout →</Link></div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>Placement Overview</h1>
              <p>
                Batch 2026 · <b>{pending} {pending === 1 ? "company" : "companies"}</b> waiting for your approval.
              </p>
            </div>
            <div className="top-actions">
              <button className="btn ghost" onClick={() => downloadReport("Placement report")}>Export report</button>
              <button className="btn" onClick={() => setModalOpen(true)}>+ Send notice</button>
            </div>
          </div>

          <section className="stats reveal">
            <div className="stat dark"><span>Placement rate</span><b>{placementRate}%</b><small>{placedStudents} of {totalStudents} students placed</small></div>
            <div className="stat"><span>Companies approved</span><b>{86 + approved - 2}</b><small>{pending} pending approval</small></div>
            <div className="stat"><span>Total offers</span><b>340</b><small>Highest package ₹18 LPA</small></div>
            <div className="stat"><span>Average package</span><b>₹6.8 LPA</b><small>Median package ₹6.5 LPA</small></div>
          </section>

          <div className="grid">
            <div>
              <section className="panel reveal">
                <div className="panel-head">
                  <h2>Company approvals</h2>
                  <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="all">All companies</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div>
                  {list.length === 0 ? (
                    <div className="empty"><b>No companies here</b>Nothing in this category right now.</div>
                  ) : (
                    list.map((c) => (
                      <article className="company" key={c.id}>
                        <div className="c-logo">{c.initials}</div>
                        <div className="c-info">
                          <b>{c.name}</b>
                          <p>{c.detail}<br />{c.meta}</p>
                          <div className="tags">
                            {c.tags.map((t) => <span key={t}>{t}</span>)}
                          </div>
                        </div>
                        <span className={`status ${c.status}`}>{c.status}</span>
                        <div className="actions">
                          {c.status === "pending" ? (
                            <>
                              <button className="small-btn primary" onClick={() => changeCompany(c, "approved")}>Approve</button>
                              <button className="small-btn danger" onClick={() => changeCompany(c, "rejected")}>Reject</button>
                            </>
                          ) : (
                            <button className="small-btn" onClick={() => changeCompany(c, "pending")}>Undo</button>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section className="panel reveal">
                <div className="panel-head">
                  <h2>Placement by branch</h2>
                  <Link to="/tpo/reports" onClick={(e) => { e.preventDefault(); downloadReport("Branch wise placement report"); }}>
                    Download →
                  </Link>
                </div>
                <div>
                  {BRANCHES.map((b) => {
                    const percent = Math.round((b.placed / b.total) * 100);
                    return (
                      <div className="branch" key={b.name}>
                        <div className="branch-top">
                          <b>{b.name}</b>
                          <span>{b.placed} / {b.total} placed · <b className="percent">{percent}%</b></span>
                        </div>
                        <div className="bar"><i style={{ width: barsFilled ? `${percent}%` : 0 }} /></div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>

            <div>
              <section className="panel reveal">
                <div className="panel-head"><h2>Upcoming drives</h2></div>
                {DRIVES.map((d) => (
                  <div className="drive" key={d.name}>
                    <div className="date">{d.day}<br />{d.month}</div>
                    <div><b>{d.name}</b><span>{d.info}</span></div>
                    <span className={`pill ${d.wait ? "wait" : ""}`}>{d.pill}</span>
                  </div>
                ))}
              </section>

              <section className="panel reveal">
                <div className="panel-head"><h2>Reports</h2></div>
                {REPORTS.map((r) => (
                  <div className="report" key={r.title}>
                    <div><b>{r.title}</b><span>{r.info}</span></div>
                    <button className="small-btn" onClick={() => downloadReport(r.file)}>{r.type}</button>
                  </div>
                ))}
              </section>

              <section className="panel reveal">
                <div className="panel-head">
                  <h2>Recent notices</h2>
                  <Link to="/tpo/notices" onClick={(e) => { e.preventDefault(); setModalOpen(true); }}>+ New</Link>
                </div>
                <div>
                  {notices.map((n) => (
                    <article className="notice" key={n.id}>
                      <b>{n.title}</b>
                      <p>{n.text}</p>
                      <p className="notice-meta">{n.meta}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>

      <div
        className={`modal-bg ${modalOpen ? "show" : ""}`}
        onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
      >
        <div className="modal">
          <h3>Send notice</h3>
          <p className="hint">This notice will appear on student dashboards and can also be sent by email.</p>
          <form onSubmit={sendNotice}>
            <label>Notice title</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="For example, TCS drive reporting time" required />
            <label>Send to</label>
            <select name="audience" value={form.audience} onChange={handleChange}>
              <option>All final year students</option>
              <option>CSE students</option>
              <option>IT students</option>
              <option>Unplaced students only</option>
              <option>Shortlisted students only</option>
            </select>
            <label>Message</label>
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Write the notice clearly. Include date, time and venue if applicable." required />
            <div className="modal-actions">
              <button type="button" className="cancel" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="confirm">Send notice</button>
            </div>
          </form>
        </div>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}