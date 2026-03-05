import React from 'react';
const Banner = ({ inProgress = 0, resolved = 0 }) => {
    return (
        <div className='md:flex gap-10 w-11/12 mx-auto py-10'>
            {/* first card */}
            <div className='w-screen rounded-xl gradient-bg'>
                <div className='p-20  text-center items-center bg-image  my-5 '>
                    <h1 className='text-white font-bold text-2xl my-2'>In-Progress</h1>
                    <h1 className='font-bold text-5xl'>{inProgress}</h1>
                </div>
            </div>
            {/* second card */}
            <div className='w-screen gradient-bg-two rounded-xl'>
                <div className=' p-20 text-center items-center my-5 bg-image'>
                    <h1 className='text-white font-bold text-2xl my-2'>Resolved</h1>
                    <h1 className='font-bold text-5xl'>{resolved}</h1>
                </div>
            </div>
        </div>
    );
};

export default Banner;