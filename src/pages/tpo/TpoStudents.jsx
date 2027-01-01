import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/tpo-students.css";

const branches = [
  { name: "Computer Science", code: "CSE", placed: 286, total: 360 },
  { name: "Information Technology", code: "IT", placed: 214, total: 280 },
  { name: "Electronics", code: "ECE", placed: 168, total: 260 },
  { name: "Mechanical", code: "ME", placed: 96, total: 190 },
  { name: "Civil", code: "CE", placed: 67, total: 150 },
];

const initialStudents = [
  { id: 1, name: "Ananya Sharma", initials: "AS", branch: "CSE", cgpa: 8.7, status: "process", detail: "Interview at TCS · Frontend Developer", skills: ["React", "JavaScript", "SQL"], applications: 6 },
  { id: 2, name: "Kabir Singh", initials: "KS", branch: "IT", cgpa: 8.9, status: "process", detail: "Shortlisted at TCS · Frontend Developer", skills: ["React", "TypeScript", "Git"], applications: 5 },
  { id: 3, name: "Sneha Patel", initials: "SP", branch: "CSE", cgpa: 9.1, status: "placed", detail: "Placed at Cognizant · ₹6 LPA", skills: ["Java", "SQL", "DSA"], applications: 8 },
  { id: 4, name: "Arjun Mehta", initials: "AM", branch: "CSE", cgpa: 8.2, status: "unplaced", detail: "Applied to 4 drives · No shortlist yet", skills: ["JavaScript", "HTML/CSS", "React"], applications: 4 },
  { id: 5, name: "Isha Gupta", initials: "IG", branch: "ECE", cgpa: 8.6, status: "process", detail: "Applied at TCS · Data Analyst", skills: ["SQL", "Python", "Excel"], applications: 3 },
  { id: 6, name: "Rohan Verma", initials: "RV", branch: "IT", cgpa: 7.8, status: "unplaced", detail: "Applied to 2 drives · Skill gap: DSA", skills: ["Java", "SQL"], applications: 2 },
  { id: 7, name: "Meera Nair", initials: "MN", branch: "CSE", cgpa: 9.0, status: "placed", detail: "Placed at Capgemini · ₹5.8 LPA", skills: ["Python", "SQL", "Tableau"], applications: 7 },
  { id: 8, name: "Dev Malhotra", initials: "DM", branch: "ECE", cgpa: 8.4, status: "unplaced", detail: "Applied to 3 drives · No shortlist yet", skills: ["Java", "DSA", "Spring"], applications: 3 },
  { id: 9, name: "Tanvi Joshi", initials: "TJ", branch: "IT", cgpa: 8.1, status: "unplaced", detail: "Applied to 1 drive · Resume not verified", skills: ["React", "CSS", "Figma"], applications: 1 },
  { id: 10, name: "Sara Khan", initials: "SK", branch: "CSE", cgpa: 8.8, status: "placed", detail: "Placed at Cognizant · ₹6 LPA", skills: ["Java", "React", "SQL"], applications: 9 },
  { id: 11, name: "Vikram Yadav", initials: "VY", branch: "ME", cgpa: 7.9, status: "unplaced", detail: "No applications yet · Needs counselling", skills: ["AutoCAD", "SolidWorks"], applications: 0 },
  { id: 12, name: "Priya Singh", initials: "PS", branch: "CE", cgpa: 8.3, status: "process", detail: "Shortlisted at Wipro · Project Engineer", skills: ["AutoCAD", "Excel"], applications: 2 },
];

const statusText = { placed: "Placed", process: "In process", unplaced: "Unplaced" };

const sorters = {
  cgpa: (a, b) => b.cgpa - a.cgpa,
  name: (a, b) => a.name.localeCompare(b.name),
  applications: (a, b) => b.applications - a.applications,
};

const totalStudents = branches.reduce((sum, branch) => sum + branch.total, 0);
const placedStudents = branches.reduce((sum, branch) => sum + branch.placed, 0);
const unplacedStudents = totalStudents - placedStudents;
const placementRate = Math.round((placedStudents / totalStudents) * 100);

const statCards = [
  { key: "all", label: "Total students", value: totalStudents, note: "Batch 2026, all branches" },
  { key: "placed", label: "Placed", value: placedStudents, note: `${placementRate}% placement rate` },
  { key: "process", label: "In process", value: 186, note: "Shortlisted or in interview" },
  { key: "unplaced", label: "Unplaced", value: unplacedStudents, note: "Need upcoming drives" },
];

