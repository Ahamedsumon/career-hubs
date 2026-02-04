import {Link, useLoaderData, useParams} from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import {saveJobApplicaton} from "../../utility/localStorage";


const JobDetails = () => {
    const jobs = useLoaderData();
    const {id} = useParams()
    const idInt = parseInt(id)
    const job = jobs.find(job => job.id === idInt)
    const {job_description, job_responsibility
,educational_requirements, experiences, salary, job_title, contact_information
} = job
const handleApplyJob = () =>{
    saveJobApplicaton(idInt)
    toast('you have appplied successfully')
}
    return (
        <div className="">
            <div className="flex  justify-between items-center  bg-[#7E90FE0D]">
              <div className="">
                <img className="absolute" src={'/public/images/bg1.png'} alt="" /> 
              </div>
              <div className="w-full text-center absolute top-16 p-23 bg-[#7E90FE0D]"><h2 className="text-3xl font-bold">Job Details</h2> </div>
              <div>
                <img className="absolute right-0 top-0" src={'/public/images/bg2.png'} alt="" /> 
                </div> 
            </div>
            <div className="max-w-6xl mx-auto mt-70 mb-25">
            <div className="grid gap-4 md:grid-cols-4">
                <div className=" md:col-span-3">
                    <p><span className="font-bold">Job Description:</span> {job_description}</p>
                    <p className="my-5"><span className="font-bold">job Responsibility: </span>{job_responsibility}</p>
                    <h2 className="font-bold">Educational Requirements</h2>
                    <p className="my-5">{educational_requirements}</p>
                    <h2 className="font-bold">Experience</h2>
                    <p className="my-5">{experiences}</p>
                </div>
                <div className="">
                    <div className="bg-[#7E90FE1A] p-3 rounded-lg">
                        <h2 className="font-bold text-lg">Job Details</h2>
                        <hr className="text-gray-300 my-3" />
                        <p className="mb-2"><span className="font-bold">Salary:</span> {salary}</p>
                        <p><span className="font-bold">Job Title:</span> {job_title}</p>
                        <h2 className="mt-3 font-bold text-lg">Contact Information</h2>
                        <hr className="text-gray-300 my-3" />
                        <p><span className="font-bold">Phone:</span> {contact_information.phone}</p>
                        <p className="my-2"><span className="font-bold">Email:</span> {contact_information.email}</p>
                        <p><span className="font-bold">Address:</span> {contact_information.address}</p>
                        <p></p>
                    </div>
                    <div className="mt-5">
                        <Link to={'/applied'}><button onClick={handleApplyJob} className="btn bg-linear-to-r from-[#7E90FE] to-[#9873FF] border-none">Apply Now</button></Link>
                    </div>
                </div>
            </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default JobDetails;