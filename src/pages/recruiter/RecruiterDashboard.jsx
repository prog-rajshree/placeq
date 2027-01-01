import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/recruiter-dashboard.css";

const INITIAL_JOBS = [
  { id: 1, title: "Frontend Developer", city: "Bangalore", pkg: "₹7 LPA", deadline: "29 Dec", applicants: 142, shortlisted: 28, openings: 15, active: true },
  { id: 2, title: "Systems Engineer", city: "Hyderabad", pkg: "₹6.5 LPA", deadline: "04 Jan", applicants: 218, shortlisted: 41, openings: 30, active: true },
  { id: 3, title: "Data Analyst", city: "Pune", pkg: "₹6 LPA", deadline: "Closed", applicants: 96, shortlisted: 18, openings: 8, active: false },
];

const INITIAL_CANDIDATES = [
  { id: 1, name: "Ananya Sharma", initials: "AS", job: "Frontend Developer", branch: "CSE", cgpa: 8.7, match: 92, status: "interview", skills: ["React", "JavaScript", "SQL"] },
  { id: 2, name: "Kabir Singh", initials: "KS", job: "Frontend Developer", branch: "IT", cgpa: 8.9, match: 90, status: "shortlisted", skills: ["React", "TypeScript", "Git"] },
  { id: 3, name: "Sneha Patel", initials: "SP", job: "Systems Engineer", branch: "CSE", cgpa: 9.1, match: 89, status: "interview", skills: ["Java", "SQL", "DSA"] },
  { id: 4, name: "Arjun Mehta", initials: "AM", job: "Frontend Developer", branch: "CSE", cgpa: 8.2, match: 85, status: "new", skills: ["JavaScript", "HTML/CSS", "React"] },
  { id: 5, name: "Isha Gupta", initials: "IG", job: "Data Analyst", branch: "ECE", cgpa: 8.6, match: 83, status: "new", skills: ["SQL", "Python", "Excel"] },
  { id: 6, name: "Rohan Verma", initials: "RV", job: "Systems Engineer", branch: "IT", cgpa: 7.8, match: 74, status: "new", skills: ["Java", "SQL"] },
];

const STATUS_TEXT = { new: "New", shortlisted: "Shortlisted", interview: "Interview", rejected: "Rejected" };

const EMPTY_JOB = { title: "", city: "Bangalore", pkg: "", cgpa: "7.5", deadline: "", skills: "", desc: "" };

