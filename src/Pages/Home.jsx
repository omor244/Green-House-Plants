

import { Link, useLoaderData } from 'react-router';
import Banner from '../Component/Banner/Banner';
import PlantCard from '../Component/PlantCard/PlantCard';
import useHooks from '../Hooks/useHooks';
import Tripsection from '../Component/Tripsection/Tripsection';
import GreenExpert from '../Component/GreenExpert/GreenExpert';
import box from '../assets/pf-9ba901ab--HPSSub-BoxMonthly.jpg'
import HowToUse from '../Component/HowToManage/HowToUse';



const Home = () => {
    const { data } = useHooks()
    const tripdata = useLoaderData()

    
    
    
    
    const filterdata = [...data].filter(plant => plant.rating > 4.6)
    
   
    return (
        <div className='bg-base-300'>
            <Banner></Banner>


            <div className='my-14 w-10/12 mx-auto  p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'> 
               
                {
                    filterdata.map(plant => <PlantCard key={plant.plantId} Plant={plant}></PlantCard>)
                }

            </div>
                <div className='flex justify-end px-36'>
                    <Link to={'/plants'} className='btn bg-green-600 px-18 text-white py-5 text-lg'>See All</Link>
               </div>

            <div className='my-14 w-10/12 mx-auto '>
                <h1 className='text-4xl font-bold text-gray-700  text-center '>Plant Care Tips</h1>
                {
                    tripdata.data.map(trip => <Tripsection key={trip.id} trip={trip}></Tripsection>)
                }
            </div>
            <div>
                <HowToUse/>
             </div>
            <div className='mt-14 w-10/12 mx-auto   pb-11 '>
                <h1 className='text-4xl font-bold text-gray-700 py-5  text-center '>Meet Our Green Experts</h1>
                <GreenExpert></GreenExpert>
            </div>
            <div className='mt-14 w-full my-12 lg:mt-0  lg:flex items-center justify-center gap-16 py-10  mx-auto bg-[#00644b]   pb-11 '>
                 
                <div>
                    <img className='w-[600px] ' src={box} alt="" />
                </div>
                <div className='lg:mt-0 mt-4'>
                    <p className='text-4xl font-bold text-white/90 text-center mb-12'>Our House Plant Subscription Box is <br /> operated through</p>


                    <p className='text-4xl font-bold text-white/90 text-center'>To login or subscribe, please visit our <br /> specific subscription <br />box website.</p>

                   <p className='mx-auto text-center py-2 font-semibold  w-[400px] text-2xl mt-8 bg-amber-300'>www.planthouse.com</p>
                </div>
            </div> 




            </div>



       
    );
};

export default Home;