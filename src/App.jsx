import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/global.css";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/student/StudentDashboard";
import Jobs from "./pages/student/Jobs";
import Profile from "./pages/student/Profile";
import Applications from "./pages/student/Applications";
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import CandidateProfile from "./pages/recruiter/CandidateProfile";
import TpoDashboard from "./pages/tpo/TpoDashboard";
import PostJob from "./pages/recruiter/PostJob";
import Candidates from "./pages/recruiter/Candidates";
import StudentNotices from "./pages/student/StudentNotices";
import TpoDrives from "./pages/tpo/TpoDrives";
import TpoCompanies from "./pages/tpo/TpoCompanies";
import TpoStudents from "./pages/tpo/TpoStudents";
import TpoReports from "./pages/tpo/TpoReports";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/jobs" element={<Jobs />} />
        <Route path="/student/profile" element={<Profile />} />
        <Route path="/student/applications" element={<Applications />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
        <Route path="/recruiter/candidate" element={<CandidateProfile />} />
        <Route path="/tpo" element={<TpoDashboard />} />
        <Route path="/recruiter/post-job" element={<PostJob />} />
        <Route path="/recruiter/candidates" element={<Candidates />} />
        <Route path="/student/notices" element={<StudentNotices />} />
        <Route path="/tpo/drives" element={<TpoDrives />} />
        <Route path="/tpo/companies" element={<TpoCompanies />} />
        <Route path="/tpo/students" element={<TpoStudents />} />
        <Route path="/tpo/reports" element={<TpoReports />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
