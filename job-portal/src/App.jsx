
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [search, setSearch] = useState("");

  const [applicantName, setApplicantName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedJob, setSelectedJob] = useState("");

  const loadJobs = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/jobs");
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.log("Jobs loading failed", error);
    }
  };

  const loadApplications = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/applications");
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.log("Applications loading failed", error);
    }
  };

  useEffect(() => {
    loadJobs();
    loadApplications();
  }, []);

  const addJob = async () => {
    if (!title.trim() || !company.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, company }),
      });

      if (response.ok) {
        setTitle("");
        setCompany("");
        loadJobs();
        alert("Job Added Successfully");
      } else {
        alert("Failed to add job");
      }
    } catch (error) {
      alert("Backend connection failed");
    }
  };

  const editJob = async (job) => {
    const newTitle = prompt("Enter new job title", job.title);
    if (newTitle === null) return;

    const newCompany = prompt("Enter new company name", job.company);
    if (newCompany === null) return;

    try {
      const response = await fetch(
        `http://localhost:8080/api/jobs/${job.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: newTitle,
            company: newCompany,
          }),
        }
      );

      if (response.ok) {
        loadJobs();
        alert("Job Updated Successfully");
      } else {
        alert("Failed to update job");
      }
    } catch (error) {
      alert("Edit failed");
    }
  };

  const deleteJob = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/jobs/${id}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        loadJobs();
      } else {
        alert("Delete failed");
      }
    } catch (error) {
      alert("Delete failed");
    }
  };

  const applyForJob = async () => {
    if (!applicantName.trim() || !email.trim() || !selectedJob) {
      alert("Please fill all application fields");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:8080/api/applications",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            applicantName,
            email,
            jobTitle: selectedJob,
          }),
        }
      );

      if (response.ok) {
        setApplicantName("");
        setEmail("");
        setSelectedJob("");
        loadApplications();
        alert("Application Submitted Successfully");
      } else {
        alert("Application failed");
      }
    } catch (error) {
      alert("Application failed");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/applications/${id}?status=${encodeURIComponent(status)}`,
        { method: "PUT" }
      );

      if (response.ok) {
        loadApplications();
      } else {
        alert("Status update failed");
      }
    } catch (error) {
      alert("Status update failed");
    }
  };

  // Delete Application Function
  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/applications/${id}`,
        { method: "DELETE" }
      );

      if (response.ok) {
        loadApplications();
        alert("Application Deleted Successfully");
      } else {
        alert("Delete failed");
      }
    } catch (error) {
      alert("Delete failed");
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Job Portal</h1>
      <h2>Find Your Dream Job</h2>

      <div className="form-box">
        <input
          placeholder="Enter Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Enter Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <button onClick={addJob}>Add Job</button>
      </div>

      <div className="jobs-section">
        <h2>Available Jobs</h2>

        <input
          placeholder="Search Job or Company"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredJobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <button onClick={() => editJob(job)}>Edit</button>
            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </div>
        ))}
      </div>

      <div className="form-box">
        <h2>Apply for Job</h2>

        <input
          placeholder="Applicant Name"
          value={applicantName}
          onChange={(e) => setApplicantName(e.target.value)}
        />

        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          value={selectedJob}
          onChange={(e) => setSelectedJob(e.target.value)}
        >
          <option value="">Select Job</option>

          {jobs.map((job) => (
            <option key={job.id} value={job.title}>
              {job.title} - {job.company}
            </option>
          ))}
        </select>

        <button onClick={applyForJob}>Apply Now</button>
      </div>

      <div className="jobs-section">
        <h2>Application Status</h2>

        {applications.length === 0 ? (
          <p>No Applications Yet</p>
        ) : (
          applications.map((application) => (
            <div className="job-card" key={application.id}>
              <h3>{application.applicantName}</h3>
              <p>{application.email}</p>
              <p>Job: {application.jobTitle}</p>
              <p>Current Status: {application.status}</p>

              <select
                value={application.status || "Applied"}
                onChange={(e) =>
                  updateStatus(application.id, e.target.value)
                }
              >
                <option value="Applied">Applied</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

              <button
                onClick={() => deleteApplication(application.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
