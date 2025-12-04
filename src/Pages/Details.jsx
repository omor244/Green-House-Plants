import { useParams } from "react-router";
import useHooks from "../Hooks/useHooks";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";


const Details = () => {

    const { id } = useParams()

    const { data } = useHooks()
    const [plant, setplant] = useState({})


    useEffect(() => {

        const findedData = [...data].find(plant => plant.plantId == id) || {}

        setplant(findedData)

    }, [data, id])

    const hadnelonsubmite = (e) => {
        e.preventDefault()

        e.target.reset()

        toast.success('successfully done ')


    }

   

    const { image, plantName, price, rating, availableStock, description } = plant
    return (
        <div className="bg-base-300  py-10">
            <div className=" lg:flex items-center gap-8 p-5  ">
                <div>
                    <img className=" rounded lg:min-w-[800px] h-[900px] object-cover" src={image} alt="" />
                </div>
                <div>
                    <h1 className="text-5xl py-6 space-y-6  font-bold tracking-widest">{plantName}</h1>
                    <p className="text-gray-600 leading-8 text-lg hover:text-black">{description}</p>
                    <div className=" space-y-8 pt-10 items-center gap-14">
                        <p className=" text-xl font-medium hover:text-black text-gray-700"> price: <span> $ {price}</span></p>
                        <p className=" text-xl font-medium hover:text-black text-gray-700"> Rating:  <span > {rating}</span></p>
                        <p className=" text-xl font-medium hover:text-black text-gray-700"> Stock: <span>{availableStock}</span></p>
                    </div>


                    <div className="card  mt-12  bg-base-100 w-full  shrink-0 shadow-2xl">
                        <div  className="card-body">
                            <h2 className="text-center font-medium text-xl">Book Consultation</h2>
                            <form onSubmit={hadnelonsubmite}>
                                <fieldset className="fieldset">
                                    <label className="label">Name</label>
                                    <input required type="text" className="input w-full" placeholder="Name" />

                                    <label className="label">Email</label>
                                    <input required type="email" className="input w-full" placeholder="Email" />

                                    <button className="btn btn-neutral mt-4">Book Now</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



        </div>

    );
};

export default Details;