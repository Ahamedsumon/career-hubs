import {useEffect, useState} from "react";
import Category from "../Category/Category";


const CategoryList = () => {

    const [categories, setCategories] = useState([])

    useEffect( () =>{
        fetch('categories.json')
        .then(res => res.json())
        .then(data => setCategories(data))
    },[])
    return (
        <div className="my-10">
            <h2 className="text-4xl text-center font-bold">Job Category List</h2>
            <p className="text-center my-7">Explore thousands of job opportunities with all the information you need. Its your future</p>

            <div className="flex justify-between gap-3 max-w-6xl mx-auto">
                {
                categories.map(category => <Category category={category} key={category.id}></Category>)
            }
            </div>
        </div>
    );
};

export default CategoryList;