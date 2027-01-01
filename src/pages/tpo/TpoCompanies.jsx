import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/tpo-companies.css";

const initialCompanies = [
  { id: 1, name: "Zeta", initials: "ZE", detail: "Frontend Intern · ₹30k/month · Remote", meta: "Requested on 24 Dec · Expected 40 students", status: "pending", pkg: 3.6, tags: ["React", "JavaScript"] },
  { id: 2, name: "Deloitte", initials: "DE", detail: "Analyst, Technology · ₹7.6 LPA · Bangalore", meta: "Requested on 25 Dec · Expected 120 students", status: "pending", pkg: 7.6, tags: ["SQL", "Java", "Communication"] },
  { id: 3, name: "Microsoft", initials: "MS", detail: "Software Engineer · ₹18 LPA · Hyderabad", meta: "Requested on 26 Dec · CGPA cutoff 9.0", status: "pending", pkg: 18, tags: ["DSA", "Java", "System Design"] },
  { id: 4, name: "TCS", initials: "TC", detail: "Frontend Developer · ₹7 LPA · Bangalore", meta: "Drive on 30 Dec · 142 applicants", status: "approved", pkg: 7, tags: ["React", "JavaScript"] },
  { id: 5, name: "Infosys", initials: "IN", detail: "Systems Engineer · ₹6.5 LPA · Hyderabad", meta: "Drive on 02 Jan · 218 applicants", status: "approved", pkg: 6.5, tags: ["Java", "SQL", "DSA"] },
  { id: 6, name: "Wipro", initials: "WI", detail: "Project Engineer · ₹6 LPA · Pune", meta: "Drive on 05 Jan · Pre-placement talk", status: "approved", pkg: 6, tags: ["Java", "SQL"] },
  { id: 7, name: "Accenture", initials: "AC", detail: "Associate Engineer · ₹7.2 LPA · Bangalore", meta: "Drive on 08 Jan · 76 applicants", status: "approved", pkg: 7.2, tags: ["Java", "Cloud", "SQL"] },
  { id: 8, name: "Capgemini", initials: "CA", detail: "Analyst · ₹5.8 LPA · Mumbai", meta: "Drive completed 18 Dec · 21 offers", status: "approved", pkg: 5.8, tags: ["SQL", "Testing"] },
  { id: 9, name: "Cognizant", initials: "CO", detail: "Programmer Analyst · ₹6 LPA · Chennai", meta: "Drive completed 15 Dec · 34 offers", status: "approved", pkg: 6, tags: ["Java", "SQL", "DSA"] },
  { id: 10, name: "TechMahindra", initials: "TM", detail: "Associate Software Engineer · ₹4.5 LPA · Jaipur", meta: "Rejected on 10 Dec · Package below college policy", status: "rejected", pkg: 4.5, tags: ["Java", "Support"] },
];

const statCards = [
  { key: "all", label: "Total companies", note: "Registered this season" },
  { key: "pending", label: "Pending approval", note: "Need your decision" },
  { key: "approved", label: "Approved", note: "Can post jobs and drives" },
  { key: "rejected", label: "Rejected", note: "Below policy or incomplete" },
];

const statusOrder = { pending: 0, approved: 1, rejected: 2 };

const sorters = {
  pending: (a, b) => statusOrder[a.status] - statusOrder[b.status],
  name: (a, b) => a.name.localeCompare(b.name),
  package: (a, b) => b.pkg - a.pkg,
};

const emptyInvite = { name: "", email: "", role: "", pkg: "" };