export default function TpoStudents() {
  const [students] = useState(initialStudents);
  const [query, setQuery] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("cgpa");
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

  const filterBranch = (code) => {
    setBranchFilter(code);
    showToast("Showing " + code + " students.");
  };

  const downloadReport = (event) => {
    event.preventDefault();
    showToast("Branch wise placement report is being prepared.");
  };

  const q = query.toLowerCase();
  const list = students
    .filter((student) => {
      const text = (student.name + " " + student.skills.join(" ") + " " + student.detail).toLowerCase();
      return (
        text.includes(q) &&
        (branchFilter === "all" || student.branch === branchFilter) &&
        (statusFilter === "all" || student.status === statusFilter)
      );
    })
    .sort(sorters[sort]);

  const renderAction = (student) => {
    if (student.status === "unplaced") {
      return (
        <button className="small-btn primary" onClick={() => showToast("Counselling invite sent to " + student.name + ".")}>
          Invite to counselling
        </button>
      );
    }
    if (student.status === "process") {
      return (
        <button className="small-btn" onClick={() => showToast(student.name + " application history will open here.")}>
          View applications
        </button>
      );
    }
    return (
      <button className="small-btn" onClick={() => showToast(student.name + " offer letter will open here.")}>
        Offer letter
      </button>
    );
  };

  return (
    <div id="tstu">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link to="/tpo">Dashboard</Link>
            <Link to="/tpo/companies">Companies <span className="badge">3</span></Link>
            <Link to="/tpo/drives">Placement Drives</Link>
            <Link className="active" to="/tpo/students">Students</Link>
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
              <h1>Students</h1>
              <p>Batch 2026 · <b>{placedStudents} of {totalStudents} students placed</b> · {unplacedStudents} still unplaced.</p>
            </div>
            <div className="top-actions">
              <button className="btn ghost" onClick={() => showToast("Unplaced students list is being prepared. Download will start in full version.")}>Export unplaced</button>
              <button className="btn" onClick={() => showToast("Notice will be sent to unplaced students.")}>Notify unplaced</button>
            </div>
          </div>

          <section className="stats reveal">
            {statCards.map((card) => (
              <div
                key={card.key}
                className={`stat ${statusFilter === card.key ? "dark" : ""}`}
                onClick={() => setStatusFilter(card.key)}
              >
                <span>{card.label}</span>
                <b>{card.value}</b>
                <small>{card.note}</small>
              </div>
            ))}
          </section>

          <div className="grid">
            <section className="panel reveal">
              <div className="panel-head">
                <h2>All students</h2>
                <span>Showing {list.length} students</span>
              </div>
              <div className="toolbar">
                <input
                  placeholder="Search student or skill"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <select value={branchFilter} onChange={(event) => setBranchFilter(event.target.value)}>
                  <option value="all">All branches</option>
                  {branches.map((branch) => <option key={branch.code}>{branch.code}</option>)}
                </select>
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="all">All status</option>
                  <option value="placed">Placed</option>
                  <option value="process">In process</option>
                  <option value="unplaced">Unplaced</option>
                </select>
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="cgpa">Sort: Highest CGPA</option>
                  <option value="name">Sort: Name A-Z</option>
                  <option value="applications">Sort: Most applications</option>
                </select>
              </div>

              <div>
                {list.length === 0 && (
                  <div className="empty"><b>No students found</b>Try changing search or filters.</div>
                )}

                {list.map((student) => (
                  <article className="student" key={student.id}>
                    <div className="s-avatar">{student.initials}</div>
                    <div className="s-info">
                      <b>{student.name}</b>
                      <p>{student.branch} · {student.cgpa} CGPA · {student.applications} applications<br />{student.detail}</p>
                      <div className="tags">
                        {student.skills.map((skill) => <span key={skill}>{skill}</span>)}
                      </div>
                    </div>
                    <span className={`status ${student.status}`}>{statusText[student.status]}</span>
                    <div className="actions">{renderAction(student)}</div>
                  </article>
                ))}
              </div>
            </section>

            <section className="panel reveal">
              <div className="panel-head">
                <h2>Placement by branch</h2>
                <a href="#" onClick={downloadReport}>Download →</a>
              </div>
              <div>
                {branches.map((branch) => {
                  const percent = Math.round((branch.placed / branch.total) * 100);
                  return (
                    <div className="branch" key={branch.code} onClick={() => filterBranch(branch.code)}>
                      <div className="branch-top">
                        <b>{branch.name}</b>
                        <span>{branch.placed} / {branch.total} placed · <b className="percent">{percent}%</b></span>
                      </div>
                      <div className="bar"><i style={{ width: barsFilled ? `${percent}%` : 0 }}></i></div>
                    </div>
                  );
                })}
              </div>
              <p className="branch-hint">Branch par click karo, left wali list usi branch ki ho jayegi.</p>
            </section>
          </div>
        </main>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}