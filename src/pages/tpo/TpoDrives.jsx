import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/tpo-drives.css";

const INITIAL_DRIVES = [
  { id: 1, company: "TCS", name: "TCS Ninja", day: "30", month: "DEC", sortDate: "2026-12-30", students: 142, detail: "142 students · Aptitude + Coding · Seminar Hall 1, 9:00 AM", status: "confirmed", tags: ["Frontend Developer", "₹7 LPA"] },
  { id: 2, company: "Infosys", name: "Infosys", day: "02", month: "JAN", sortDate: "2027-01-02", students: 98, detail: "98 students · Technical interviews · Computer Lab 3, 10:00 AM", status: "confirmed", tags: ["Systems Engineer", "₹6.5 LPA"] },
  { id: 3, company: "Wipro", name: "Wipro", day: "05", month: "JAN", sortDate: "2027-01-05", students: 120, detail: "Pre-placement talk · Seminar Hall · Time 11:00 AM", status: "pending", tags: ["Project Engineer", "₹6 LPA"] },
  { id: 4, company: "Accenture", name: "Accenture", day: "08", month: "JAN", sortDate: "2027-01-08", students: 76, detail: "76 students · Online assessment · Reporting 8:30 AM", status: "confirmed", tags: ["Associate Engineer", "₹7.2 LPA"] },
  { id: 5, company: "Deloitte", name: "Deloitte", day: "12", month: "JAN", sortDate: "2027-01-12", students: 120, detail: "120 students expected · Aptitude + Case study", status: "pending", tags: ["Analyst", "₹7.6 LPA"] },
  { id: 6, company: "Capgemini", name: "Capgemini", day: "18", month: "DEC", sortDate: "2026-12-18", students: 164, offers: 21, detail: "164 students appeared · 38 shortlisted · 21 offers", status: "completed", tags: ["Analyst", "₹5.8 LPA"] },
  { id: 7, company: "Cognizant", name: "Cognizant GenC", day: "15", month: "DEC", sortDate: "2026-12-15", students: 203, offers: 34, detail: "203 students appeared · 52 shortlisted · 34 offers", status: "completed", tags: ["Programmer Analyst", "₹6 LPA"] },
];

const EMPTY_DRIVE = {
  company: "",
  name: "",
  date: "",
  time: "09:00",
  venue: "Seminar Hall 1",
  students: "",
  rounds: "",
};

const VENUES = ["Seminar Hall 1", "Seminar Hall 2", "Computer Lab 3", "Online", "Venue pending"];

const STATUS_PILLS = {
  confirmed: { label: "Confirmed", className: "pill" },
  pending: { label: "Venue pending", className: "pill wait" },
  completed: { label: "Completed", className: "pill done" },
};

const SORTERS = {
  date: (a, b) => a.sortDate.localeCompare(b.sortDate),
  students: (a, b) => b.students - a.students,
  name: (a, b) => a.company.localeCompare(b.company),
};

