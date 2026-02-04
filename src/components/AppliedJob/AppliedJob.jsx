

const AppliedJob = ({job}) => {
    const {logo, company_name, job_title, remote_or_onsite, location, job_type} = job
    return (
        <div className="flex justify-between items-center mb-3 shadow p-4 rounded-lg">
            <div className="flex items-center gap-3">
                <div className="bg-gray-100 py-10 px-2 max-w-30 rounded"><img src={logo} alt="" /></div>
                <div>
                    <h2 className="text-xl font-bold">{job_title}</h2>
                    <p className="font-bold text-gray-500">{company_name}</p>
                    <div className="flex gap-2">
                        <p className="border rounded-sm text-[#7E90FE] p-1">{remote_or_onsite}</p>
                        <p className="border rounded-sm text-[#7E90FE] p-1">{job_type}</p>
                    </div>
                    <p>{location}</p>
                </div>
            </div>
            <div>
                <button className="btn btn-primary">View Details</button>
            </div>
        </div>
    );
};

export default AppliedJob;