import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Banner = () => {
    return (
        <div className="max-w-full h-[500px] mx-auto relative">
            <Swiper
                modules={[Pagination, Autoplay]}
                slidesPerView={1}
                autoplay={{ delay: 3000 }}
                pagination={{ clickable: true }}
                loop
                className="h-full"
            >
                <SwiperSlide className="h-full relative">
                    <img
                        src="https://i.ibb.co.com/Xfxx3dBH/lush-indoor-garden-decor-modern-home-1024x576.webp"
                        alt="Snake Plant"
                        className="w-full h-full object-cover"
                    />

                    {/* Overlay content */}
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center  items-center  p-10">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Bring Nature Home
                        </h1>
                        <p className="text-white font-medium mb-6 max-w-md">
                            Discover the joy of indoor gardening with our easy-care plants!
                        </p>
                        
                    </div>
                </SwiperSlide>

                <SwiperSlide className="h-full relative">
                    <img
                        src="https://i.ibb.co.com/SwqjD6fz/s2.webp"
                        alt="Monstera"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center p-10">
                        <h1 className="text-4xl md:text-5xl  font-bold text-white mb-4">
                            Breathe Fresh, Live Green
                        </h1>
                        <p className="text-white font-medium mb-6 max-w-md">
                            Purify your indoor air with our lush, low-maintenance plants.
                        </p>
                       
                    </div>
                </SwiperSlide>
                <SwiperSlide className="h-full relative">
                    <img
                        src="https://i.ibb.co.com/XxqVyHcy/IMG-4061-750x-heic.webp"
                        alt="Monstera"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center p-10">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Perfect Plants, Perfect Gifts
                        </h1>
                        <p className="text-white font-medium mb-6 max-w-md">
                            Add life and style to your home or surprise someone special.
                        </p>
                       
                    </div>
                </SwiperSlide>
       

            </Swiper>
        </div>


      
    );
};

export default Banner;