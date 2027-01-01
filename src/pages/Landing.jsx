import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/landing.css";

const companies = ["TCS", "Infosys", "Wipro", "Amazon", "Microsoft", "Accenture", "Deloitte", "Cognizant"];

function Landing() {
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef(null);
  const scoreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("show");

          e.target.querySelectorAll("[data-count]").forEach((el) => {
            const end = Number(el.dataset.count);
            const start = performance.now();
            const tick = (t) => {
              const p = Math.min((t - start) / 1300, 1);
              el.textContent =
                Math.floor(end * p).toLocaleString() +
                (end > 300 && p === 1 ? "+" : "");
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });

          e.target.querySelectorAll(".bar div").forEach((b) => {
            b.style.width = b.dataset.w + "%";
          });

          io.unobserve(e.target);
        });
      },
      { threshold: 0.18 }
    );

    rootRef.current.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const tilt = (e) => {
    const card = scoreRef.current;
    const r = card.getBoundingClientRect();
    card.style.transform =
      "perspective(700px) rotateY(" +
      ((e.clientX - r.left) / r.width * 6 - 3) +
      "deg) rotateX(" +
      (3 - (e.clientY - r.top) / r.height * 6) +
      "deg)";
  };

  return (
    <div className="wrap" ref={rootRef}>
      <nav id="nav" className={scrolled ? "scrolled" : ""}>
        <div className="logo">Place<span>Q</span></div>
        <div className="links">
          <a href="#how">How it works</a>
          <a href="#roles">For whom</a>
          <a href="#stories">Stories</a>
        </div>
        <Link className="btn" to="/login">Login</Link>
      </nav>

      <section className="hero reveal">
        <span className="badge"><span className="dot"></span> Placement season 2026 is live</span>
        <h1>Campus placement, <span>without the chaos.</span></h1>
        <p>Students find eligible jobs, recruiters find the right candidates, and TPOs manage the entire drive from one place.</p>
        <div className="cta">
          <Link className="btn" to="/register">Get started</Link>
          <a className="btn light" href="#how">See how it works</a>
        </div>
        <div className="stats">
          <div className="stat"><b data-count="1240">0</b><span>Students registered</span></div>
          <div className="stat"><b data-count="86">0</b><span>Companies onboard</span></div>
          <div className="stat"><b><span data-count="67">0</span>%</b><span>Placement rate</span></div>
          <div className="stat"><b data-count="340">0</b><span>Offers released</span></div>
        </div>
      </section>

      <div className="marquee">
        <div className="track">
          {[...companies, ...companies].map((name, i) => (
            <span key={i}>{name}</span>
          ))}
        </div>
      </div>

      <section className="section reveal" id="how">
        <p className="label">Process</p>
        <h2>How PlaceQ works</h2>
        <p className="sub">From registration to offer letter, in three steps.</p>
        <div className="grid">
          <div className="card"><div className="num">01</div><h3>Create your profile</h3><p>Add CGPA, branch, skills and resume once. No filling the same form for every company.</p></div>
          <div className="card"><div className="num">02</div><h3>Get matched to jobs</h3><p>See only jobs you are eligible for, with a clear match score based on your skills.</p></div>
          <div className="card"><div className="num">03</div><h3>Apply and track</h3><p>Apply in one click and track every round: shortlisted, interview, selected, offer.</p></div>
        </div>
      </section>

      <section className="section reveal" id="roles">
        <p className="label">Roles</p>
        <h2>One platform, three roles</h2>
        <p className="sub">Everyone sees exactly what they need.</p>
        <div className="grid">
          <div className="card">
            <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 3L2 8l10 5 10-5-10-5zM6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" /></svg>
            <h3>For Students</h3>
            <p>Eligible jobs, match score, application tracking, and skill gaps before the drive starts.</p>
          </div>
          <div className="card">
            <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
            <h3>For Recruiters</h3>
            <p>Post jobs, set eligibility, filter by skill and CGPA, and shortlist in minutes.</p>
          </div>
          <div className="card">
            <svg fill="none" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" /></svg>
            <h3>For TPOs</h3>
            <p>Approve companies, monitor drives, and export placement reports in minutes.</p>
          </div>
        </div>
      </section>

      <section className="dark reveal">
        <div>
          <h2>Know your chances before you apply</h2>
          <p className="sub">Match score compares your skills with the job and tells you exactly what to learn next.</p>
          <Link className="btn" style={{ background: "#FAF8F2", color: "#123B28" }} to="/register">
            Check my match score
          </Link>
        </div>
        <div
          className="score"
          ref={scoreRef}
          onMouseMove={tilt}
          onMouseLeave={() => (scoreRef.current.style.transform = "")}
        >
          <p style={{ fontWeight: 600, fontSize: "14px" }}>Frontend Developer, TCS</p>
          <b><span data-count="82">0</span>%</b> match
          <div className="row"><span>React</span><span>90%</span></div>
          <div className="bar"><div data-w="90"></div></div>
          <div className="row"><span>JavaScript</span><span>80%</span></div>
          <div className="bar"><div data-w="80"></div></div>
          <div className="row"><span>TypeScript</span><span>45%</span></div>
          <div className="bar"><div data-w="45"></div></div>
          <p style={{ marginTop: "18px", fontSize: "13px", color: "#707A72" }}>
            Learn TypeScript to reach 95% match
          </p>
        </div>
      </section>

      <section className="section reveal" id="stories">
        <p className="label">Stories</p>
        <h2>What students say</h2>
        <p className="sub">Real feedback from placement season.</p>
        <div className="grid">
          <div className="card"><p>"Earlier I missed two drives because the notice was on WhatsApp. On PlaceQ I applied in one click."</p><h3 style={{ marginTop: "20px", fontSize: "15px" }}>Ananya Sharma</h3><p>CSE, placed at Infosys</p></div>
          <div className="card"><p>"Match score showed I was weak in SQL. I prepared for 10 days and cleared the technical round."</p><h3 style={{ marginTop: "20px", fontSize: "15px" }}>Rohan Verma</h3><p>IT, placed at TCS</p></div>
          <div className="card"><p>"Reports that took me 3 days in Excel now take 5 minutes. This is what we needed."</p><h3 style={{ marginTop: "20px", fontSize: "15px" }}>Dr. Mehta</h3><p>Training and Placement Officer</p></div>
        </div>
      </section>

      <section className="final reveal">
        <h2>Ready to simplify placement season?</h2>
        <p className="sub">Bring students, recruiters and TPOs on one platform.</p>
        <Link className="btn" to="/register">Create free account</Link>
      </section>

      <footer>
        <span><b>PlaceQ</b></span>
        <span>© 2026 PlaceQ, Final Year Project</span>
      </footer>
    </div>
  );
}

export default Landing;