export default function TpoCompanies() {
  const [companies, setCompanies] = useState(initialCompanies);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("pending");
  const [modalOpen, setModalOpen] = useState(false);
  const [invite, setInvite] = useState(emptyInvite);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((previous) => ({ ...previous, show: false }));
    }, 3400);
  };

  const count = (status) =>
    status === "all"
      ? companies.length
      : companies.filter((company) => company.status === status).length;

  const pending = count("pending");

  const q = query.toLowerCase();
  const list = companies
    .filter((company) => {
      const text = (company.name + " " + company.detail + " " + company.tags.join(" ")).toLowerCase();
      return text.includes(q) && (statusFilter === "all" || company.status === statusFilter);
    })
    .sort(sorters[sort]);

  const changeCompany = (company, newStatus) => {
    setCompanies((previous) =>
      previous.map((item) => (item.id === company.id ? { ...item, status: newStatus } : item))
    );
    if (newStatus === "approved") showToast(company.name + " approved. Recruiter can now post jobs for students.");
    if (newStatus === "rejected") showToast(company.name + " rejected. Recruiter has been notified.");
    if (newStatus === "pending") showToast(company.name + " moved back to pending approvals.");
  };

  const updateInvite = (field) => (event) => {
    const { value } = event.target;
    setInvite((previous) => ({ ...previous, [field]: value }));
  };

  const handleInvite = (event) => {
    event.preventDefault();
    const name = invite.name.trim();
    const newCompany = {
      id: Date.now(),
      name,
      initials: name.slice(0, 2).toUpperCase(),
      detail: invite.role.trim() + " · " + invite.pkg.trim(),
      meta: "Invited just now · Waiting for company to register",
      status: "pending",
      pkg: 0,
      tags: ["Invited"],
    };
    setCompanies((previous) => [newCompany, ...previous]);
    setModalOpen(false);
    setInvite(emptyInvite);
    setStatusFilter("all");
    showToast("Invite sent to " + name + ".");
  };

  const handleBackdrop = (event) => {
    if (event.target === event.currentTarget) setModalOpen(false);
  };

  return (
    <div id="tcomp">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link to="/tpo">Dashboard</Link>
            <Link className="active" to="/tpo/companies">Companies <span className="badge">{pending}</span></Link>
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
              <h1>Companies</h1>
              <p>Batch 2026 · <b>{pending}{pending === 1 ? " company" : " companies"}</b> waiting for your approval.</p>
            </div>
            <div className="top-actions">
              <button className="btn ghost" onClick={() => showToast("Company list is being prepared. Download will start in full version.")}>Export list</button>
              <button className="btn" onClick={() => setModalOpen(true)}>+ Invite company</button>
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
                <b>{count(card.key)}</b>
                <small>{card.note}</small>
              </div>
            ))}
          </section>

          <section className="panel reveal">
            <div className="panel-head">
              <h2>All companies</h2>
              <span>Showing {list.length} of {companies.length}</span>
            </div>
            <div className="toolbar">
              <input
                placeholder="Search company, role or skill"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option value="all">All companies</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="pending">Sort: Pending first</option>
                <option value="name">Sort: Name A-Z</option>
                <option value="package">Sort: Highest package</option>
              </select>
            </div>

            <div>
              {list.length === 0 && (
                <div className="empty"><b>No companies found</b>Try changing search or filters.</div>
              )}

              {list.map((company) => (
                <article className="company" key={company.id}>
                  <div className="c-logo">{company.initials}</div>
                  <div className="c-info">
                    <b>{company.name}</b>
                    <p>{company.detail}<br />{company.meta}</p>
                    <div className="tags">
                      {company.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                  </div>
                  <span className={`status ${company.status}`}>{company.status}</span>
                  <div className="actions">
                    {company.status === "pending" && (
                      <>
                        <button className="small-btn primary" onClick={() => changeCompany(company, "approved")}>Approve</button>
                        <button className="small-btn danger" onClick={() => changeCompany(company, "rejected")}>Reject</button>
                      </>
                    )}
                    {company.status === "approved" && (
                      <button className="small-btn" onClick={() => showToast(company.name + " drive details will open in Placement Drives.")}>View drive</button>
                    )}
                    {company.status !== "pending" && (
                      <button className="small-btn" onClick={() => changeCompany(company, "pending")}>Undo</button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>

      <div className={`modal-bg ${modalOpen ? "show" : ""}`} onClick={handleBackdrop}>
        <div className="modal">
          <h3>Invite company</h3>
          <p className="hint">The company will receive an invite to register and post jobs for Batch 2026.</p>
          <form onSubmit={handleInvite}>
            <label>Company name</label>
            <input placeholder="For example, Amazon" required value={invite.name} onChange={updateInvite("name")} />
            <label>HR email</label>
            <input type="email" placeholder="hr@company.com" required value={invite.email} onChange={updateInvite("email")} />
            <label>Expected role</label>
            <input placeholder="For example, Software Engineer" required value={invite.role} onChange={updateInvite("role")} />
            <label>Package</label>
            <input placeholder="For example, ₹12 LPA" required value={invite.pkg} onChange={updateInvite("pkg")} />
            <div className="modal-actions">
              <button type="button" className="cancel" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="confirm">Send invite</button>
            </div>
          </form>
        </div>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}