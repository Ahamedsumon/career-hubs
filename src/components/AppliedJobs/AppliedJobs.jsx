import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { getStoredJobApplication } from "../../utility/localStorage";
import AppliedJob from "../AppliedJob/AppliedJob";

const AppliedJobs = () => {
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [displayJobs, setDisplayJobs] = useState([]);
  const jobs = useLoaderData();

  const handleFilter = filter =>{
    if(filter === 'all'){
        setDisplayJobs(appliedJobs)
    }else if(filter === 'remote'){
        const remoteJobs = appliedJobs.filter(job => job.remote_or_onsite === 'Remote')
        setDisplayJobs(remoteJobs)
    }else if(filter === 'onsite'){
        const onsiteJobs = appliedJobs.filter(job => job.remote_or_onsite === 'Onsite')
        setDisplayJobs(onsiteJobs)
    }
  }

  useEffect(() => {
    const storedJobIds = getStoredJobApplication();
    if (jobs.length > 0) {
      // const jobsApplied = jobs.filter(job => storedJobIds.includes(job.id))
      const jobsApplied = [];
      for (const id of storedJobIds) {
        const job = jobs.find((job) => job.id === id);
        if (job) {
          jobsApplied.push(job);
        }
      }
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAppliedJobs(jobsApplied);
      setDisplayJobs(jobsApplied)
    }
  }, [jobs]);
  
  return (
    <div>
      <div className="flex  justify-between items-center  bg-[#7E90FE0D]">
        <div className="">
          <img className="absolute" src={"/public/images/bg1.png"} alt="" />
        </div>
        <div className="w-full text-center absolute top-16 p-23 bg-[#7E90FE0D]">
          <h2 className="text-3xl font-bold">Applied Jobs</h2>{" "}
        </div>
        <div>
          <img
            className="absolute right-0 top-0"
            src={"/public/images/bg2.png"}
            alt=""
          />
        </div>
      </div>
      <div className="mt-80 mb-20 max-w-6xl mx-auto">
        {/* Filter dropdown */}
        <div className="text-right mb-20 mr-5">
            <details className="dropdown ">
          <summary className="btn bg-gray-100 text-black border-none m-1 px-6">Filter</summary>
          <ul className="menu dropdown-content rounded-box z-1 w-25 shadow-sm white">
            <li onClick={() =>handleFilter('all')}>
              <a>All</a>
            </li>
            <li onClick={() => handleFilter('remote')}>
              <a>Remote</a>
            </li>
            <li onClick={() => handleFilter('onsite')}>
              <a>Onsite</a>
            </li>
          </ul>
        </details>
        </div>
        {displayJobs.map((job) => (
          <AppliedJob key={job.id} job={job}></AppliedJob>
        ))}
      </div>
    </div>
  );
};

export default AppliedJobs;
