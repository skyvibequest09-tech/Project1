// import React from 'react'
// import { HiDesktopComputer } from "react-icons/hi";
// import { FaTrophy } from "react-icons/fa6";
// import { GrErase } from "react-icons/gr";
// const H2 = () => {
//   return (
//     <div className='bg-black h-screen '>
//      <h1 className='text-blue-600 text-center font-bold text-4xl pt-24 pb-24 animate-pulse'>ABOUT US</h1>
//      <div className='flex justify-around'>
//         <div>
//      <HiDesktopComputer  className='text-white text-7xl ml-20 animate-bounce'/>
//      <h1 className='text-white font-semibold text-2xl text-center'>Easy to Use</h1>
//      <p className='text-white w-56 text-center mt-2'>Lorem ipsum dolor sit amet consectetur adipiscing elit. Hic, consequater suscipit libero modi sapiente incident. </p>
//      </div>
//       <div>
//      <FaTrophy  className='text-white text-7xl ml-20 animate-bounce'/>
//      <h1 className='text-white font-semibold text-2xl text-center'>Awesom Design</h1>
//      <p className='text-white w-56 text-center mt-2'>Lorem ipsum dolor sit amet consectetur adipiscing elit. Hic, consequater suscipit libero modi sapiente incident. </p>
//      </div>
//        <div>
//       <GrErase  className='text-white text-7xl ml-20 animate-bounce'/>
//        <h1 className='text-white font-semibold text-2xl text-center'>East To Customize</h1>
//     <p className='text-white w-56  text-center mt-2'>Lorem ipsum dolor sit amet consectetur adipiscing elit. Hic, consequater suscipit libero modi sapiente incident.</p>
//       </div>
//     </div>
//     </div>
//   )
// }
// export default H2




import React from 'react';
import { HiDesktopComputer } from "react-icons/hi";
import { FaTrophy } from "react-icons/fa6";
import { GrErase } from "react-icons/gr";

const H2 = () => {
  return (
    <div className="bg-black   pt-20 sm:px-6 lg:px-12">
      {/* Title */}
      <h1 className="text-blue-600 text-center font-bold text-3xl sm:text-4xl md:text-5xl mb-12 animate-pulse pt-5">
        ABOUT US
      </h1>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12">
        
        {/* Card 1 */}
        <div className="max-w-xs text-center">
          <HiDesktopComputer className="text-white text-6xl sm:text-7xl mx-auto animate-bounce mb-4" />
          <h2 className="text-white font-semibold text-xl sm:text-2xl mb-2">Easy to Use</h2>
          <p className="text-white text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Hic, consequater suscipit libero modi sapiente incident.
          </p>
        </div>

        {/* Card 2 */}
        <div className="max-w-xs text-center">
          <FaTrophy className="text-white text-6xl sm:text-7xl mx-auto animate-bounce mb-4" />
          <h2 className="text-white font-semibold text-xl sm:text-2xl mb-2">Awesome Design</h2>
          <p className="text-white text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Hic, consequater suscipit libero modi sapiente incident.
          </p>
        </div>

        {/* Card 3 */}
        <div className="max-w-xs text-center">
          <GrErase className="text-white text-6xl sm:text-7xl mx-auto animate-bounce mb-4" />
          <h2 className="text-white font-semibold text-xl sm:text-2xl mb-2">Easy to Customize</h2>
          <p className="text-white text-sm sm:text-base">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Hic, consequater suscipit libero modi sapiente incident.
          </p>
        </div>
      </div>
    </div>
  );
};

export default H2;
