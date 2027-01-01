import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";

const ROLE_DATA = {
  Student: {
    subtitle: "Login as a student to view eligible jobs and track your applications.",
    emailLabel: "College email",
    placeholder: "you@college.edu",
    demoEmail: "ananya@college.edu",
    path: "/student",
  },
  Recruiter: {
    subtitle: "Login as a recruiter to post jobs and shortlist candidates.",
    emailLabel: "Work email",
    placeholder: "you@company.com",
    demoEmail: "hr@tcs.com",
    path: "/recruiter",
  },
  TPO: {
    subtitle: "Login as TPO to manage drives, companies and placement reports.",
    emailLabel: "Official email",
    placeholder: "tpo@college.edu",
    demoEmail: "tpo@college.edu",
    path: "/tpo",
  },
};

const DEMO_PASSWORD = "placeq123";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const timers = useRef([]);

  const current = ROLE_DATA[role];

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Login | PlaceQ";
    return () => {
      document.title = previousTitle;
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const selectRole = (nextRole) => {
    clearTimers();
    setRole(nextRole);
    setLoading(false);
    setMsg({ type: "", text: "" });
  };

  const login = (passwordValue) => {
    clearTimers();

    if (passwordValue.length < 6) {
      setMsg({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }

    setLoading(true);

    timers.current.push(
      setTimeout(() => {
        setMsg({
          type: "success",
          text: `Welcome back. Redirecting to ${role} dashboard...`,
        });
        setLoading(false);

        // short pause so the success message is visible before redirect
        timers.current.push(setTimeout(() => navigate(current.path), 700));
      }, 1100)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(password);
  };

  const handleDemo = () => {
    setEmail(current.demoEmail);
    setPassword(DEMO_PASSWORD);
    login(DEMO_PASSWORD);
  };

  return (
    <div id="lg">
      <div className="layout">
        <section className="left">
          <Link className="logo" to="/">
            Place<span>Q</span>
          </Link>

          <div>
            <h1>
              Your placement journey, <span>all in one place.</span>
            </h1>
            <p>
              Track eligible drives, check your match score, and never miss an
              application deadline again.
            </p>
          </div>

          <div className="mini-stats">
            <div><b>1,240+</b><span>Students</span></div>
            <div><b>86</b><span>Companies</span></div>
            <div><b>67%</b><span>Placed</span></div>
          </div>

          <div className="quote">
            <p>"I applied to three drives in one evening. Earlier, each form took me an hour."</p>
            <b>Ananya Sharma</b>
            <span>CSE, Placed at Infosys</span>
          </div>
        </section>

        <section className="right">
          <div className="box">
            <Link className="back" to="/">← Back to home</Link>

            <h2>Welcome back</h2>
            <p className="sub">{current.subtitle}</p>

            <div className="roles">
              {Object.keys(ROLE_DATA).map((name) => (
                <button
                  type="button"
                  key={name}
                  className={role === name ? "active" : ""}
                  onClick={() => selectRole(name)}
                >
                  {name}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <label>{current.emailLabel}</label>
              <div className="field">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <input
                  type="email"
                  placeholder={current.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <label>Password</label>
              <div className="field">
                <svg viewBox="0 0 24 24">
                  <rect x="5" y="11" width="14" height="9" rx="2" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              <div className="row">
                <label>
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />{" "}
                  Remember me
                </label>
                <a href="#">Forgot password?</a>
              </div>

              <button type="submit" className="submit" disabled={loading}>
                {loading ? "Logging in..." : `Login as ${role}`}
              </button>

              {msg.text && <div className={`msg ${msg.type}`}>{msg.text}</div>}
            </form>

            <div className="divider">OR FOR DEMO</div>
            <button type="button" className="demo" onClick={handleDemo}>
              Continue with demo account
            </button>

            <p className="signup">
              New to PlaceQ? <Link to="/register">Create account</Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}