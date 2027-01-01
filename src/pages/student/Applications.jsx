import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/applications.css";

const STEPS = ["Applied", "Shortlisted", "Test", "Interview", "Offer"];
const ACTIVE_STATUSES = ["applied", "inprocess", "shortlisted"];

const FILTERS = [
  ["all", "All"],
  ["inprocess", "In process"],
  ["shortlisted", "Shortlisted"],
  ["applied", "Applied"],
  ["offer", "Offer"],
  ["rejected", "Rejected"],
  ["withdrawn", "Withdrawn"],
];

const INITIAL_APPLICATIONS = [
  {
    id: 1, company: "Infosys", initials: "IN", role: "Systems Engineer",
    meta: "₹6.5 LPA · Hyderabad · Full-time", appliedOn: "Applied on 12 Dec",
    status: "shortlisted", statusText: "Shortlisted", currentStep: 3,
    nextLabel: "Next round:",
    nextText: "Technical interview on 30 Dec, 11:00 AM, Panel 2. Prepare Java, SQL and your PlaceQ project explanation.",
    rounds: [
      ["Application", "Submitted with resume version 3", "Passed", "pass"],
      ["Aptitude test", "18 Dec · Score 84%", "Passed", "pass"],
      ["Technical interview", "30 Dec, 11:00 AM · Panel 2", "Upcoming", "pending"],
      ["HR round", "To be scheduled after technical round", "Pending", "pending"],
    ],
  },
  {
    id: 2, company: "TCS", initials: "TC", role: "Frontend Developer",
    meta: "₹7 LPA · Bangalore · Full-time", appliedOn: "Applied on 20 Dec",
    status: "inprocess", statusText: "In process", currentStep: 2,
    nextLabel: "Next round:",
    nextText: "Coding test link will be sent on 29 Dec. Focus on JavaScript and React basics.",
    rounds: [
      ["Application", "Submitted with resume version 3", "Passed", "pass"],
      ["Shortlisting", "Profile matched 92% with job requirement", "Passed", "pass"],
      ["Coding test", "29 Dec · 60 minutes · 2 questions", "Upcoming", "pending"],
      ["Interview", "To be scheduled", "Pending", "pending"],
    ],
  },
  {
    id: 3, company: "Zeta", initials: "ZE", role: "Frontend Intern",
    meta: "₹30k/month · Remote · Internship", appliedOn: "Applied on 22 Dec",
    status: "applied", statusText: "Applied", currentStep: 0,
    nextLabel: "Waiting for shortlist.",
    nextText: "Company usually responds within 5 working days. Your match score is 94%.",
    rounds: [
      ["Application", "Submitted with portfolio link", "Done", "pass"],
      ["Portfolio review", "In queue", "Pending", "pending"],
      ["Machine coding", "To be scheduled", "Pending", "pending"],
    ],
  },
  {
    id: 4, company: "Wipro", initials: "WI", role: "Project Engineer",
    meta: "₹5.5 LPA · Jaipur · Full-time", appliedOn: "Applied on 08 Dec",
    status: "offer", statusText: "Offer received", currentStep: 4,
    nextLabel: "Offer received:",
    nextText: "₹5.5 LPA, Jaipur location. Accept or decline before 05 Jan from the offer letter section.",
    rounds: [
      ["Application", "Submitted", "Passed", "pass"],
      ["Aptitude test", "14 Dec · Score 78%", "Passed", "pass"],
      ["Technical interview", "19 Dec", "Passed", "pass"],
      ["HR round", "23 Dec", "Passed", "pass"],
      ["Offer letter", "Released on 26 Dec", "Received", "pass"],
    ],
  },
  {
    id: 5, company: "Amazon", initials: "AM", role: "SDE Intern",
    meta: "₹45k/month · Remote · Internship", appliedOn: "Applied on 02 Dec",
    status: "rejected", statusText: "Not selected", currentStep: 2, failed: true,
    nextLabel: "Feedback:",
    nextText: "Coding test score was below cutoff. Improve DSA, especially arrays and dynamic programming, before the next drive.",
    rounds: [
      ["Application", "Submitted", "Passed", "pass"],
      ["Shortlisting", "Shortlisted for online assessment", "Passed", "pass"],
      ["Online assessment", "09 Dec · 1 of 2 questions solved", "Not cleared", "fail"],
    ],
  },
];

