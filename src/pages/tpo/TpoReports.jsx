import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/tpo-reports.css";

const reports = [
  { name: "Placement summary 2026", detail: "Company, package and branch wise placement", category: "placement", format: "Excel", meta: "Updated today · 831 placed students" },
  { name: "NAAC placement data", detail: "Format required for accreditation", category: "accreditation", format: "Excel", meta: "NAAC Criterion 5 · Last 3 years data" },
  { name: "Unplaced students list", detail: "409 students · With skill gaps", category: "students", format: "Excel", meta: "Updated today · Branch and CGPA included" },
  { name: "Offer letters issued", detail: "340 offers · Company wise", category: "placement", format: "PDF", meta: "Offer letter copies attached" },
  { name: "Branch wise placement", detail: "CSE, IT, ECE, ME and CE placement percentage", category: "placement", format: "Excel", meta: "Updated today" },
  { name: "Company wise hiring", detail: "Applicants, shortlisted and offers per company", category: "companies", format: "Excel", meta: "86 companies · Drive wise breakup" },
  { name: "Student application history", detail: "Every application, shortlist and rejection", category: "students", format: "Excel", meta: "1240 students · Full season data" },
  { name: "NBA placement data", detail: "Program wise placement for NBA accreditation", category: "accreditation", format: "PDF", meta: "Last 3 batches · Program wise" },
];

const branches = [
  { name: "Computer Science", placed: 286, total: 360 },
  { name: "Information Technology", placed: 214, total: 280 },
  { name: "Electronics", placed: 168, total: 260 },
  { name: "Mechanical", placed: 96, total: 190 },
  { name: "Civil", placed: 67, total: 150 },
];

const packages = [
  { label: "Above ₹10 LPA", students: 42, percent: 12 },
  { label: "₹7 to ₹10 LPA", students: 118, percent: 35 },
  { label: "₹5 to ₹7 LPA", students: 164, percent: 48 },
  { label: "Below ₹5 LPA", students: 16, percent: 5 },
];

const categoryText = {
  placement: "Placement",
  students: "Students",
  companies: "Companies",
  accreditation: "Accreditation",
};

const totalStudents = branches.reduce((sum, b) => sum + b.total, 0);
const placedStudents = branches.reduce((sum, b) => sum + b.placed, 0);
const placementRate = Math.round((placedStudents / totalStudents) * 100);
const totalOffers = packages.reduce((sum, p) => sum + p.students, 0);

const stats = [
  { label: "Placement rate", value: `${placementRate}%`, note: `${placedStudents} of ${totalStudents} students placed`, dark: true },
  { label: "Total offers", value: totalOffers, note: "Highest package ₹18 LPA" },
  { label: "Average package", value: "₹6.8 LPA", note: "Median package ₹6.5 LPA" },
  { label: "Companies visited", value: 86, note: "3 pending approval" },
];

const branchRows = branches.map((b) => {
  const percent = Math.round((b.placed / b.total) * 100);
  return { label: b.name, percent, right: `${b.placed} / ${b.total} placed · ${percent}%` };
});

const packageRows = packages.map((p) => ({
  label: p.label,
  percent: p.percent,
  right: `${p.students} offers · ${p.percent}%`,
}));

function Bars({ rows, filled }) {
  return rows.map((row) => (
    <div className="branch" key={row.label}>
      <div className="branch-top">
        <b>{row.label}</b>
        <span>{row.right}</span>
      </div>
      <div className="bar">
        <i style={{ width: filled ? `${row.percent}%` : 0 }}></i>
      </div>
    </div>
  ));
}

export default function TpoReports() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [format, setFormat] = useState("all");
  const [barsFilled, setBarsFilled] = useState(false);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const barTimer = setTimeout(() => setBarsFilled(true), 200);
    return () => {
      clearTimeout(barTimer);
      clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((previous) => ({ ...previous, show: false }));
    }, 3400);
  };

  const downloadReport = (name, fileFormat) => {
    showToast(name + " (" + fileFormat + ") is being prepared. Download will start in full version.");
  };

  const q = query.toLowerCase();
  const list = reports.filter((report) => {
    const text = (report.name + " " + report.detail).toLowerCase();
    return (
      text.includes(q) &&
      (category === "all" || report.category === category) &&
      (format === "all" || report.format === format)
    );
  });

  return (
    <div id="trep">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link to="/tpo">Dashboard</Link>
            <Link to="/tpo/companies">Companies <span className="badge">3</span></Link>
            <Link to="/tpo/drives">Placement Drives</Link>
            <Link to="/tpo/students">Students</Link>
            <Link className="active" to="/tpo/reports">Reports</Link>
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
              <h1>Reports</h1>
              <p>Batch 2026 · Placement data for college, NAAC and management.</p>
            </div>
            <button className="btn" onClick={() => downloadReport("Placement summary 2026", "Excel")}>
              Export placement summary
            </button>
          </div>

          <section className="stats reveal">
            {stats.map((stat) => (
              <div className={`stat ${stat.dark ? "dark" : ""}`} key={stat.label}>
                <span>{stat.label}</span>
                <b>{stat.value}</b>
                <small>{stat.note}</small>
              </div>
            ))}
          </section>

          <div className="grid">
            <section className="panel reveal">
              <div className="panel-head">
                <h2>All reports</h2>
                <span>Showing {list.length} of {reports.length}</span>
              </div>
              <div className="toolbar">
                <input
                  placeholder="Search report"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="all">All categories</option>
                  <option value="placement">Placement</option>
                  <option value="students">Students</option>
                  <option value="companies">Companies</option>
                  <option value="accreditation">Accreditation</option>
                </select>
                <select value={format} onChange={(event) => setFormat(event.target.value)}>
                  <option value="all">All formats</option>
                  <option>Excel</option>
                  <option>PDF</option>
                </select>
              </div>

              <div>
                {list.length === 0 && (
                  <div className="empty"><b>No reports found</b>Try changing search or filters.</div>
                )}

                {list.map((report) => (
                  <article className="report" key={report.name}>
                    <div className="report-info">
                      <b>{report.name}</b>
                      <span>{report.detail}<br />{report.meta}</span>
                      <div className="tags">
                        <span>{categoryText[report.category]}</span>
                        <span>{report.format}</span>
                      </div>
                    </div>
                    <div className="actions">
                      <button className="small-btn primary" onClick={() => downloadReport(report.name, report.format)}>
                        Download {report.format}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <div>
              <section className="panel reveal">
                <div className="panel-head"><h2>Placement by branch</h2></div>
                <div><Bars rows={branchRows} filled={barsFilled} /></div>
              </section>

              <section className="panel reveal">
                <div className="panel-head"><h2>Package distribution</h2></div>
                <div><Bars rows={packageRows} filled={barsFilled} /></div>
              </section>
            </div>
          </div>
        </main>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}