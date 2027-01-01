import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/candidates.css";

const INITIAL_CANDIDATES = [
  { id: 1, name: "Ananya Sharma", initials: "AS", job: "Frontend Developer", branch: "CSE", cgpa: 8.7, match: 92, status: "interview", skills: ["React", "JavaScript", "SQL"], applied: "Applied 2 days ago" },
  { id: 2, name: "Kabir Singh", initials: "KS", job: "Frontend Developer", branch: "IT", cgpa: 8.9, match: 90, status: "shortlisted", skills: ["React", "TypeScript", "Git"], applied: "Applied 2 days ago" },
  { id: 3, name: "Sneha Patel", initials: "SP", job: "Systems Engineer", branch: "CSE", cgpa: 9.1, match: 89, status: "interview", skills: ["Java", "SQL", "DSA"], applied: "Applied 3 days ago" },
  { id: 4, name: "Arjun Mehta", initials: "AM", job: "Frontend Developer", branch: "CSE", cgpa: 8.2, match: 85, status: "new", skills: ["JavaScript", "HTML/CSS", "React"], applied: "Applied today" },
  { id: 5, name: "Isha Gupta", initials: "IG", job: "Data Analyst", branch: "ECE", cgpa: 8.6, match: 83, status: "new", skills: ["SQL", "Python", "Excel"], applied: "Applied today" },
  { id: 6, name: "Rohan Verma", initials: "RV", job: "Systems Engineer", branch: "IT", cgpa: 7.8, match: 74, status: "new", skills: ["Java", "SQL"], applied: "Applied yesterday" },
  { id: 7, name: "Meera Nair", initials: "MN", job: "Data Analyst", branch: "CSE", cgpa: 9.0, match: 88, status: "shortlisted", skills: ["Python", "SQL", "Tableau"], applied: "Applied 4 days ago" },
  { id: 8, name: "Dev Malhotra", initials: "DM", job: "Systems Engineer", branch: "ECE", cgpa: 8.4, match: 81, status: "new", skills: ["Java", "DSA", "Spring"], applied: "Applied today" },
  { id: 9, name: "Tanvi Joshi", initials: "TJ", job: "Frontend Developer", branch: "IT", cgpa: 8.1, match: 79, status: "new", skills: ["React", "CSS", "Figma"], applied: "Applied yesterday" },
  { id: 10, name: "Aditya Rao", initials: "AR", job: "Data Analyst", branch: "IT", cgpa: 7.9, match: 72, status: "rejected", skills: ["Excel", "SQL"], applied: "Applied 5 days ago" },
  { id: 11, name: "Sara Khan", initials: "SK", job: "Systems Engineer", branch: "CSE", cgpa: 8.8, match: 86, status: "shortlisted", skills: ["Java", "React", "SQL"], applied: "Applied 3 days ago" },
  { id: 12, name: "Nikhil Bose", initials: "NB", job: "Frontend Developer", branch: "ECE", cgpa: 7.6, match: 68, status: "rejected", skills: ["HTML/CSS", "JavaScript"], applied: "Applied 6 days ago" },
];

const JOBS = ["Frontend Developer", "Systems Engineer", "Data Analyst"];

const STATUS_LABELS = {
  new: "New",
  shortlisted: "Shortlisted",
  interview: "Interview",
  rejected: "Rejected",
};

const SORTERS = {
  match: (a, b) => b.match - a.match,
  cgpa: (a, b) => b.cgpa - a.cgpa,
  name: (a, b) => a.name.localeCompare(b.name),
};

const STATUS_MESSAGES = {
  shortlisted: (name) => `${name} shortlisted. Student has been notified.`,
  rejected: (name) => `${name} rejected. Feedback option sent.`,
  interview: (name) => `Interview scheduling opened for ${name}.`,
  new: (name) => `${name} moved back to new candidates.`,
};

