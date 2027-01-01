import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../../styles/profile.css";



const suggested = ["TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "DSA", "Python"];

function initials(name) {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "PQ"
  );
}

export default function Profile() {
  const [form, setForm] = useState({
    name: "Ananya Sharma",
    phone: "+91 98XXX XXXXX",
    city: "Jaipur",
    about:
      "Final year CSE student interested in frontend development. I build clean, responsive interfaces with React and enjoy turning designs into real products.",
    github: "github.com/ananya",
    linkedin: "linkedin.com/in/ananya",
  });
  const [skills, setSkills] = useState(["React", "JavaScript", "HTML/CSS", "SQL", "Java", "Git"]);
  const [skillInput, setSkillInput] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [toast, setToast] = useState({ text: "", show: false });

  const toastTimer = useRef(null);
  const fileInputRef = useRef(null);
  const skillsRef = useRef(null);
  const resumeRef = useRef(null);
  const { hash, key } = useLocation();

  const cgpa = "8.7";
  const hasResume = resumeName !== "";

   useEffect(() => {
    if (hash === "#skills") skillsRef.current?.scrollIntoView({ behavior: "smooth" });
    else if (hash === "#resume") resumeRef.current?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [hash, key]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((previous) => ({ ...previous, show: false }));
    }, 3200);
  };

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const addSkill = (value) => {
    const skill = value.trim();
    if (!skill) return;
    if (skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      showToast(skill + " is already added.");
      return;
    }
    setSkills([...skills, skill]);
    setSkillInput("");
    showToast(skill + " added. Your match score may improve.");
  };

  const removeSkill = (index) => {
    const skill = skills[index];
    setSkills(skills.filter((_, i) => i !== index));
    showToast(skill + " removed.");
  };

  const handleSkillKey = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkill(skillInput);
    }
  };

  const handleResume = (event) => {
    if (!event.target.files.length) return;
    setResumeName(event.target.files[0].name);
    showToast("Resume uploaded successfully.");
  };

  const removeResume = () => {
    setResumeName("");
    fileInputRef.current.value = "";
    showToast("Resume removed.");
  };

  let score = 45;
  if (form.name.trim()) score += 10;
  if (form.phone.trim()) score += 7;
  if (form.about.trim().length > 40) score += 10;
  if (form.github.trim()) score += 6;
  if (form.linkedin.trim()) score += 5;
  score += Math.min(skills.length * 2, 12);
  if (hasResume) score += 5;
  score = Math.min(score, 100);

  const checklist = [
    ["Basic details added", !!form.name.trim(), "+10%"],
    ["About section written", form.about.trim().length > 40, "+10%"],
    ["At least 6 skills added", skills.length >= 6, "+12%"],
    ["GitHub linked", !!form.github.trim(), "+6%"],
    ["Resume uploaded", hasResume, "+5%"],
  ];

  return (
    <div id="pf">
      <div className="app">
        <aside className="sidebar">
          <div className="logo">Place<span>Q</span></div>
          <nav className="nav">
            <Link to="/student">Dashboard</Link>
            <Link to="/student/jobs">Jobs <span className="badge">8</span></Link>
            <Link to="/student/applications">My Applications <span className="badge">4</span></Link>
            <Link className={!hash ? "active" : ""} to="/student/profile">My Profile</Link>
            <Link className={hash === "#resume" ? "active" : ""} to="/student/profile#resume">Resume</Link>
            <Link className={hash === "#skills" ? "active" : ""} to="/student/profile#skills">Skill Gap</Link>
            <a href="#">Notices</a>
          </nav>
          <div className="side-profile">
            <div className="avatar-sm">AS</div>
            <b>Ananya Sharma</b>
            <span>CSE · 4th Year · 8.7 CGPA</span>
            <div className="logout"><Link to="/login">Logout →</Link></div>
          </div>
        </aside>

        <main className="main">
          <div className="top reveal">
            <div>
              <h1>My Profile</h1>
              <p>Recruiters see this profile when you apply. Keep it complete and honest.</p>
            </div>
            <div className="top-actions">
              <button className="btn ghost" onClick={() => showToast("Preview opened. This is how recruiters see you.")}>Preview</button>
              <button className="btn" onClick={() => showToast("Profile saved. Recruiters will see the updated version.")}>Save changes</button>
            </div>
          </div>

          <section className="hero reveal">
            <div className="avatar">{initials(form.name)}</div>
            <div className="hero-info">
              <h2>{form.name || "Your name"}</h2>
              <p>Computer Science · Final Year · {form.city || "India"}</p>
              <div className="pills">
                <span>{cgpa} CGPA</span>
                <span>2026 Batch</span>
                <span>{skills.length} skills</span>
                <span>Open to internships</span>
              </div>
            </div>
            <div className="strength">
              <b>{score}%</b>
              <span>Profile strength</span>
              <div className="bar"><i style={{ width: `${score}%` }}></i></div>
            </div>
          </section>

          <div className="grid">
            <div>
              <section className="panel reveal">
                <h3>Personal and academic details</h3>
                <p className="hint">Branch, batch and CGPA are verified by your TPO, so they cannot be edited here.</p>
                <div className="form">
                  <div className="field"><label>Full name</label><input value={form.name} onChange={updateField("name")} /></div>
                  <div className="field"><label>College email</label><input defaultValue="ananya@college.edu" disabled /></div>
                  <div className="field"><label>Phone</label><input value={form.phone} onChange={updateField("phone")} /></div>
                  <div className="field"><label>City</label><input value={form.city} onChange={updateField("city")} /></div>
                  <div className="field"><label>Branch</label><input defaultValue="Computer Science" disabled /></div>
                  <div className="field"><label>Batch</label><input defaultValue="2026" disabled /></div>
                  <div className="field"><label>CGPA</label><input defaultValue={cgpa} disabled /></div>
                  <div className="field">
                    <label>Backlogs</label>
                    <select><option>None</option><option>1 active</option><option>1 cleared</option></select>
                  </div>
                  <div className="field full">
                    <label>About you</label>
                    <textarea value={form.about} onChange={updateField("about")} />
                  </div>
                  <div className="field"><label>GitHub</label><input value={form.github} onChange={updateField("github")} /></div>
                  <div className="field"><label>LinkedIn</label><input value={form.linkedin} onChange={updateField("linkedin")} /></div>
                </div>
              </section>

              <section className="panel reveal" id="skills" ref={skillsRef}>
                <h3>Skills</h3>
                <p className="hint">Your match score is calculated from these skills. Add only skills you can answer questions on.</p>
                <div className="skills">
                  {skills.map((skill, index) => (
                    <span className="skill" key={skill}>
                      {skill}
                      <button onClick={() => removeSkill(index)}>×</button>
                    </span>
                  ))}
                </div>
                <div className="add-skill">
                  <input
                    placeholder="Add a skill, for example TypeScript"
                    value={skillInput}
                    onChange={(event) => setSkillInput(event.target.value)}
                    onKeyDown={handleSkillKey}
                  />
                  <button className="btn" onClick={() => addSkill(skillInput)}>Add</button>
                </div>
                <div className="suggestions">
                  {suggested
                    .filter((skill) => !skills.includes(skill))
                    .map((skill) => (
                      <button key={skill} onClick={() => addSkill(skill)}>+ {skill}</button>
                    ))}
                </div>
              </section>

              <section className="panel reveal">
                <h3>Projects</h3>
                <p className="hint">Projects raise your profile strength more than certificates.</p>
                <div className="project">
                  <b>PlaceQ, Campus Placement Portal</b>
                  <p>Role based placement platform for students, recruiters and TPOs with skill match score and application tracking.</p>
                  <div className="tags"><span>React</span><span>Node.js</span><span>MongoDB</span></div>
                </div>
                <div className="project">
                  <b>Study Planner App</b>
                  <p>Task and timetable planner with reminders, built for students during exam season.</p>
                  <div className="tags"><span>JavaScript</span><span>HTML/CSS</span></div>
                </div>
                <button className="btn ghost add-project" onClick={() => showToast("Add project form will open here in full version.")}>+ Add project</button>
              </section>
            </div>

            <div>
              <section className="panel reveal" id="resume" ref={resumeRef}>
                <h3>Resume</h3>
                <p className="hint">PDF only, maximum 2 MB. Recruiters download this exact file.</p>
                <div className="upload" onClick={() => fileInputRef.current.click()}>
                  <b>Upload resume</b>
                  <span>Click to choose a PDF<br />or drag and drop here</span>
                </div>
                <input type="file" ref={fileInputRef} accept=".pdf" hidden onChange={handleResume} />
                <div className={`file ${hasResume ? "show" : ""}`}>
                  <span>{resumeName}</span>
                  <button onClick={removeResume}>Remove</button>
                </div>
              </section>

              <section className="panel reveal">
                <h3>Profile checklist</h3>
                <p className="hint">Complete these to reach 100% and rank higher in recruiter search.</p>
                <div>
                  {checklist.map(([text, done, points]) => (
                    <div className="check" key={text}>
                      <div className={`tick ${done ? "" : "no"}`}>{done ? "✓" : "!"}</div>
                      {text}
                      <span>{done ? "Done" : points}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="panel reveal">
                <h3>Placement preferences</h3>
                <p className="hint">Used to filter drives shown on your dashboard.</p>
                <div className="form single">
                  <div className="field">
                    <label>Preferred role</label>
                    <select><option>Frontend Developer</option><option>Full Stack Developer</option><option>Software Engineer</option><option>Data Analyst</option></select>
                  </div>
                  <div className="field">
                    <label>Preferred location</label>
                    <select><option>Anywhere in India</option><option>Bangalore</option><option>Hyderabad</option><option>Remote</option><option>Jaipur</option></select>
                  </div>
                  <div className="field">
                    <label>Minimum package</label>
                    <select><option>₹4 LPA and above</option><option>₹6 LPA and above</option><option>₹8 LPA and above</option></select>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>

      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.text}</div>
    </div>
  );
}