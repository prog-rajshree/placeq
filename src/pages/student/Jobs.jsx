import { useEffect, useRef, useState } from "react";

import "../../styles/jobs.css";
import { Link } from "react-router-dom";

const mySkills = ["React", "JavaScript", "HTML/CSS", "SQL", "Java", "Git"];

const jobs = [
  { id: 1, company: "TCS", initials: "TC", role: "Frontend Developer", city: "Bangalore", jobType: "Full-time", pkg: 7, pkgText: "₹7 LPA", deadline: "29 Dec", days: 1, match: 92, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["React", "JavaScript", "HTML/CSS", "TypeScript"], desc: "Build responsive customer-facing interfaces with the digital products team. You will work with designers and backend engineers on production features.", rounds: ["Aptitude and coding test", "Technical interview", "HR round"] },
  { id: 2, company: "Infosys", initials: "IN", role: "Systems Engineer", city: "Hyderabad", jobType: "Full-time", pkg: 6.5, pkgText: "₹6.5 LPA", deadline: "04 Jan", days: 7, match: 88, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["Java", "SQL", "DSA", "Git"], desc: "Work on enterprise applications, APIs and databases as part of a delivery team, with structured training in the first three months.", rounds: ["Online assessment", "Technical interview", "HR round"] },
  { id: 3, company: "Amazon", initials: "AM", role: "SDE Intern", city: "Remote", jobType: "Internship", pkg: 5.4, pkgText: "₹45k/month", deadline: "28 Dec", days: 0, match: 84, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["DSA", "JavaScript", "React", "SQL"], desc: "Six month internship with a product team. Strong DSA and problem solving matter more than framework knowledge.", rounds: ["Online assessment", "2 technical interviews", "Bar raiser round"] },
  { id: 4, company: "Accenture", initials: "AC", role: "Associate Developer", city: "Pune", jobType: "Full-time", pkg: 6, pkgText: "₹6 LPA", deadline: "08 Jan", days: 11, match: 91, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["React", "SQL", "JavaScript", "Communication"], desc: "Develop and maintain web applications for global clients, with exposure to cloud and agile delivery.", rounds: ["Cognitive assessment", "Technical interview", "HR round"] },
  { id: 5, company: "Microsoft", initials: "MS", role: "Software Engineer", city: "Hyderabad", jobType: "Full-time", pkg: 18, pkgText: "₹18 LPA", deadline: "10 Jan", days: 13, match: 76, eligible: false, reason: "Requires 9.0 CGPA, yours is 8.7", skills: ["DSA", "Java", "SQL", "System Design"], desc: "Build large scale cloud services. This drive has a higher CGPA cutoff set by the company.", rounds: ["Online assessment", "3 technical interviews", "AA round"] },
  { id: 6, company: "Wipro", initials: "WI", role: "Project Engineer", city: "Jaipur", jobType: "Full-time", pkg: 5.5, pkgText: "₹5.5 LPA", deadline: "06 Jan", days: 9, match: 89, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["Java", "SQL", "HTML/CSS", "Git"], desc: "Entry level engineering role across application development and support projects.", rounds: ["Aptitude test", "Technical interview", "HR round"] },
  { id: 7, company: "Zeta", initials: "ZE", role: "Frontend Intern", city: "Remote", jobType: "Internship", pkg: 3.6, pkgText: "₹30k/month", deadline: "30 Dec", days: 2, match: 94, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["React", "JavaScript", "HTML/CSS", "Git"], desc: "Work directly with the design engineering team on a fintech dashboard used by banks.", rounds: ["Portfolio review", "Machine coding round", "Team interview"] },
  { id: 8, company: "Deloitte", initials: "DE", role: "Analyst, Technology", city: "Bangalore", jobType: "Full-time", pkg: 7.6, pkgText: "₹7.6 LPA", deadline: "12 Jan", days: 15, match: 81, eligible: true, reason: "You meet CGPA and branch criteria", skills: ["SQL", "Java", "Communication", "Excel"], desc: "Technology consulting role involving client systems, data and process automation.", rounds: ["Aptitude test", "Case interview", "HR round"] },
];

const chips = [
  { key: "all", label: "All jobs" },
  { key: "eligible", label: "Eligible for me" },
  { key: "high", label: "90%+ match" },
  { key: "closing", label: "Closing soon" },
  { key: "saved", label: "Saved" },
  { key: "applied", label: "Applied" },
];