export default function TpoDrives() {
  const [drives, setDrives] = useState(INITIAL_DRIVES);
  const [filters, setFilters] = useState({ search: "", status: "all", sort: "date" });
  const [newDrive, setNewDrive] = useState(EMPTY_DRIVE);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Placement Drives | PlaceQ";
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
    }, 3400);
  }

  function handleFilter(e) {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  function filterStatus(status) {
    setFilters((prev) => ({ ...prev, status }));
  }

  function handleNewDrive(e) {
    const { name, value } = e.target;
    setNewDrive((prev) => ({ ...prev, [name]: value }));
  }

  function confirmVenue(drive) {
    setDrives((prev) =>
      prev.map((d) =>
        d.id === drive.id
          ? { ...d, status: "confirmed", detail: d.detail.replace("Seminar Hall", "Seminar Hall 1") }
          : d
      )
    );
    showToast(`${drive.company} venue confirmed. Students have been notified.`);
  }

  function scheduleDrive(e) {
    e.preventDefault();
    const company = newDrive.company.trim();
    const date = new Date(`${newDrive.date}T00:00:00`);
    const { venue, students } = newDrive;

    setDrives((prev) => [
      {
        id: Date.now(),
        company,
        name: newDrive.name.trim(),
        day: String(date.getDate()).padStart(2, "0"),
        month: date.toLocaleDateString("en-IN", { month: "short" }).toUpperCase(),
        sortDate: newDrive.date,
        students: Number(students),
        detail: `${students} students · ${newDrive.rounds.trim()} · ${venue}`,
        status: venue === "Venue pending" ? "pending" : "confirmed",
        tags: [company, "New drive"],
      },
      ...prev,
    ]);

    setModalOpen(false);
    setNewDrive(EMPTY_DRIVE);
    filterStatus("all");
    showToast(`${company} drive scheduled. Eligible students will be notified.`);
  }

  const count = (status) => drives.filter((d) => d.status === status).length;
  const pending = count("pending");
  const offers = drives
    .filter((d) => d.status === "completed")
    .reduce((sum, d) => sum + (d.offers || 0), 0);

  const query = filters.search.toLowerCase();
  const visible = drives
    .filter((d) => {
      const text = `${d.company} ${d.name} ${d.tags.join(" ")}`.toLowerCase();
      return text.includes(query) && (filters.status === "all" || d.status === filters.status);
    })
    .sort(SORTERS[filters.sort]);

  const stats = [
    { status: "all", label: "Total drives", value: drives.length, note: "Batch 2026 season" },
    { status: "confirmed", label: "Confirmed", value: count("confirmed"), note: "Venue and time locked" },
    { status: "pending", label: "Venue pending", value: pending, note: "Need your confirmation" },
    { status: "completed", label: "Completed", value: count("completed"), note: `${offers} offers from these drives` },
  ];

  function renderButton(d) {
    if (d.status === "pending") {
      return (
        <button type="button" className="small-btn primary" onClick={() => confirmVenue(d)}>
          Confirm venue
        </button>
      );
    }
    if (d.status === "confirmed") {
      return (
        <button
          type="button"
          className="small-btn"
          onClick={() => showToast(`Notice sent to ${d.students} students for ${d.company} drive.`)}
        >
          Notify students
        </button>
      );
    }
    return (
      <button type="button" className="small-btn" onClick={() => showToast(`${d.company} drive report is being prepared.`)}>
        View report
      </button>
    );
  }

  return (
    <div id="tdrives">
      <div className="app">
        <aside className="sb">
          <div className="sb-logo">
            Place<span>Q</span>
          </div>
          <nav className="sb-nav">
            <Link to="/tpo">Dashboard</Link>
            <Link to="/tpo/companies">
              Companies <span className="sb-badge">3</span>
            </Link>
            <Link className="active" to="/tpo/drives">Placement Drives</Link>
            <Link to="/tpo/students">Students</Link>
            <Link to="/tpo/reports">Reports</Link>
            <Link to="/tpo/notices">Notices</Link>
          </nav>
          <div className="sb-profile">
            <div className="sb-avatar">RM</div>
            <b>Dr. Rajesh Mehta</b>
            <span>Training and Placement Officer</span>
            <div className="sb-logout">
              <Link to="/login">Logout →</Link>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>Placement Drives</h1>
              <p>
                Batch 2026 · <b>{pending}{pending === 1 ? " drive" : " drives"}</b> still need venue confirmation.
              </p>
            </div>
            <div className="top-actions">
              <button
                type="button"
                className="btn ghost"
                onClick={() => showToast("Drive calendar is being prepared. Download will start in full version.")}
              >
                Export calendar
              </button>
              <button type="button" className="btn" onClick={() => setModalOpen(true)}>
                + Schedule drive
              </button>
            </div>
          </div>

          <section className="td-stats reveal">
            {stats.map((stat) => (
              <div
                key={stat.status}
                className={filters.status === stat.status ? "td-stat is-selected" : "td-stat"}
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
              <h2>All drives</h2>
              <span>
                Showing {visible.length} of {drives.length}
              </span>
            </div>
            <div className="toolbar">
              <input name="search" placeholder="Search company or role" value={filters.search} onChange={handleFilter} />
              <select name="status" value={filters.status} onChange={handleFilter}>
                <option value="all">All drives</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Venue pending</option>
                <option value="completed">Completed</option>
              </select>
              <select name="sort" value={filters.sort} onChange={handleFilter}>
                <option value="date">Sort: By date</option>
                <option value="students">Sort: Most students</option>
                <option value="name">Sort: Company A-Z</option>
              </select>
            </div>
            <div>
              {visible.length === 0 ? (
                <div className="empty">
                  <b>No drives found</b>
                  Try changing search or filters.
                </div>
              ) : (
                visible.map((d) => (
                  <article className="drive" key={d.id}>
                    <div className="date">
                      {d.day}
                      <br />
                      {d.month}
                    </div>
                    <div className="drive-info">
                      <b>{d.name}</b>
                      <span>{d.detail}</span>
                      <div className="tags">
                        {d.tags.map((tag, index) => (
                          <span key={`${tag}-${index}`}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <span className={STATUS_PILLS[d.status].className}>{STATUS_PILLS[d.status].label}</span>
                    <div className="actions">{renderButton(d)}</div>
                  </article>
                ))
              )}
            </div>
          </section>
        </main>
      </div>

      <div
        className={modalOpen ? "modal-bg show" : "modal-bg"}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModalOpen(false);
        }}
      >
        <div className="modal">
          <h3>Schedule drive</h3>
          <p className="hint">Eligible students will be notified once the drive is confirmed.</p>
          <form onSubmit={scheduleDrive}>
            <div className="form">
              <div className="field">
                <label>Company</label>
                <input name="company" placeholder="For example, Zeta" value={newDrive.company} onChange={handleNewDrive} required />
              </div>
              <div className="field">
                <label>Drive name</label>
                <input name="name" placeholder="For example, Frontend Intern" value={newDrive.name} onChange={handleNewDrive} required />
              </div>
              <div className="field">
                <label>Date</label>
                <input name="date" type="date" value={newDrive.date} onChange={handleNewDrive} required />
              </div>
              <div className="field">
                <label>Reporting time</label>
                <input name="time" type="time" value={newDrive.time} onChange={handleNewDrive} required />
              </div>
              <div className="field">
                <label>Venue</label>
                <select name="venue" value={newDrive.venue} onChange={handleNewDrive}>
                  {VENUES.map((venue) => (
                    <option key={venue}>{venue}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Expected students</label>
                <input name="students" type="number" placeholder="100" value={newDrive.students} onChange={handleNewDrive} required />
              </div>
              <div className="field full">
                <label>Selection rounds</label>
                <input name="rounds" placeholder="Aptitude, Coding, Technical Interview" value={newDrive.rounds} onChange={handleNewDrive} required />
              </div>
            </div>
            <div className="modal-actions">
              <button type="button" className="cancel" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="confirm">
                Schedule drive
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className={toast.show ? "toast show" : "toast"}>{toast.text}</div>
    </div>
  );
}