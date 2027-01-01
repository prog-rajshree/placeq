import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/student-notices.css";

const INITIAL_NOTICES = [
  { id: 1, day: "30", month: "DEC", title: "TCS drive reporting time", text: "All shortlisted students report at 9:00 AM on 30 Dec in Seminar Hall 1 with college ID.", audience: "Shortlisted students", important: true, read: false, meta: "From TPO office · Today" },
  { id: 2, day: "27", month: "DEC", title: "Infosys drive shortlist released", text: "Shortlisted students can check their interview slot on the student dashboard. Interviews on 02 Jan in Computer Lab 3.", audience: "All final year students", important: false, read: false, meta: "From TPO office · 27 Dec" },
  { id: 3, day: "24", month: "DEC", title: "Mock interview sessions", text: "CSE and IT students can register for mock interviews with industry mentors. Slots are limited.", audience: "CSE students", important: false, read: true, meta: "From TPO office · 24 Dec" },
  { id: 4, day: "22", month: "DEC", title: "Wipro pre-placement talk", text: "Wipro will conduct a pre-placement talk on 05 Jan at 11:00 AM. Attendance is compulsory for registered students.", audience: "All final year students", important: false, read: true, meta: "From TPO office · 22 Dec" },
  { id: 5, day: "20", month: "DEC", title: "Offer letter collection", text: "Students placed in Cognizant and Capgemini must collect offer letters from TPO office by 28 Dec.", audience: "Shortlisted students", important: false, read: true, meta: "From TPO office · 20 Dec" },
];

const FILTERS = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "important", label: "Important" },
];

export default function StudentNotices() {
  const [notices, setNotices] = useState(INITIAL_NOTICES);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState({ text: "", show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Notices | PlaceQ";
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

  const unread = notices.filter((n) => !n.read).length;
  const important = notices.filter((n) => n.important).length;

  function markRead(notice) {
    if (notice.read) return;
    setNotices((prev) => prev.map((n) => (n.id === notice.id ? { ...n, read: true } : n)));
    showToast(`Marked as read: ${notice.title}`);
  }

  function markAllRead() {
    if (unread === 0) {
      showToast("No unread notices.");
      return;
    }
    setNotices((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All notices marked as read.");
  }

  const query = search.toLowerCase();
  const visible = notices
    .filter((n) => {
      const text = `${n.title} ${n.text}`.toLowerCase();
      return (
        text.includes(query) &&
        (filter === "all" ||
          (filter === "unread" && !n.read) ||
          (filter === "important" && n.important))
      );
    })
    .sort((a, b) => b.important - a.important || a.read - b.read);

  const stats = [
    { value: "all", label: "Total notices", count: notices.length, note: "Sent to you this season" },
    { value: "unread", label: "Unread", count: unread, note: unread ? "Tap a notice to mark read" : "All caught up" },
    { value: "important", label: "Important", count: important, note: "Do not miss these" },
  ];

  const topText =
    unread === 0
      ? "You are all caught up. No unread notices."
      : `${unread}${unread === 1 ? " unread notice" : " unread notices"} from the TPO office.`;

  return (
    <div id="snot">
      <div className="app">
        <aside className="sb">
          <div className="sb-logo">
            Place<span>Q</span>
          </div>
          <nav className="sb-nav">
            <Link to="/student">Dashboard</Link>
            <Link to="/student/jobs">
              Jobs <span className="sb-badge">12 new</span>
            </Link>
            <Link to="/student/applications">
              My Applications <span className="sb-badge">4</span>
            </Link>
            <Link to="/student/profile">My Profile</Link>
            <Link to="/student/profile#resume">Resume</Link>
            <Link to="/student/profile#skills">Skill Gap</Link>
            <Link className="active" to="/student/notices">
              Notices {unread > 0 && <span className="sb-badge">{unread}</span>}
            </Link>
          </nav>
          <div className="sb-profile">
            <div className="sb-avatar">AS</div>
            <b>Ananya Sharma</b>
            <span>CSE · 4th Year · 8.7 CGPA</span>
            <div className="sb-logout">
              <Link to="/login">Logout →</Link>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>Notices</h1>
              <p>{topText}</p>
            </div>
            <div className="sn-search">
              <input
                placeholder="Search notices"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                type="button"
                className={unread === 0 ? "bell read" : "bell"}
                title="Notifications"
                onClick={() => setFilter("unread")}
              >
                !
              </button>
            </div>
          </div>

          <section className="sn-stats reveal">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className={filter === stat.value ? "sn-stat is-selected" : "sn-stat"}
                onClick={() => setFilter(stat.value)}
              >
                <span>{stat.label}</span>
                <b>{stat.count}</b>
                <small>{stat.note}</small>
              </div>
            ))}
            <div className="sn-stat">
              <span>Next drive</span>
              <b>30 Dec</b>
              <small>TCS Ninja, Seminar Hall 1</small>
            </div>
          </section>

          <section className="panel reveal">
            <div className="panel-head">
              <h2>All notices</h2>
              <a onClick={markAllRead}>Mark all as read</a>
            </div>
            <div className="filters">
              {FILTERS.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={filter === item.value ? "active" : ""}
                  onClick={() => setFilter(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div>
              {visible.length === 0 ? (
                <p className="empty">No notices here. You are all caught up.</p>
              ) : (
                visible.map((n) => (
                  <article
                    key={n.id}
                    className={n.read ? "notice read" : "notice"}
                    onClick={() => markRead(n)}
                  >
                    <div className="date">
                      {n.day}
                      <br />
                      {n.month}
                    </div>
                    <div className="notice-info">
                      <b>{n.title}</b>
                      <p>{n.text}</p>
                      <div className="tags">
                        <span>{n.audience}</span>
                      </div>
                      <small>
                        {n.meta}
                        {n.read ? " · Read" : " · Unread"}
                      </small>
                    </div>
                    {n.important && <span className="pill important">Important</span>}
                    {!n.read && <div className="unread-dot" />}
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