import Banner from "../components/Banner/Banner";
import CategoryList from "../components/CategoryList/CategoryList";
import FeaturedJobs from "../components/FeauredJobs/FeaturedJobs";


const Home = () => {
    return (
        <div className="">
            <Banner></Banner>
            <CategoryList></CategoryList>
            <FeaturedJobs></FeaturedJobs>
            
        </div>
    );
};

export default Home;