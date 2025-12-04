import React from 'react';
import { Link } from 'react-router';

const Errorpage = () => {
    return (


        <div className='flex flex-col items-center justify-center h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white text-center px-6'>
            <div className='max-w-md'>
                <h1 className="text-[120px] font-extrabold animate-bounce drop-shadow-lg">404</h1>
                <h2 className="text-3xl md:text-4xl font-bold mb-4"> Oops! Page Not Found</h2>
                <p className="text-lg opacity-90 mb-8">
                    The page you’re looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>

                <Link
                    to="/"
                    className="btn btn-wide bg-white text-purple-600 hover:bg-purple-700 hover:text-white font-semibold rounded-full shadow-md transition duration-300"
                >
                    Go Back Home
                </Link>

            </div>

        </div>
    );
};

export default Errorpage;