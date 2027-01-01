import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/register.css";

const roleData = {
  Student: {
    title: "Create student account",
    subtitle: "Use your college email so your TPO can verify your profile.",
    emailLabel: "College email",
    emailPlaceholder: "you@college.edu",
    note: <><b>Student verification:</b> Your branch and CGPA will be verified by TPO before you can apply.</>,
    button: "Create student account",
  },
  Recruiter: {
    title: "Create recruiter account",
    subtitle: "Use your work email. Your company will need TPO approval before posting jobs.",
    emailLabel: "Work email",
    emailPlaceholder: "you@company.com",
    note: <><b>Company approval:</b> TPO will approve your company first. This prevents fake job postings.</>,
    button: "Create recruiter account",
  },
  TPO: {
    title: "Create TPO account",
    subtitle: "Use your official college email to manage companies, drives and reports.",
    emailLabel: "Official email",
    emailPlaceholder: "tpo@college.edu",
    note: <><b>TPO access:</b> You will be able to approve companies, send notices and export placement reports.</>,
    button: "Create TPO account",
  },
};

function Register() {
  const [role, setRole] = useState("Student");
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fullName, setFullName] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [company, setCompany] = useState("");
  const [college, setCollege] = useState("");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });

  const data = roleData[role];

  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const colors = ["#C75B39", "#D9A441", "#7BA05B", "#1E5B3F"];
  const strengthText =
    score === 0 ? "Use letters, numbers and a symbol for a strong password." :
    score === 1 ? "Weak password. Make it longer." :
    score === 2 ? "Okay password. Add numbers or a symbol." :
    score === 3 ? "Good password." : "Strong password.";

  const changeRole = (r) => {
    setRole(r);
    setMsg({ text: "", type: "" });
  };

  const error = (text) => setMsg({ text, type: "error" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fullName.trim().length < 3) return error("Please enter your full name.");
    if (role === "Student" && cgpa && (Number(cgpa) < 0 || Number(cgpa) > 10))
      return error("CGPA must be between 0 and 10.");
    if (role === "Recruiter" && !company.trim())
      return error("Please enter your company name.");
    if (role === "TPO" && !college.trim())
      return error("Please enter your college name.");
    if (password.length < 8)
      return error("Password must be at least 8 characters.");
    if (password !== confirm) return error("Passwords do not match.");
    if (!terms)
      return error("Please accept Terms and Privacy Policy to continue.");

    setLoading(true);
    setTimeout(() => {
      setMsg({
        text: "Account created successfully. Redirecting to " + role + " dashboard...",
        type: "success",
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="layout">
      <section className="left">
        <div className="logo">Place<span>Q</span></div>
        <div>
          <h1>Start your placement journey <span>today.</span></h1>
          <p>Create one account and get matched to drives you are actually eligible for.</p>
        </div>
        <div className="steps">
          <div className="step"><div className="num">1</div><div><b>Create your account</b><span>Student, recruiter or TPO, choose your role.</span></div></div>
          <div className="step"><div className="num">2</div><div><b>Complete your profile</b><span>Add skills, CGPA and resume for better match score.</span></div></div>
          <div className="step"><div className="num">3</div><div><b>Apply and track</b><span>Apply in one click and track every round.</span></div></div>
        </div>
      </section>

      <section className="right">
        <div className="box">
          <Link className="back" to="/">← Back to home</Link>
          <h2>{data.title}</h2>
          <p className="sub">{data.subtitle}</p>

          <div className="roles">
            {["Student", "Recruiter", "TPO"].map((r) => (
              <button key={r} type="button" className={role === r ? "active" : ""} onClick={() => changeRole(r)}>
                {r}
              </button>
            ))}
          </div>

          <div className="note">{data.note}</div>

          <form onSubmit={handleSubmit}>
            <div className="form">
              <div className="r-field">
                <label>Full name</label>
                <input placeholder="Ananya Sharma" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
              <div className="r-field">
                <label>{data.emailLabel}</label>
                <input type="email" placeholder={data.emailPlaceholder} required />
              </div>
              <div className="r-field">
                <label>Phone</label>
                <input placeholder="+91 98XXX XXXXX" required />
              </div>

              {role === "Student" && (
                <>
                  <div className="r-field">
                    <label>Branch</label>
                    <select>
                      <option>Computer Science</option>
                      <option>Information Technology</option>
                      <option>Electronics</option>
                      <option>Mechanical</option>
                      <option>Civil</option>
                    </select>
                  </div>
                  <div className="r-field">
                    <label>Batch</label>
                    <select><option>2026</option><option>2027</option><option>2028</option></select>
                  </div>
                  <div className="r-field">
                    <label>CGPA</label>
                    <input type="number" step="0.1" min="0" max="10" placeholder="8.7" value={cgpa} onChange={(e) => setCgpa(e.target.value)} />
                  </div>
                </>
              )}

              {role === "Recruiter" && (
                <>
                  <div className="r-field">
                    <label>Company name</label>
                    <input placeholder="TCS" value={company} onChange={(e) => setCompany(e.target.value)} />
                  </div>
                  <div className="r-field">
                    <label>Your designation</label>
                    <input placeholder="HR Manager" />
                  </div>
                </>
              )}

              {role === "TPO" && (
                <>
                  <div className="r-field">
                    <label>College name</label>
                    <input placeholder="Your college name" value={college} onChange={(e) => setCollege(e.target.value)} />
                  </div>
                  <div className="r-field">
                    <label>Official designation</label>
                    <select>
                      <option>Training and Placement Officer</option>
                      <option>Placement Coordinator</option>
                      <option>Dean, Placements</option>
                    </select>
                  </div>
                </>
              )}

              <div className="r-field full">
                <label>Create password</label>
                <div className="password-wrap">
                  <input
                    type={show ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button type="button" className="eye" onClick={() => setShow(!show)}>
                    {show ? "HIDE" : "SHOW"}
                  </button>
                </div>
                <div className="strength">
                  {[0, 1, 2, 3].map((i) => (
                    <i key={i} style={{ background: i < score ? colors[score - 1] : "#E6DFCE" }}></i>
                  ))}
                </div>
                <div className="strength-text">{strengthText}</div>
              </div>

              <div className="r-field full">
                <label>Confirm password</label>
                <input
                  type="password"
                  placeholder="Repeat your password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
              </div>
            </div>

            <label className="check">
              <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
              <span>I agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a>, and I confirm my details are correct.</span>
            </label>

            <button className="submit" disabled={loading}>
              {loading ? "Creating account..." : data.button}
            </button>
            <div className={"msg " + msg.type}>{msg.text}</div>
          </form>

          <p className="login">Already have an account? <Link to="/login">Login</Link></p>
        </div>
      </section>
    </div>
  );
}

export default Register;