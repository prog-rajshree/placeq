import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../../styles/candidate-profile.css";

const SKILLS = [
  { name: "React", level: 90, required: true },
  { name: "JavaScript", level: 82, required: true },
  { name: "HTML/CSS", level: 88, required: true },
  { name: "TypeScript", level: 45, required: true },
  { name: "SQL", level: 68, required: false },
  { name: "Git", level: 75, required: false },
];

const DETAILS = [
  ["Email", "ananya@college.edu"],
  ["Phone", "+91 98XXX XXXXX"],
  ["Branch", "CSE, verified"],
  ["CGPA", "8.7, verified"],
  ["Backlogs", "None"],
  ["GitHub", "github.com/ananya"],
  ["LinkedIn", "linkedin.com/in/ananya"],
  ["Resume", "Ananya_Resume.pdf"],
];

const TIMELINE = [
  ["done", "Applied", "20 Dec · Resume version 3"],
  ["done", "Shortlisted by system", "92% skill match"],
  ["now", "Recruiter review", "Waiting for your decision"],
  ["", "Coding test", "29 Dec, if shortlisted"],
  ["", "Interview", "To be scheduled"],
];

const ELIGIBILITY = [
  ["Minimum CGPA 7.5", "Passed · 8.7"],
  ["Branch CSE / IT", "Passed · CSE"],
  ["No active backlog", "Passed"],
  ["2026 batch", "Passed"],
];

export default function CandidateProfile() {
  const [status, setStatus] = useState("pending");
  const [barsFilled, setBarsFilled] = useState(false);
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Candidate Profile | PlaceQ Recruiter";
    const barTimer = setTimeout(() => setBarsFilled(true), 250);
    return () => {
      document.title = previousTitle;
      clearTimeout(barTimer);
      clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3200);
  };

  const shortlist = () => {
    setStatus("shortlisted");
    showToast("Ananya Sharma shortlisted. Student has been notified.");
  };

  const reject = () => {
    setStatus("rejected");
    showToast("Candidate rejected. Feedback option sent to student.");
  };

  const saveNote = () => {
    const text = note.trim();
    if (!text) {
      showToast("Write a note first.");
      return;
    }
    setSavedNote(text);
    showToast("Recruiter note saved.");
  };

  return (
    <div id="cp">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link to="/recruiter">Dashboard</Link>
            <a href="#">My Jobs <span className="badge">2</span></a>
            <Link className="active" to="/recruiter/applicants">
              Candidates <span className="badge">6</span>
            </Link>
            <Link to="/recruiter#schedulePanel">Interviews</Link>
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
          <Link className="back" to="/recruiter/applicants">← Back to candidates</Link>

          <section className="hero">
            <div className="big-avatar">AS</div>
            <div className="hero-info">
              <h1>Ananya Sharma</h1>
              <p>
                Applied for Frontend Developer · TCS<br />
                Computer Science, Final Year · Jaipur
              </p>
              <div className="pills">
                <span>8.7 CGPA</span>
                <span>2026 Batch</span>
                <span>No backlogs</span>
                <span>Profile 86% complete</span>
              </div>
            </div>
            <div className="match-box"><b>92%</b><span>Match for this job</span></div>
          </section>

          <div className="action-bar">
            <button className="btn" onClick={shortlist} disabled={status !== "pending"}>
              {status === "shortlisted" ? "Shortlisted ✓" : "Shortlist candidate"}
            </button>
            <button className="btn ghost" onClick={() => showToast("Interview scheduling opened for Ananya Sharma.")}>
              Schedule interview
            </button>
            <button className="btn ghost" onClick={() => showToast("Resume download will start in full version.")}>
              Download resume
            </button>
            <button className="btn danger" onClick={reject} disabled={status !== "pending"}>
              {status === "rejected" ? "Rejected" : "Reject"}
            </button>
          </div>

          <div className="grid">
            <div>
              <section className="panel">
                <h2>About candidate</h2>
                <p className="body">
                  Final year CSE student interested in frontend development. Builds clean, responsive interfaces with React and enjoys turning designs into real products. Currently building PlaceQ, a campus placement portal for students, recruiters and TPOs.
                </p>
              </section>

              <section className="panel">
                <h2>Skill match for Frontend Developer</h2>
                <p className="hint">Green skills are required by your job. Missing skill is shown honestly, not hidden.</p>
                <div>
                  {SKILLS.map((s) => (
                    <div className="skill-row" key={s.name}>
                      <div className="skill-top">
                        <b>{s.name} {!s.required && <span>(extra)</span>}</b>
                        <span>{s.level}%</span>
                      </div>
                      <div className="bar">
                        <i style={{ width: barsFilled ? `${s.level}%` : 0 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="note">
                  <b>Recruiter insight:</b> Strong React and JavaScript. TypeScript is the only major gap, candidate can be tested on learning ability in interview.
                </div>
              </section>

              <section className="panel">
                <h2>Projects</h2>
                <p className="hint">Projects are usually better proof than certificates.</p>
                <div className="project">
                  <b>PlaceQ, Campus Placement Portal</b>
                  <p>Role based placement platform with job matching, application tracking, recruiter pipeline and TPO approvals.</p>
                  <div className="tags"><span>React</span><span>Node.js</span><span>MongoDB</span></div>
                </div>
                <div className="project">
                  <b>Study Planner App</b>
                  <p>Task and timetable planner with reminders, built for students during exam season.</p>
                  <div className="tags"><span>JavaScript</span><span>HTML/CSS</span></div>
                </div>
              </section>

              <section className="panel">
                <h2>Recruiter notes</h2>
                <p className="hint">Private notes, only your hiring team can see this.</p>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="For example, Strong project explanation. Ask TypeScript basics in interview."
                />
                <button className="btn save-btn" onClick={saveNote}>Save note</button>
                <div>
                  {savedNote && (
                    <div className="note"><b>Saved note:</b> {savedNote}</div>
                  )}
                </div>
              </section>
            </div>

            <div>
              <section className="panel">
                <h2>Candidate details</h2>
                <p className="hint">Verified by TPO where marked.</p>
                {DETAILS.map(([label, value]) => (
                  <div className="detail" key={label}><span>{label}</span><b>{value}</b></div>
                ))}
              </section>

              <section className="panel">
                <h2>Application progress</h2>
                <p className="hint">Current status for TCS Frontend Developer.</p>
                <div className="timeline">
                  {TIMELINE.map(([cls, title, info]) => (
                    <div className={`step ${cls}`} key={title}>
                      <div className="dot"></div>
                      <div><b>{title}</b><span>{info}</span></div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="panel">
                <h2>Eligibility check</h2>
                <p className="hint">Against your job criteria.</p>
                {ELIGIBILITY.map(([label, value]) => (
                  <div className="detail" key={label}>
                    <span>{label}</span><b className="passed">{value}</b>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </main>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}