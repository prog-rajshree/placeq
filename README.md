# placeq
Description: Campus placement portal for students, recruiters and TPOs with skill match score and application tracking. Built with React.
# PlaceQ

Campus placement portal that connects students, recruiters and the Training and Placement Office (TPO) in one place. Students discover drives matched to their skills, recruiters shortlist candidates, and the TPO tracks placement progress across branches.

## Live Demo

Coming soon on Vercel.

## Features

### Student
- Dashboard with upcoming drives and application status
- Job listings with skill match score for every drive
- Apply and track applications in one place
- Profile with skills, projects, resume upload and profile strength
- Notices for drives, results and deadlines

### Recruiter
- Dashboard with hiring pipeline overview
- Post a job with live preview while typing
- Candidate list with search, filters and sorting by match score
- Detailed candidate profile view

### TPO
- Dashboard with placement statistics
- Manage drives and visiting companies
- Student records with placed and unplaced filters
- Placement reports, branch wise and company wise

## Tech Stack

- React with Vite
- React Router for role based routing
- Plain CSS with a custom design system, no UI library
- Deployed on Vercel

## Run Locally

```bash
git clone https://github.com/YOUR-USERNAME/placeq.git
cd placeq
npm install
npm run devThen open http://localhost:5173 in your browser.
Project Structurejavascriptsrc/
  pages/
    student/     Student dashboard, jobs, profile, applications, notices
    recruiter/   Recruiter dashboard, post job, candidates, candidate profile
    tpo/         TPO dashboard, drives, companies, students, reports
  styles/        Page wise CSS filesFuture Scope
Backend with Node.js, Express and MongoDBAuthentication with role based accessReal resume parsing and skill gap analysisEmail notifications for drive updates
