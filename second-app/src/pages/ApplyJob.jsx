import { useParams, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useState } from "react";

function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, applyJob } = useJobs();
  const job = jobs.find((j) => j.id === Number(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState(null);

  const submitHandler = (e) => {
    e.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    // You can handle resume upload here (e.g., send to backend or cloud storage)
    applyJob({ jobTitle: job.title, name, email, resume });

    alert("Application submitted");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Apply for {job.title}</h2>
      <form onSubmit={submitHandler}>
        <input
          required
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
        <input
          required
          placeholder="Email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          required
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResume(e.target.files[0])}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ApplyJob;