export default function RecruiterDashboard() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [jobOptions, setJobOptions] = useState(["Frontend Developer", "Systems Engineer", "Data Analyst"]);
  const [query, setQuery] = useState("");
  const [jobFilter, setJobFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [newJob, setNewJob] = useState(EMPTY_JOB);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);
  const candidatesRef = useRef(null);
  const scheduleRef = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Recruiter Dashboard | PlaceQ";
    return () => {
      document.title = previousTitle;
      clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3200);
  };

  const activeJobs = jobs.filter((j) => j.active).length;
  const totalApplicants = jobs.reduce((sum, j) => sum + j.applicants, 0);
  const shortlisted = candidates.filter((c) => c.status === "shortlisted" || c.status === "interview").length;
  const pending = candidates.filter((c) => c.status === "new").length;

  const list = candidates
    .filter((c) => {
      const text = `${c.name} ${c.skills.join(" ")} ${c.job}`.toLowerCase();
      return (
        text.includes(query.toLowerCase()) &&
        (jobFilter === "all" || c.job === jobFilter) &&
        (statusFilter === "all" || c.status === statusFilter)
      );
    })
    .sort((a, b) => b.match - a.match);

  const funnel = [
    ["Applications received", totalApplicants, 100],
    ["Shortlisted", 87, 19],
    ["Interviews scheduled", 34, 7],
    ["Offers released", 12, 3],
  ];

  const changeStatus = (candidate, status) => {
    setCandidates((items) => items.map((c) => (c.id === candidate.id ? { ...c, status } : c)));

    if (status === "shortlisted") showToast(`${candidate.name} shortlisted. Student has been notified.`);
    if (status === "rejected") showToast(`${candidate.name} rejected. Feedback option sent.`);
    if (status === "interview") showToast(`Interview scheduling opened for ${candidate.name}.`);
    if (status === "new") showToast(`${candidate.name} moved back to new candidates.`);
  };

  const filterByJob = (title) => {
    if (!jobOptions.includes(title)) return;
    setJobFilter(title);
    candidatesRef.current.scrollIntoView({ behavior: "smooth" });
    showToast(`Showing candidates for ${title}.`);
  };

  const handleField = (e) => {
    const { name, value } = e.target;
    setNewJob((job) => ({ ...job, [name]: value }));
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const title = newJob.title.trim();
    const deadline = new Date(newJob.deadline).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });

    setJobs((items) => [
      { id: Date.now(), title, city: newJob.city, pkg: newJob.pkg.trim(), deadline, applicants: 0, shortlisted: 0, openings: 10, active: true },
      ...items,
    ]);
    setJobOptions((options) => [...options, title]);
    setModalOpen(false);
    setNewJob(EMPTY_JOB);
    showToast(`${title} published. Eligible students can now apply.`);
  };

  return (
    <div id="rd">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link className="active" to="/recruiter">Dashboard</Link>
            <a href="#">My Jobs <span className="badge">{activeJobs}</span></a>
            <Link to="/recruiter/applicants">Candidates <span className="badge">{candidates.length}</span></Link>
            <a
              href="#schedulePanel"
              onClick={(e) => {
                e.preventDefault();
                scheduleRef.current.scrollIntoView();
              }}
            >
              Interviews
            </a>
            <a href="#">Company Profile</a>
            <a href="#">Reports</a>
          </nav>
          <div className="side-profile">
            <div className="avatar">PK</div>
            <b>Priya Kapoor</b>
            <span>HR Manager · TCS</span>
            <div className="logout"><Link to="/login">Logout →</Link></div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>Good evening, Priya</h1>
              <p>TCS hiring overview. <b>{pending} candidates</b> are waiting for your review.</p>
            </div>
            <button className="btn" onClick={() => navigate("/recruiter/post-job")}>+ Post new job</button>
          </div>

          <section className="stats reveal">
            <div className="stat dark"><span>Active jobs</span><b>{activeJobs}</b><small>{jobs.length} total posted</small></div>
            <div className="stat"><span>Total applicants</span><b>{totalApplicants}</b><small>Across all drives</small></div>
            <div className="stat"><span>Shortlisted</span><b>{shortlisted}</b><small>From current pipeline</small></div>
            <div className="stat"><span>Pending review</span><b>{pending}</b><small>Need your decision</small></div>
          </section>

          <div className="grid">
            <div>
              <section className="panel reveal" ref={candidatesRef}>
                <div className="panel-head">
                  <h2>Candidate pipeline</h2>
                  <Link to="/recruiter/applicants">View all →</Link>
                </div>

                <div className="toolbar">
                  <input placeholder="Search candidate or skill" value={query} onChange={(e) => setQuery(e.target.value)} />
                  <select value={jobFilter} onChange={(e) => setJobFilter(e.target.value)}>
                    <option value="all">All jobs</option>
                    {jobOptions.map((title, i) => (
                      <option key={`${title}-${i}`} value={title}>{title}</option>
                    ))}
                  </select>
                  <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="all">All status</option>
                    <option value="new">New</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="interview">Interview</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                <div>
                  {list.length === 0 ? (
                    <div className="empty"><b>No candidates found</b>Try changing search or filters.</div>
                  ) : (
                    list.map((c) => (
                      <article className="candidate" key={c.id}>
                        <Link className="c-avatar" to="/recruiter/candidate">{c.initials}</Link>
                        <div className="c-info">
                          <b><Link to="/recruiter/candidate">{c.name}</Link></b>
                          <p>{c.job} · {c.branch} · {c.cgpa} CGPA</p>
                          <div className="tags">
                            {c.skills.map((s) => <span key={s}>{s}</span>)}
                          </div>
                        </div>
                        <div className="match"><b>{c.match}%</b><span>match</span></div>
                        <span className={`status ${c.status}`}>{STATUS_TEXT[c.status]}</span>
                        <div className="actions">
                          {c.status === "new" && (
                            <>
                              <button className="icon-btn primary" onClick={() => changeStatus(c, "shortlisted")}>Shortlist</button>
                              <button className="icon-btn danger" onClick={() => changeStatus(c, "rejected")}>Reject</button>
                            </>
                          )}
                          {c.status === "shortlisted" && (
                            <button className="icon-btn primary" onClick={() => changeStatus(c, "interview")}>Schedule interview</button>
                          )}
                          {c.status === "interview" && (
                            <button className="icon-btn" onClick={() => showToast(`Interview details sent to ${c.name}.`)}>Send details</button>
                          )}
                          {c.status === "rejected" && (
                            <button className="icon-btn" onClick={() => changeStatus(c, "new")}>Undo</button>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            </div>

            <div>
              <section className="panel reveal">
                <div className="panel-head">
                  <h2>My posted jobs</h2>
                  <a href="#" onClick={(e) => { e.preventDefault(); setModalOpen(true); }}>+ New</a>
                </div>
                <div>
                  {jobs.map((job) => (
                    <article className="job-row" key={job.id} onClick={() => filterByJob(job.title)}>
                      <div className="job-top">
                        <div>
                          <div className="job-title">{job.title}</div>
                          <div className="job-meta">{job.pkg} · {job.city} · Deadline {job.deadline}</div>
                        </div>
                        <span className={`pill ${job.active ? "" : "closed"}`}>{job.active ? "Active" : "Closed"}</span>
                      </div>
                      <div className="bar">
                        <i style={{ width: `${Math.min(Math.round((job.shortlisted / job.openings) * 100), 100)}%` }} />
                      </div>
                      <div className="job-foot">
                        <span>{job.applicants} applicants</span>
                        <span>{job.shortlisted} shortlisted · {job.openings} openings</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="panel reveal">
                <div className="panel-head"><h2>Hiring funnel</h2></div>
                <div>
                  {funnel.map(([label, count, percent]) => (
                    <div className="funnel-row" key={label}>
                      <div><b>{label}</b><span>{count} candidates</span></div>
                      <div className="bar"><i style={{ width: `${percent}%` }} /></div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="panel reveal" ref={scheduleRef}>
                <div className="panel-head"><h2>Upcoming interviews</h2></div>
                <div className="schedule"><div className="time">30 DEC<br />11:00</div><div><b>Ananya Sharma</b><span>Frontend Developer · Panel 2</span></div></div>
                <div className="schedule"><div className="time">30 DEC<br />12:30</div><div><b>Kabir Singh</b><span>Frontend Developer · Panel 1</span></div></div>
                <div className="schedule"><div className="time">02 JAN<br />10:00</div><div><b>Sneha Patel</b><span>Systems Engineer · Panel 3</span></div></div>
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
          <h3>Post a new job</h3>
          <p className="hint">Students who meet your eligibility criteria will see this job on their board.</p>
          <form onSubmit={handlePublish}>
            <div className="form">
              <div className="field full"><label>Job title</label><input name="title" value={newJob.title} onChange={handleField} placeholder="For example, Backend Developer" required /></div>
              <div className="field"><label>Location</label>
                <select name="city" value={newJob.city} onChange={handleField}>
                  <option>Bangalore</option><option>Hyderabad</option><option>Pune</option><option>Remote</option><option>Jaipur</option>
                </select>
              </div>
              <div className="field"><label>Package</label><input name="pkg" value={newJob.pkg} onChange={handleField} placeholder="₹7 LPA" required /></div>
              <div className="field"><label>Minimum CGPA</label>
                <select name="cgpa" value={newJob.cgpa} onChange={handleField}>
                  <option>6.5</option><option>7.0</option><option>7.5</option><option>8.0</option><option>8.5</option>
                </select>
              </div>
              <div className="field"><label>Deadline</label><input name="deadline" type="date" value={newJob.deadline} onChange={handleField} required /></div>
              <div className="field full"><label>Required skills, comma separated</label><input name="skills" value={newJob.skills} onChange={handleField} placeholder="React, JavaScript, SQL" required /></div>
              <div className="field full"><label>Job description</label><textarea name="desc" value={newJob.desc} onChange={handleField} placeholder="What will the student work on?" required /></div>
            </div>
            <div className="modal-actions">
              <button type="button" className="cancel" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="confirm">Publish job</button>
            </div>
          </form>
        </div>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}