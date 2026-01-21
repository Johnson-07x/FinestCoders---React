import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <Link to={`/apply/${job.id}`}>
        <button>Apply</button>
      </Link>
    </div>
  );
}

export default JobCard;