export default function Candidates() {
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [filters, setFilters] = useState({
    search: "",
    job: "all",
    status: "all",
    sort: "match",
  });
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Candidates | PlaceQ";
    return () => {
      document.title = previousTitle;
      clearTimeout(toastTimer.current);
    };
  }, []);

  function showToast(text) {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3200);
  }

  function handleFilter(e) {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  function filterStatus(status) {
    setFilters((prev) => ({ ...prev, status }));
  }

  function changeStatus(candidate, status) {
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidate.id ? { ...c, status } : c))
    );
    showToast(STATUS_MESSAGES[status](candidate.name));
  }

  const count = (status) => candidates.filter((c) => c.status === status).length;

  const query = filters.search.toLowerCase();
  const visible = candidates
    .filter((c) => {
      const text = `${c.name} ${c.skills.join(" ")} ${c.job} ${c.branch}`.toLowerCase();
      return (
        text.includes(query) &&
        (filters.job === "all" || c.job === filters.job) &&
        (filters.status === "all" || c.status === filters.status)
      );
    })
    .sort(SORTERS[filters.sort]);

  const stats = [
    { status: "all", label: "Total candidates", value: candidates.length, note: "Across 3 drives" },
    { status: "new", label: "Pending review", value: count("new"), note: "Need your decision" },
    { status: "shortlisted", label: "Shortlisted", value: count("shortlisted"), note: "Ready for interview" },
    { status: "interview", label: "In interview", value: count("interview"), note: "Scheduled this week" },
  ];

  function renderButtons(c) {
    if (c.status === "new") {
      return (
        <>
          <button type="button" className="icon-btn primary" onClick={() => changeStatus(c, "shortlisted")}>
            Shortlist
          </button>
          <button type="button" className="icon-btn danger" onClick={() => changeStatus(c, "rejected")}>
            Reject
          </button>
        </>
      );
    }
    if (c.status === "shortlisted") {
      return (
        <button type="button" className="icon-btn primary" onClick={() => changeStatus(c, "interview")}>
          Schedule interview
        </button>
      );
    }
    if (c.status === "interview") {
      return (
        <button type="button" className="icon-btn" onClick={() => showToast(`Interview details sent to ${c.name}.`)}>
          Send details
        </button>
      );
    }
    return (
      <button type="button" className="icon-btn" onClick={() => changeStatus(c, "new")}>
        Undo
      </button>
    );
  }

  return (
    <div id="cand">
      <div className="app">
        <aside className="sb">
          <div className="sb-logo">
            Place<span>Q</span>
          </div>
          <nav className="sb-nav">
            <Link to="/recruiter">Dashboard</Link>
            <Link to="/recruiter/post-job">
              My Jobs <span className="sb-badge">2</span>
            </Link>
            <Link className="active" to="/recruiter/candidates">
              Candidates <span className="sb-badge">{candidates.length}</span>
            </Link>
            <a href="#">Interviews</a>
            <a href="#">Company Profile</a>
            <a href="#">Reports</a>
          </nav>
          <div className="sb-profile">
            <div className="sb-avatar">PK</div>
            <b>Priya Kapoor</b>
            <span>HR Manager · TCS</span>
            <div className="sb-logout">
              <Link to="/login">Logout →</Link>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>Candidates</h1>
              <p>
                All applicants across your TCS drives. <b>{count("new")} candidates</b> are waiting for your review.
              </p>
            </div>
            <button
              type="button"
              className="btn light"
              onClick={() => showToast("Candidate list exported. Check your downloads.")}
            >
              Export list
            </button>
          </div>

          <section className="cand-stats reveal">
            {stats.map((stat) => (
              <div
                key={stat.status}
                className={filters.status === stat.status ? "cand-stat is-selected" : "cand-stat"}
                onClick={() => filterStatus(stat.status)}
              >
                <span>{stat.label}</span>
                <b>{stat.value}</b>
                <small>{stat.note}</small>
              </div>
            ))}
          </section>

          <section className="panel reveal">
            <div className="panel-head">
              <h2>All candidates</h2>
              <span>
                Showing {visible.length} of {candidates.length}
              </span>
            </div>

            <div className="toolbar">
              <input
                name="search"
                placeholder="Search candidate or skill"
                value={filters.search}
                onChange={handleFilter}
              />
              <select name="job" value={filters.job} onChange={handleFilter}>
                <option value="all">All jobs</option>
                {JOBS.map((job) => (
                  <option key={job}>{job}</option>
                ))}
              </select>
              <select name="status" value={filters.status} onChange={handleFilter}>
                <option value="all">All status</option>
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <select name="sort" value={filters.sort} onChange={handleFilter}>
                <option value="match">Sort: Best match</option>
                <option value="cgpa">Sort: Highest CGPA</option>
                <option value="name">Sort: Name A-Z</option>
              </select>
            </div>

            <div>
              {visible.length === 0 ? (
                <div className="empty">
                  <b>No candidates found</b>
                  Try changing search or filters.
                </div>
              ) : (
                visible.map((c) => (
                  <article className="candidate" key={c.id}>
                    <div className="c-avatar">{c.initials}</div>
                    <div className="c-info">
                      <b>
                        <Link to="/recruiter/candidate">{c.name}</Link>
                      </b>
                      <p>
                        {c.job} · {c.branch} · {c.cgpa} CGPA · {c.applied}
                      </p>
                      <div className="tags">
                        {c.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div className="match">
                      <b>{c.match}%</b>
                      <span>match</span>
                    </div>
                    <span className={`status ${c.status}`}>{STATUS_LABELS[c.status]}</span>
                    <div className="actions">{renderButtons(c)}</div>
                  </article>
                ))
              )}
            </div>
          </section>
        </main>
      </div>

      <div className={toast.show ? "toast show" : "toast"}>{toast.text}</div>
    </div>
  );
}