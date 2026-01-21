import { useJobs } from "../context/JobContext";

function Applications() {
  const { applications } = useJobs();

  return (
    <div className="container">
      <h2>Applications</h2>
      {applications.map((app, index) => (
        <div className="card" key={index}>
          <h3>{app.jobTitle}</h3>
          <p>{app.name}</p>
          <p>{app.email}</p>
        </div>
      ))}
    </div>
  );
}

export default Applications;