const sorters = {
  match: (a, b) => b.match - a.match,
  deadline: (a, b) => a.days - b.days,
  package: (a, b) => b.pkg - a.pkg,
};

function deadlineText(job) {
  if (job.days === 0) return "Closes today";
  if (job.days === 1) return "Closes tomorrow";
  return "Apply by " + job.deadline;
}

function ApplyButton({ job, applied, onApply, extraClass = "" }) {
  const handleClick = (event) => {
    event.stopPropagation();
    if (job.eligible && !applied) onApply(job);
  };

  let className = `apply ${extraClass}`;
  let label = "Apply now";

  if (!job.eligible) {
    label = "Not eligible";
  } else if (applied) {
    className = `apply applied ${extraClass}`;
    label = "Applied ✓";
  }

  return (
    <button className={className} disabled={!job.eligible} onClick={handleClick}>
      {label}
    </button>
  );
}

export default function JobBoard() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("match");
  const [activeChip, setActiveChip] = useState("all");
  const [appliedJobs, setAppliedJobs] = useState(() => new Set([2]));
  const [savedJobs, setSavedJobs] = useState(() => new Set([7]));
  const [selectedId, setSelectedId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((previous) => ({ ...previous, show: false }));
    }, 3200);
  };

  const toggleSave = (id) => {
    const next = new Set(savedJobs);
    if (next.has(id)) {
      next.delete(id);
      showToast("Job removed from saved list.");
    } else {
      next.add(id);
      showToast("Job saved to your list.");
    }
    setSavedJobs(next);
  };

  const applyJob = (job) => {
    setAppliedJobs((previous) => new Set(previous).add(job.id));
    showToast("Applied successfully for " + job.role + " at " + job.company + ".");
  };

  const openDrawer = (id) => {
    setSelectedId(id);
    setDrawerOpen(true);
  };

  const q = query.toLowerCase();
  const list = jobs
    .filter((job) => {
      const text = (job.company + " " + job.role + " " + job.skills.join(" ")).toLowerCase();

      const chipOk =
        activeChip === "all" ||
        (activeChip === "eligible" && job.eligible) ||
        (activeChip === "high" && job.match >= 90) ||
        (activeChip === "closing" && job.days <= 2) ||
        (activeChip === "saved" && savedJobs.has(job.id)) ||
        (activeChip === "applied" && appliedJobs.has(job.id));

      return (
        text.includes(q) &&
        (location === "all" || job.city === location) &&
        (type === "all" || job.jobType === type) &&
        chipOk
      );
    })
    .sort(sorters[sort]);

  const eligibleCount = jobs.filter((job) => job.eligible).length;
  const selectedJob = jobs.find((job) => job.id === selectedId);

  return (
    <div id="jb">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
  <Link to="/student">Dashboard</Link>
  <Link className="active" to="/student/jobs">Jobs <span className="badge">8</span></Link>
  <Link to="/student/applications">My Applications <span className="badge">{appliedJobs.size}</span></Link>
  <Link to="/student/profile">My Profile</Link>
  <Link to="/student/profile#resume">Resume</Link>
  <Link to="/student/profile#skills">Skill Gap</Link>
  <a href="#">Notices</a>
</nav>
          <div className="side-profile">
            <div className="avatar">AS</div>
            <b>Ananya Sharma</b>
            <span>CSE · 4th Year · 8.7 CGPA</span>
            <Link className="logout" to="/login">Logout →</Link>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <h1>Job Board</h1>
            <p><b>{eligibleCount} jobs</b> match your eligibility. Your profile: CSE, 8.7 CGPA, no backlogs.</p>
          </div>

          <section className="toolbar reveal">
            <input
              placeholder="Search role, company or skill"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <select value={location} onChange={(event) => setLocation(event.target.value)}>
              <option value="all">All locations</option>
              <option>Bangalore</option>
              <option>Hyderabad</option>
              <option>Pune</option>
              <option>Remote</option>
              <option>Jaipur</option>
            </select>
            <select value={type} onChange={(event) => setType(event.target.value)}>
              <option value="all">All types</option>
              <option>Full-time</option>
              <option>Internship</option>
            </select>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="match">Sort: Best match</option>
              <option value="deadline">Sort: Deadline soon</option>
              <option value="package">Sort: Highest package</option>
            </select>
          </section>

          <div className="chips reveal">
            {chips.map((chip) => (
              <button
                key={chip.key}
                className={activeChip === chip.key ? "active" : ""}
                onClick={() => setActiveChip(chip.key)}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="result-line">
            <span><b>{list.length}</b> jobs found</span>
            <span>Click a job to see full details</span>
          </div>

          <section className="jobs">
            {list.length === 0 && (
              <div className="empty">
                <b>No jobs found</b>Try removing a filter or searching a different skill.
              </div>
            )}

            {list.map((job) => (
              <article className="card" key={job.id} onClick={() => openDrawer(job.id)}>
                <div className="card-top">
                  <div className="company">{job.initials}</div>
                  <div>
                    <h3>{job.role}</h3>
                    <div className="company-name">{job.company}</div>
                  </div>
                  <button
                    className={`save ${savedJobs.has(job.id) ? "saved" : ""}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      toggleSave(job.id);
                    }}
                  >
                    {savedJobs.has(job.id) ? "★" : "☆"}
                  </button>
                </div>

                <div className="meta">
                  <span>{job.pkgText}</span>
                  <span>{job.city}</span>
                  <span>{job.jobType}</span>
                </div>

                <div className="tags">
                  {job.skills.map((skill) => {
                    const have = mySkills.includes(skill);
                    return (
                      <span key={skill} className={have ? "have" : ""}>
                        {skill}{have ? " ✓" : ""}
                      </span>
                    );
                  })}
                </div>

                <div className={`eligibility ${job.eligible ? "yes" : "no"}`}>
                  {job.eligible ? "✓ Eligible" : "× Not eligible"} · {job.reason}
                </div>

                <div className="card-foot">
                  <div className="match">
                    <b>{job.match}%</b> <span>match</span>
                    <div className={`deadline ${job.days <= 2 ? "urgent" : ""}`}>{deadlineText(job)}</div>
                  </div>
                  <ApplyButton job={job} applied={appliedJobs.has(job.id)} onApply={applyJob} />
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>

      <div className={`overlay ${drawerOpen ? "show" : ""}`} onClick={() => setDrawerOpen(false)}></div>

      <aside className={`drawer ${drawerOpen ? "show" : ""}`}>
        {selectedJob && (
          <>
            <button className="closeBtn" onClick={() => setDrawerOpen(false)}>×</button>
            <div className="company">{selectedJob.initials}</div>
            <h2>{selectedJob.role}</h2>
            <p className="sub">{selectedJob.company} · {selectedJob.city} · {selectedJob.jobType}</p>

            <div className="detail-grid">
              <div className="detail"><span>Package</span><b>{selectedJob.pkgText}</b></div>
              <div className="detail"><span>Match score</span><b>{selectedJob.match}%</b></div>
              <div className="detail"><span>Deadline</span><b>{deadlineText(selectedJob)}</b></div>
              <div className="detail"><span>Eligibility</span><b>{selectedJob.eligible ? "Eligible" : "Not eligible"}</b></div>
            </div>

            <p className={`eligibility ${selectedJob.eligible ? "yes" : "no"}`}>
              {selectedJob.eligible ? "✓" : "×"} {selectedJob.reason}
            </p>

            <h4>About the role</h4>
            <p>{selectedJob.desc}</p>

            <h4>Skills required</h4>
            {selectedJob.skills.map((skill) => {
              const have = mySkills.includes(skill);
              return (
                <div key={`${selectedJob.id}-${skill}`}>
                  <div className="skill-row"><b>{skill}</b><span>{have ? "You have this" : "Missing"}</span></div>
                  <div className="bar"><i style={{ width: `${have ? 88 : 28}%` }}></i></div>
                </div>
              );
            })}

            <h4>Selection process</h4>
            <ul>
              {selectedJob.rounds.map((round, index) => (
                <li key={round}>Round {index + 1}: {round}</li>
              ))}
            </ul>

            <ApplyButton
              job={selectedJob}
              applied={appliedJobs.has(selectedJob.id)}
              onApply={applyJob}
              extraClass="drawer-apply"
            />
          </>
        )}
      </aside>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}