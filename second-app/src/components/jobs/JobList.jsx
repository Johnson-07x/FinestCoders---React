import JobCard from "./JobCard";
import { useJobs } from "../../context/JobContext";

function JobList() {
  const { jobs } = useJobs();

  return (
    <div className="grid">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}

export default JobList;
