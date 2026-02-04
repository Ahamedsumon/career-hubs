

const Category = ({category}) => {

    const {logo, category_name, availability} = category

    return (
        <div className="bg-[#7E90FE0D] shadow-md rounded-md">
           <div className="p-4">
            <img src={logo} alt="" />
            <h3>{category_name}</h3>
            <p>{availability}</p>
            </div> 
        </div>
    );
};

export default Category;