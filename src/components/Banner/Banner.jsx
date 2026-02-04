const Banner = () => {
  return (
    <div className="bg-[#7E90FE0D]">
    <div className="  flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto">
      <div className="pl-2 text-center md:text-left">
        <h2 className="text-5xl font-bold ">
          One Step <br /> Closer To Your <br />
          <span className="text-[#7E90FE]">Dream Job</span>
        </h2>
        <p className="max-w-md my-4 text-sm">
          Explore thousands of job opportunities with all the information you
          need. Its your future. Come find it. Manage all your job application
          from start to finish.
        </p>
        <button className="btn bg-[#7E90FE] border-none">
          Get Started
        </button>
      </div>
      <div>
        <img src="./public/images/user.png" alt="" />
      </div>
    </div>
    </div>
  );
};

export default Banner;
