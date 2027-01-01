import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/post-job.css";

const CITIES = ["Bangalore", "Hyderabad", "Pune", "Remote", "Jaipur"];
const JOB_TYPES = ["Full-time", "Internship", "Internship + PPO"];
const CGPA_OPTIONS = ["6.5", "7.0", "7.5", "8.0", "8.5"];
const BACKLOG_OPTIONS = ["No backlogs", "1 backlog allowed", "Any"];
const BRANCHES = ["CSE", "IT", "ECE", "EEE", "ME", "CE"];
const BATCHES = ["2027", "2026"];

const INITIAL_FORM = {
  title: "Frontend Developer",
  city: "Bangalore",
  pkg: "₹7 LPA",
  type: "Full-time",
  openings: "15",
  deadline: "",
  driveDate: "",
  skills: "React, JavaScript, SQL",
  desc: "Build customer-facing web applications with the TCS digital team.",
  process: "Online Test → Technical Interview → HR Round",
  cgpa: "7.5",
  backlog: "No backlogs",
  branches: ["CSE", "IT"],
  batches: ["2027"],
};

function formatDeadline(value) {
  if (!value) return "Not set";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });
}

export default function PostJob() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Post a Job | PlaceQ";
    return () => {
      document.title = previousTitle;
      clearTimeout(toastTimer.current);
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleCheck(e) {
    const { name, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: checked
        ? [...prev[name], value]
        : prev[name].filter((item) => item !== value),
    }));
  }

  function showToast(text) {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3200);
  }

  function saveDraft() {
    showToast("Draft saved. You can continue anytime.");
  }

  function publish() {
    if (!form.title.trim()) {
      showToast("Add a job title first.");
      return;
    }
    if (!form.deadline) {
      showToast("Select a deadline before publishing.");
      return;
    }
    showToast(`${form.title} published. Eligible students can now apply.`);
  }

  const skillList = form.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const eligibilityList = [
    ...BRANCHES.filter((branch) => form.branches.includes(branch)),
    ...BATCHES.filter((batch) => form.batches.includes(batch)),
  ].join(", ");

  return (
    <div id="pj">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">
            Place<span>Q</span>
          </div>
          <nav className="nav">
            <Link to="/recruiter">Dashboard</Link>
            <Link className="active" to="/recruiter/post-job">
              My Jobs <span className="badge">2</span>
            </Link>
            <Link to="/recruiter/candidates">
              Candidates <span className="badge">6</span>
            </Link>
            <a href="#">Interviews</a>
            <a href="#">Company Profile</a>
            <a href="#">Reports</a>
          </nav>
          <div className="side-profile">
            <div className="avatar">PK</div>
            <b>Priya Kapoor</b>
            <span>HR Manager · TCS</span>
            <div className="logout">
              <Link to="/login">Logout →</Link>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>Post a new job</h1>
              <p>Students who meet your eligibility criteria will see this job on their board.</p>
            </div>
            <div className="top-actions">
              <button type="button" className="btn light" onClick={saveDraft}>
                Save draft
              </button>
              <button type="button" className="btn" onClick={publish}>
                Publish job
              </button>
            </div>
          </div>

          <div className="grid">
            <div>
              <section className="panel reveal">
                <div className="panel-head">
                  <h2>Job details</h2>
                  <span>TCS</span>
                </div>
                <div className="form">
                  <div className="field full">
                    <label>Job title</label>
                    <input name="title" value={form.title} onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Location</label>
                    <select name="city" value={form.city} onChange={handleChange}>
                      {CITIES.map((city) => (
                        <option key={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Package</label>
                    <input name="pkg" value={form.pkg} onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Job type</label>
                    <select name="type" value={form.type} onChange={handleChange}>
                      {JOB_TYPES.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Openings</label>
                    <input name="openings" type="number" value={form.openings} onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Deadline</label>
                    <input name="deadline" type="date" value={form.deadline} onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Drive date</label>
                    <input name="driveDate" type="date" value={form.driveDate} onChange={handleChange} />
                  </div>
                  <div className="field full">
                    <label>Required skills, comma separated</label>
                    <input name="skills" value={form.skills} onChange={handleChange} />
                  </div>
                  <div className="field full">
                    <label>Job description</label>
                    <textarea
                      name="desc"
                      placeholder="What will the student work on?"
                      value={form.desc}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field full">
                    <label>Selection process</label>
                    <textarea
                      name="process"
                      placeholder="Online test, technical interview..."
                      value={form.process}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </section>

              <section className="panel reveal">
                <div className="panel-head">
                  <h2>Eligibility</h2>
                  <span>Who can apply</span>
                </div>
                <div className="form">
                  <div className="field">
                    <label>Minimum CGPA</label>
                    <select name="cgpa" value={form.cgpa} onChange={handleChange}>
                      {CGPA_OPTIONS.map((cgpa) => (
                        <option key={cgpa}>{cgpa}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Backlogs</label>
                    <select name="backlog" value={form.backlog} onChange={handleChange}>
                      {BACKLOG_OPTIONS.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field full">
                    <label>Eligible branches</label>
                    <div className="checks">
                      {BRANCHES.map((branch) => (
                        <label key={branch}>
                          <input
                            type="checkbox"
                            name="branches"
                            value={branch}
                            checked={form.branches.includes(branch)}
                            onChange={handleCheck}
                          />
                          {branch}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="field full">
                    <label>Eligible batch</label>
                    <div className="checks">
                      {BATCHES.map((batch) => (
                        <label key={batch}>
                          <input
                            type="checkbox"
                            name="batches"
                            value={batch}
                            checked={form.batches.includes(batch)}
                            onChange={handleCheck}
                          />
                          {batch}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <div className="actions reveal">
                <button type="button" className="btn light" onClick={saveDraft}>
                  Save draft
                </button>
                <button type="button" className="btn" onClick={publish}>
                  Publish job
                </button>
              </div>
            </div>

            <aside className="panel preview reveal">
              <div className="panel-head">
                <h2>Live preview</h2>
              </div>
              <p className="hint">This is how students will see it on their Job Board.</p>
              <div className="job-top">
                <div>
                  <div className="job-title">{form.title || "Job title"}</div>
                  <div className="job-meta">
                    TCS · {form.pkg} · {form.city}
                    <br />
                    {form.type} · {form.openings} openings · Deadline {formatDeadline(form.deadline)}
                  </div>
                </div>
                <span className="pill">Active</span>
              </div>
              <div className="tags">
                {skillList.map((skill, index) => (
                  <span key={`${skill}-${index}`}>{skill}</span>
                ))}
              </div>
              <div className="eligibility">
                <b>Eligibility:</b> {eligibilityList}
                <br />
                CGPA {form.cgpa}+ · {form.backlog}
              </div>
              <button type="button" className="btn">
                Apply Now
              </button>
            </aside>
          </div>
        </main>
      </div>

      <div className={toast.show ? "toast show" : "toast"}>{toast.text}</div>
    </div>
  );
}