// import React from 'react'
// import Musk from '../assets/Musk.jpg'
// import Lady from '../assets/Lady.jpg'
// import Director from '../assets/Director.jpg'
// import { FaCamera } from "react-icons/fa6";
// import { IoDocuments } from "react-icons/io5";
// import { BiSolidMessageRounded } from "react-icons/bi";
// const H4 = () => {
//   return (
//     <div className='bg-black h-screen'>
//       <h1 className='text-blue-600  text-center text-4xl font-bold pb-9 pt-24 animate-pulse'>OUR TEAM</h1>

//        <div className='flex justify-evenly '>
//         <div className='flex flex-col items-center'>
//        <img src={Musk} alt="" className='h-28 w-28 rounded-full border-4 border-double  ' />
//          <h1 className='text-white pt-7 font-semibold text-2xl '>ELON MUSK</h1>
//     <h2 className='text-blue-400   font-semibold text-xl  my-1 '>CEO & Founder</h2>
//     <h2 className='text-yellow-500  font-semibold text-lg'>Web Developer & Programmer</h2>

//     <div className='flex gap-4 mt-3 '>
//     <FaCamera className='text-white text-3xl'/>
//     <IoDocuments className='text-white text-3xl'/>
//    <BiSolidMessageRounded  className='text-white text-3xl'/>
//    </div>
//    </div>


//       <div className='flex flex-col items-center'>
//       <img src={Lady} alt=""className='h-32 w-32 rounded-full border-4 border-double hover:scale-125 transition duration-700' />

//       <h1 className='text-white pt-3 font-semibold text-2xl '>RAMZAY ALYA</h1>
//       <h1  className='text-blue-400   font-semibold text-xl my-1'>VCEO & Planner</h1>
//       <h1 className='text-yellow-500  font-semibold text-lg '>IT Expert</h1>

//        <div className='flex gap-4 mt-3 '>
//     <FaCamera className='text-white text-3xl'/>
//     <IoDocuments className='text-white text-3xl'/>
//    <BiSolidMessageRounded  className='text-white text-3xl'/>
//    </div>
//     </div>


//        <div className='flex flex-col items-center'>
//        <img src={Director} alt="" className='h-28 w-28 rounded-full border-4 border-double'/>
//              <h1 className='text-white pt-7 font-semibold text-2xl '>JANIFER OKLA</h1>
//       <h1  className='text-blue-400   font-semibold text-xl my-1'>Managing Director</h1>
//       <h1 className='text-yellow-500  font-semibold text-lg '>Web Designer</h1>
//        <div className='flex gap-4 mt-3 '>
//     <FaCamera className='text-white text-3xl'/>
//     <IoDocuments className='text-white text-3xl'/>
//    <BiSolidMessageRounded  className='text-white text-3xl'/>
//    </div>
//    </div>
//     </div>
//     </div>
//   )
// }

// export default H4



import React from 'react';
import Musk from '../assets/Musk.jpg';
import Lady from '../assets/Lady.jpg';
import Director from '../assets/Director.jpg';
import { FaCamera } from "react-icons/fa6";
import { IoDocuments } from "react-icons/io5";
import { BiSolidMessageRounded } from "react-icons/bi";

const H4 = () => {
  return (
    <div className="bg-black min-h-screen py-16 px-4">
      {/* Heading */}
      <h1 className="text-blue-600 text-center text-3xl sm:text-4xl font-bold pb-12 animate-pulse pt-8">
        OUR TEAM
      </h1>

      {/* Team Members Container */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-y-10 gap-x-16">
        
        {/* Member 1 */}
        <div className="flex flex-col items-center text-center">
          <img
            src={Musk}
            alt="Elon Musk"
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-full border-4 border-double hover:scale-110 transition duration-500"
          />
          <h1 className="text-white pt-5 font-semibold text-xl sm:text-2xl" id='name'>ELON MUSK</h1>
          <h2 className="text-blue-400 font-semibold text-lg sm:text-xl my-1">CEO & Founder</h2>
          <h2 className="text-yellow-500 font-semibold text-base sm:text-lg" id='designation'>Web Developer & Programmer</h2>
          <div className="flex gap-4 mt-3">
            <FaCamera className="text-white text-2xl sm:text-3xl" />
            <IoDocuments className="text-white text-2xl sm:text-3xl" />
            <BiSolidMessageRounded className="text-white text-2xl sm:text-3xl" />
          </div>
        </div>

        {/* Member 2 */}
        <div className="flex flex-col items-center text-center">
          <img
            src={Lady}
            alt="Ramzay Alya"
            className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border-4 border-double hover:scale-110 transition duration-700"
          />
          <h1 className="text-white pt-4 font-semibold text-xl sm:text-2xl" id='name'>RAMZAY ALYA</h1>
          <h2 className="text-blue-400 font-semibold text-lg sm:text-xl my-1">VCEO & Planner</h2>
          <h2 className="text-yellow-500 font-semibold text-base sm:text-lg" id='designation'>IT Expert</h2>
          <div className="flex gap-4 mt-3">
            <FaCamera className="text-white text-2xl sm:text-3xl" />
            <IoDocuments className="text-white text-2xl sm:text-3xl" />
            <BiSolidMessageRounded className="text-white text-2xl sm:text-3xl" />
          </div>
        </div>

        {/* Member 3 */}
        <div className="flex flex-col items-center text-center">
          <img
            src={Director}
            alt="Janifer Okla"
            className="h-24 w-24 sm:h-28 sm:w-28 rounded-full border-4 border-double hover:scale-110 transition duration-500"
          />
          <h1 className="text-white pt-5 font-semibold text-xl sm:text-2xl" id='name'>JANIFER OKLA</h1>
          <h2 className="text-blue-400 font-semibold text-lg sm:text-xl my-1">Managing Director</h2>
          <h2 className="text-yellow-500 font-semibold text-base sm:text-lg" id='designation'>Web Designer</h2>
          <div className="flex gap-4 mt-3">
            <FaCamera className="text-white text-2xl sm:text-3xl" />
            <IoDocuments className="text-white text-2xl sm:text-3xl" />
            <BiSolidMessageRounded className="text-white text-2xl sm:text-3xl" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default H4;
