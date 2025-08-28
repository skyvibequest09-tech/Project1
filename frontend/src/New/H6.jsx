// import React from 'react'
// import shopping from '../assets/shopping.jpg'
// import girls from '../assets/img2.jpg'
// import frty from '../assets/img3.jpg'
// import Musk from '../assets/Musk.jpg'
// import Lady from '../assets/Lady.jpg'
// import Director from '../assets/Director.jpg'
// const H6 = () => {
//   return (
//     <div className='bg-black pt-14'>

//       <div className='flex justify-around'>
//         <div className='pt-10'>
//       <h1 className='italic text-blue-600 text-3xl font-semibold'>LARAIB AMIR</h1>
//       <p className='text-white w-96 mt-2 text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, vel nesciunt eius optio deleniti, adipisci dolorem impedit, tempore nisi quod libero sapiente aut. Corporis et laudantium, dolore elit consequuntur eius dignissimos!
//       Incidunt officia ratione iusto! </p>
//       </div>
//       <div>
//          <h1 className='italic text-blue-600 text-3xl font-semibold pt-10'>CONTENT</h1>
//          <ul className='text-white  leading-7 mt-2 ml-10 font-semibold'>
//           <li className='ml-2'>Home</li>
//           <li>About Us</li>
//           <li className='ml-1'>Services</li>
//           <li>Our Team</li>
//           <li>Contact Us</li>
//          </ul>
//        </div>

//           <div className='flex flex-col pt-10'>
//          <div className='flex gap-3 mb-3 '>
//          <img src={shopping} alt="" className='h-28 w-28 border-2 border-solid border-white hover:scale-110 transition duration-700'/>
//          <img src={girls} alt=""className='h-28 w-28 border-2 border-solid border-white hover:scale-110 transition duration-700' />
//          <img src={frty} alt="" className='h-28 w-28 border-2 border-solid border-white hover:scale-110 transition duration-700'/> 
//           </div>

//           <div className='flex gap-3'>   
//          <img src={Musk} alt="" className='h-28 w-28 border-2 border-solid border-white hover:scale-110 transition duration-700'/>
//          <img src={Lady} alt=""className='h-28 w-28 border-2 border-solid border-white hover:scale-110 transition duration-700' />
//          <img src={Director} alt="" className='h-28 w-28 border-2 border-solid border-white hover:scale-110 transition duration-700'/>
//            </div> 
//           </div>

//          </div>

  
// <p className='text-white text-center pt-12 pb-9'>Copyright @ 2025 All Rights Reserved. Designed by <a href="#" className='text-blue-600 underline'>Laraib Amir</a></p>
//     </div>
//   )
// }

// export default H6



import React from 'react';
import shopping from '../assets/shopping.jpg';
import girls from '../assets/img2.jpg';
import frty from '../assets/img3.jpg';
import Musk from '../assets/Musk.jpg';
import Lady from '../assets/Lady.jpg';
import Director from '../assets/Director.jpg';

const H6 = () => {
  return (
    <div className="bg-black px-20 py-40">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* Left: About */}
        <div className="md:w-1/3">
          <h1 className="italic text-blue-600 text-2xl sm:text-3xl font-semibold pt-7">LARAIB AMIR</h1>
          <p className="text-white mt-2 text-justify leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, vel nesciunt eius optio
            deleniti, adipisci dolorem impedit, tempore nisi quod libero sapiente aut. Corporis et laudantium,
            dolore elit consequuntur eius dignissimos! Incidunt officia ratione iusto!
          </p>
        </div>

        {/* Center: Navigation */}
        <div className="md:w-1/4">
          <h1 className="italic text-blue-600 text-2xl sm:text-3xl font-semibold pt-7 text-center">CONTENT</h1>
          <ul className="text-white leading-7 text-center font-semibold">
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Our Team</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Right: Image Gallery */}
        <div className="md:w-1/3 pt-10">
          <div className="flex flex-wrap gap-3 justify-center md:justify-end">
            {[shopping, girls, frty, Musk, Lady, Director].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`gallery-${idx}`}
                className="h-24 w-24 sm:h-28 sm:w-28 border-2 border-white hover:scale-110 transition duration-700"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <p className="text-white text-center pt-12 pb-10 leading-relaxed text-sm sm:text-base">
        Copyright © 2025 All Rights Reserved.
        Designed by <a href="#" className="text-blue-600 underline">Laraib Amir</a>
      </p>
    </div>
  );
};

export default H6;
