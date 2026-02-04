import {Link} from "react-router-dom";


const Job = ({job}) => {
    const {id, logo, job_title, company_name, remote_or_onsite, job_type, location, salary} = job
    return (
        <div className=" shadow-sm rounded-lg p-5">
  <figure className="pl-7">
    <img className=""
      src={logo}
      alt="job site logo" />
  </figure>
  <div className="card-body">
    <h2 className="card-title font-bold text-[#474747]">{job_title}</h2>
    <p className="text-gray-500 font-semibold">{company_name}</p>
    <div className="flex gap-2 max-w-9/12">
      <p className="border p-1 rounded-sm text-[#7E90FE] font-semibold">{remote_or_onsite}</p>
      <p className="border p-1 rounded-sm text-[#7E90FE] font-semibold">{job_type}</p>
    </div>
    {/* <p><span>{location}</span> <span>Salary: {salary}</span></p> */}
    <div className="flex flex-col md:flex-row gap-2 md:max-w-6/12 font-semibold text-gray-500">
      <p>{location}</p>
      <p>Salary: {salary}</p>
    </div>
    <div className="card-actions">
      <Link to={`/jobDetails/${id}`}><button  className="btn btn-primary">View Details</button></Link>
    </div>
  </div>
</div>
    );
};

export default Job;