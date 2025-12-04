

const Tripsection = ({ trip }) => {
   
    const { title, description} = trip
    return (
        <div className="">
             
            <h1 className="my-4 text-xl text-black font-bold">{title}</h1>
            <p className="font-medium  text-gray-600">{description}</p>
            
        </div>
    );
};

export default Tripsection;