const getStoredJobApplication = () =>{
    const storedJobApplication = localStorage.getItem('jobs-apply');
    if(storedJobApplication){
        return JSON.parse(storedJobApplication)
    }
    return [];
}


const saveJobApplicaton = id => {
    const saveJobs = getStoredJobApplication();
    const exists = saveJobs.find(jobId => jobId === id);
    if(!exists){
        saveJobs.push(id);
        localStorage.setItem('jobs-apply', JSON.stringify(saveJobs))
    }

}


export {getStoredJobApplication, saveJobApplicaton}



