import { useEffect, useState } from "react";
// import "./StudentDashboard.css";
import "../../styles/dashboard.css"
import { Link } from "react-router-dom";

const jobs = [
  { company: "TCS", initials: "TC", role: "Frontend Developer", meta: "₹7 LPA · Bangalore · Apply by 29 Dec", tags: ["React", "JavaScript", "HTML/CSS"], match: 92, closing: true },
  { company: "Infosys", initials: "IN", role: "Systems Engineer", meta: "₹6.5 LPA · Hyderabad · Apply by 04 Jan", tags: ["Java", "SQL", "DSA"], match: 88, closing: false },
  { company: "Amazon", initials: "AM", role: "SDE Intern", meta: "₹45k/month · Remote · Apply by 28 Dec", tags: ["DSA", "JavaScript", "React"], match: 84, closing: true },
  { company: "Accenture", initials: "AC", role: "Associate Developer", meta: "₹6 LPA · Pune · Apply by 08 Jan", tags: ["React", "SQL", "Communication"], match: 91, closing: false },
];

const filters = [
  { key: "all", label: "All" },
  { key: "high", label: "90%+ match" },
  { key: "closing", label: "Closing soon" },
];

const skills = [
  { name: "React", value: 90 },
  { name: "JavaScript", value: 82 },
  { name: "SQL", value: 68 },
  { name: "TypeScript", value: 45 },
];

export default function StudentDashboard() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [applied, setApplied] = useState(() => new Set([1]));
  const [barsFilled, setBarsFilled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setBarsFilled(true), 250);
    return () => clearTimeout(timer);
  }, []);

  const applyJob = (index) => {
    setApplied((previous) => new Set(previous).add(index));
  };

  const q = query.toLowerCase();
  const visibleJobs = jobs
    .map((job, index) => ({ ...job, index }))
    .filter(
      (job) =>
        (filter === "all" ||
          (filter === "high" && job.match >= 90) ||
          (filter === "closing" && job.closing)) &&
        (job.company + " " + job.role).toLowerCase().includes(q)
    );

  return (
    <div className="app" id="sd">
      <aside className="sidebar">
        <div className="logo">Place<span>Q</span></div>
        <nav className="nav">
          <a className="active" href="#">Dashboard</a>
          {/* <a href="#jobs">Jobs <span className="badge">12 new</span></a> */}
          <Link to="/student/jobs">Jobs <span className="badge">8</span></Link>
          <Link to="/student/applications">My Applications <span className="badge">4</span></Link>
          <Link to="/student/profile">My Profile</Link>
          <Link to="/student/profile#resume">Resume</Link>
          <Link to="/student/profile#skills">Skill Gap</Link>
          <a href="#">Notices</a>
        </nav>
        <div className="profile">
          <div className="avatar">AS</div>
          <b>Ananya Sharma</b>
          <span>CSE · 4th Year · 8.7 CGPA</span>
          <div className="logout"><Link to="/login">Logout →</Link></div>
        </div>
      </aside>

      <main className="main">
        <div className="top reveal">
          <div>
            <h1>Good evening, Ananya</h1>
            <p>You are eligible for 12 drives. 3 deadlines close this week.</p>
          </div>
          <div className="search">
            <input
              id="search"
              placeholder="Search jobs or companies"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="bell" title="Notifications">!</button>
          </div>
        </div>

        <section className="stats reveal">
          <div className="stat dark"><span>Profile strength</span><b>86%</b><small>Add projects to reach 95%</small></div>
          <div className="stat"><span>Eligible jobs</span><b>12</b><small>3 closing this week</small></div>
          <div className="stat"><span>Applications</span><b>4</b><small>1 shortlisted</small></div>
          <div className="stat"><span>Best match</span><b>92%</b><small>Frontend Developer, TCS</small></div>
        </section>

        <div className="grid">
          <div>
            <section className="panel reveal" id="jobs">
              
              <div className="filters">
                {filters.map((item) => (
                  <button
                    key={item.key}
                    className={filter === item.key ? "active" : ""}
                    onClick={() => setFilter(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div id="jobList">
                {visibleJobs.map((job) => (
                  <article className="job" key={job.company}>
                    <div className="company">{job.initials}</div>
                    <div className="job-info">
                      <b>{job.role}</b>
                      <p>{job.company} · {job.meta}</p>
                      <div className="tags">
                        {job.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                    </div>
                    <div className="match">
                      <b>{job.match}%</b>
                      <span>match score</span>
                      <button
                        className={`apply ${applied.has(job.index) ? "applied" : ""}`}
                        onClick={() => applyJob(job.index)}
                      >
                        {applied.has(job.index) ? "Applied ✓" : "Apply"}
                      </button>
                    </div>
                  </article>
                ))}
                {visibleJobs.length === 0 && (
                  <p className="empty">No jobs found. Try another search.</p>
                )}
              </div>
            </section>

            <section className="panel reveal" id="applications">
              <div className="panel-head"><h2>Application tracker</h2><a href="#">View all →</a></div>
              <div className="timeline">
                <div className="step done"><div className="dot"></div><div><b>Applied: Infosys, Systems Engineer</b><span>12 Dec · Application submitted</span></div></div>
                <div className="step done"><div className="dot"></div><div><b>Aptitude test cleared</b><span>18 Dec · Score 84%</span></div></div>
                <div className="step now"><div className="dot"></div><div><b>Technical interview</b><span>30 Dec, 11:00 AM · Panel 2</span></div></div>
                <div className="step"><div className="dot"></div><div><b>HR round and offer</b><span>To be scheduled</span></div></div>
              </div>
            </section>
          </div>

          <div>
            <section className="panel reveal">
              <div className="panel-head"><h2>Your skill match</h2><a href="#">Improve →</a></div>
              {skills.map((skill) => (
                <div className="progress-row" key={skill.name}>
                  <div><b>{skill.name}</b><span>{skill.value}%</span></div>
                  <div className="bar">
                    <i style={{ width: barsFilled ? `${skill.value}%` : 0 }}></i>
                  </div>
                </div>
              ))}
              <div className="tip"><b>Skill gap tip:</b> Learn TypeScript basics this week. It unlocks 4 more jobs and can raise your TCS match from 92% to 97%.</div>
            </section>

            <section className="panel reveal">
              <Link to="/student/jobs">Calendar →</Link>
              <div className="drive"><div><b>TCS Ninja</b><span>Aptitude + Coding</span></div><div className="date">30<br />DEC</div></div>
              <div className="drive"><div><b>Infosys</b><span>Technical interview</span></div><div className="date">02<br />JAN</div></div>
              <div className="drive"><div><b>Wipro</b><span>Pre-placement talk</span></div><div className="date">05<br />JAN</div></div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}