function Progress({ app }) {
  return (
    <div className="progress">
      {STEPS.map((stepName, index) => {
        let cls = "";
        let mark = "";
        if (app.failed && index === app.currentStep) {
          cls = "failed";
          mark = "×";
        } else if (index < app.currentStep || app.status === "offer") {
          cls = "done";
          mark = "✓";
        } else if (index === app.currentStep) {
          cls = "now";
        }
        return (
          <div className={`step ${cls}`} key={stepName}>
            <div className="dot">{mark}</div>
            <span>{stepName}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [filter, setFilter] = useState("all");
  const [openIds, setOpenIds] = useState([1]);
  const [withdrawId, setWithdrawId] = useState(null);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "My Applications | PlaceQ";
    return () => {
      document.title = previousTitle;
      clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      3200
    );
  };

  const countBy = (status) =>
    applications.filter((a) => a.status === status).length;

  const activeCount = applications.filter((a) =>
    ACTIVE_STATUSES.includes(a.status)
  ).length;

  const list = applications.filter(
    (a) => filter === "all" || a.status === filter
  );

  const withdrawApp = applications.find((a) => a.id === withdrawId);

  const toggleDetails = (id) =>
    setOpenIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    );

  const confirmWithdraw = () => {
    if (!withdrawApp) return;
    setApplications((apps) =>
      apps.map((a) =>
        a.id === withdrawId
          ? {
              ...a,
              status: "withdrawn",
              statusText: "Withdrawn",
              nextLabel: "Application withdrawn.",
              nextText: "You can still apply to other companies from the job board.",
            }
          : a
      )
    );
    setWithdrawId(null);
    showToast(`Application withdrawn from ${withdrawApp.company}.`);
  };

  return (
    <div id="ap">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link to="/student">Dashboard</Link>
            <Link to="/student/jobs">Jobs <span className="badge">8</span></Link>
            <Link className="active" to="/student/applications">
              My Applications <span className="badge">{applications.length}</span>
            </Link>
            <Link to="/student/profile">My Profile</Link>
            <Link to="/student/profile#resume">Resume</Link>
            <Link to="/student/profile#skills">Skill Gap</Link>
            <a href="#">Notices</a>
          </nav>
          <div className="side-profile">
            <div className="avatar">AS</div>
            <b>Ananya Sharma</b>
            <span>CSE · 4th Year · 8.7 CGPA</span>
            <div className="logout"><Link to="/login">Logout →</Link></div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>My Applications</h1>
              <p>Track every round, from application to offer letter.</p>
            </div>
            <button className="btn" onClick={() => navigate("/student/jobs")}>
              Browse more jobs
            </button>
          </div>

          <section className="stats reveal">
            <div className="stat dark" onClick={() => setFilter("all")}>
              <span>Total applications</span>
              <b>{applications.length}</b>
              <small>{activeCount} currently active</small>
            </div>
            <div className="stat" onClick={() => setFilter("shortlisted")}>
              <span>Shortlisted</span>
              <b>{countBy("shortlisted")}</b>
              <small>Interview coming up</small>
            </div>
            <div className="stat" onClick={() => setFilter("offer")}>
              <span>Offers</span>
              <b>{countBy("offer")}</b>
              <small>Wipro · ₹5.5 LPA</small>
            </div>
            <div className="stat" onClick={() => setFilter("rejected")}>
              <span>Not selected</span>
              <b>{countBy("rejected")}</b>
              <small>Feedback available</small>
            </div>
          </section>

          <div className="alert reveal">
            <div>
              <b>Upcoming: Infosys technical interview</b>
              <p>30 Dec, 11:00 AM · Panel 2 · Carry college ID and one printed resume.</p>
            </div>
            <button onClick={() => showToast("Reminder set for 30 Dec, 9:00 AM.")}>
              Set reminder
            </button>
          </div>

          <div className="chips reveal">
            {FILTERS.map(([value, label]) => (
              <button
                key={value}
                className={filter === value ? "active" : ""}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <section className="list">
            {list.length === 0 ? (
              <div className="empty">
                <b>No applications here</b>
                Nothing in this category yet.
                <div className="empty-action">
                  <button className="btn" onClick={() => navigate("/student/jobs")}>
                    Browse jobs
                  </button>
                </div>
              </div>
            ) : (
              list.map((app) => {
                const isOpen = openIds.includes(app.id);
                return (
                  <article className="card" key={app.id}>
                    <div className="card-top">
                      <div className="company">{app.initials}</div>
                      <div>
                        <h3>{app.role}</h3>
                        <div className="meta">{app.company} · {app.meta}</div>
                      </div>
                      <span className={`status ${app.status}`}>{app.statusText}</span>
                    </div>

                    <Progress app={app} />

                    <div className="next">
                      <b>{app.nextLabel}</b> {app.nextText}
                    </div>

                    <div className={`details ${isOpen ? "open" : ""}`}>
                      <h4>Round by round status</h4>
                      {app.rounds.map(([name, info, result, type]) => (
                        <div className="round" key={name}>
                          <b>{name}</b>
                          <span>{info}</span>
                          <em className={type}>{result}</em>
                        </div>
                      ))}
                    </div>

                    <div className="card-foot">
                      <span className="applied-on">{app.appliedOn}</span>
                      <div className="actions">
                        {ACTIVE_STATUSES.includes(app.status) && (
                          <button className="ghost danger" onClick={() => setWithdrawId(app.id)}>
                            Withdraw
                          </button>
                        )}
                        {app.status === "offer" && (
                          <button
                            className="ghost"
                            onClick={() => showToast("Offer letter download will start in full version.")}
                          >
                            Download offer
                          </button>
                        )}
                        <button className="ghost" onClick={() => toggleDetails(app.id)}>
                          {isOpen ? "Hide details" : "View details"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </main>
      </div>

      <div
        className={`modal-bg ${withdrawApp ? "show" : ""}`}
        onClick={(e) => e.target === e.currentTarget && setWithdrawId(null)}
      >
        <div className="modal">
          <h3>Withdraw application?</h3>
          <p>
            {withdrawApp &&
              `Withdraw from ${withdrawApp.role} at ${withdrawApp.company}? You will not be able to apply again for this drive.`}
          </p>
          <div className="modal-actions">
            <button className="cancel" onClick={() => setWithdrawId(null)}>Keep application</button>
            <button className="confirm" onClick={confirmWithdraw}>Yes, withdraw</button>
          </div>
        </div>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}