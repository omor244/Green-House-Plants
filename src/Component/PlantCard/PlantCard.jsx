import { use } from "react";
import { Link } from "react-router";
import AuthContext from "../Context/AuthContext";
import Loading from "../Loading/Loading";



const PlantCard = ({ Plant }) => {
    const { loading } = use(AuthContext)
    
    if (loading) {
        return <Loading></Loading>
    }

    const { image, plantName, price, rating, plantId } = Plant
    return (
        <div className="card bg-base-100 hover:scale-105  shadow-sm">
            <figure>
                <img
                    className="h-64 w-full"
                    src={image}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="text-secondary text-2xl card-title">
                   {plantName}
                    
                </h2>
                <p className=" text-gray-600 hover:text-[#f9c29a] text-lg text-font-medium ">price: ${price} </p>
                <p className=" text-gray-600 hover:text-[#f9c29a] text-lg flex  font-medium items-center "> Rating:  <span >{rating}</span>  </p>
                <div className="card-actions justify-end">
                    <Link to={`/details/${plantId}`} className="badge badge-outline cursor-pointer  border-secondary text-secondary hover:bg-secondary hover:text-black">View Details</Link>
                    
                </div>
            </div>
        </div>
    );
};

export default PlantCard;