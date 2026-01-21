import { createContext, useContext, useState } from "react";
import jobsData from "../data/jobs";

const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs] = useState(jobsData);
  const [applications, setApplications] = useState(
    JSON.parse(localStorage.getItem("applications")) || []
  );

  const applyJob = (application) => {
    const updated = [...applications, application];
    setApplications(updated);
    localStorage.setItem("applications", JSON.stringify(updated));
  };

  return (
    <JobContext.Provider value={{ jobs, applications, applyJob }}>
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => useContext(JobContext);
