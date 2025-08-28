// import React from 'react'

// const H3 = () => {
//   return (
//     <div className='bg-black h-[42rem]'>
//         <h1 className='text-blue-600 text-center text-4xl font-bold pt-24 transition duration-700 ease-linear hover:text-red-500 hover:scale-110 '>BEST SERVICES</h1>
//          <div className='flex justify-evenly'>
//         <div className='bg-white h-[27rem] w-[21rem] rounded-xl my-10 hover:scale-110 transition duration-700'>
//             <h1 className='font-semibold text-center font-serif text-2xl bg-gray-100 py-7 rounded-lg hover:text-yellow-400'>BASIC</h1>
//             <div className='border border-gray-300'></div>
//              <h1 className='text-center mt-8 mb-2 text-gray-600'>$<span className='text-3xl hover:text-yellow-400'>20</span> / month</h1>
//               <div className='text-center leading-7 text-gray-500 tracking-wider'>
//              <p>Responsive Website</p>
//              <p>Free Name</p>
//              <p>Mobile Friendly</p>
//              <p>Webmail Free</p>
//              <p>Customer Support</p>
//                </div>
//                    <div className='border border-gray-300 mt-8  '></div>
//                    <div className='bg-gray-100 rounded-lg'>
//                <button className='text-white bg-green-700 py-2 px-4 rounded-lg my-7 ml-28'>Purchase</button>
//                   </div>
//         </div>
//         <div className='bg-white h-[27rem] w-[21rem] rounded-xl my-10 hover:scale-110 transition duration-500 '>
//             <h1 className='font-semibold hover:text-yellow-400 text-center font-serif text-2xl bg-gray-100 py-7 rounded-lg'>STANDARD</h1>
//             <div className='border border-gray-300'></div>
//              <h1 className='text-center mt-8 mb-2 text-gray-600'>$<span className='text-3xl hover:text-yellow-400'>40</span> / month</h1>
//               <div className='text-center leading-7 text-gray-500 tracking-wider'>
//              <p>Responsive Website</p>
//              <p>Free Name</p>
//              <p>Mobile Friendly</p>
//              <p>Webmail Free</p>
//              <p>Customer Support</p>
//                </div>
//                    <div className='border border-gray-300 mt-8  '></div>
//                    <div className='bg-gray-100 rounded-lg'>
//                <button className='text-white bg-green-700 py-2 px-4 rounded-lg my-7 ml-28'>Purchase</button>
//                   </div>
//         </div>
//         <div className='bg-white h-[27rem] w-[21rem] rounded-xl my-10 hover:scale-110 transition duration-500'>
//             <h1 className='font-semibold text-center font-serif text-2xl bg-gray-100 py-7 rounded-lg hover:text-yellow-400'>UNLIMITED</h1>
//             <div className='border border-gray-300'></div>
//              <h1 className='text-center mt-8 mb-2 text-gray-600'>$<span className='text-3xl hover:text-yellow-400'>60</span> / month</h1>
//               <div className='text-center leading-7 text-gray-500 tracking-wider'>
//              <p>Responsive Website</p>
//              <p>Free Name</p>
//              <p>Mobile Friendly</p>
//              <p>Webmail Free</p>
//              <p>Customer Support</p>
//                </div>
//                    <div className='border border-gray-300 mt-8  '></div>
//                    <div className='bg-gray-100 rounded-lg'>
//                <button className='text-white bg-green-700 py-2 px-4 rounded-lg my-7 ml-28'>Purchase</button>
//                   </div>
//         </div>
// </div>
//     </div>
//   )
// }
// export default H3



import React from 'react';

const H3 = () => {
  return (
    <div className="bg-black  px-4 py-14">
      {/* Section Title */}
      <h1 className="text-blue-600 text-center text-3xl sm:text-4xl font-bold mb-5 transition duration-700 ease-linear hover:text-red-500 hover:scale-110 pt-7">
        BEST SERVICES
      </h1>

      {/* Pricing Cards Container */}
      <div className="flex flex-col lg:flex-row flex-wrap justify-center items-center gap-8">
        {/* Card 1 */}
        <div className="bg-white rounded-xl w-[20rem] sm:w-[20rem] transition duration-700 hover:scale-110">
          <h1 className="font-semibold text-center font-serif text-xl sm:text-2xl bg-gray-100 py-6 rounded-t-lg hover:text-yellow-400 cursor-pointer">
            BASIC
          </h1>
          <div className="border border-gray-300"></div>
          <h1 className="text-center mt-8 mb-2 text-gray-600 text-base sm:text-lg">
            $<span className="text-2xl sm:text-3xl hover:text-yellow-400">20</span> / month
          </h1>
          <div className="text-center leading-7 text-gray-500 tracking-wider text-sm px-4">
            <p>Responsive Website</p>
            <p>Free Name</p>
            <p>Mobile Friendly</p>
            <p>Webmail Free</p>
            <p>Customer Support</p>
          </div>
          <div className="border border-gray-300 mt-8"></div>
          <div className="bg-gray-100 rounded-b-lg">
            <button className="text-white bg-green-700 py-2 px-4 rounded-lg my-6 mx-auto block">
              Purchase
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl w-[20rem] sm:w-[20rem] transition duration-700 hover:scale-110">
          <h1 className="font-semibold text-center font-serif text-xl sm:text-2xl bg-gray-100 py-6 rounded-t-lg hover:text-yellow-400 cursor-pointer">
            STANDARD
          </h1>
          <div className="border border-gray-300"></div>
          <h1 className="text-center mt-8 mb-2 text-gray-600 text-base sm:text-lg">
            $<span className="text-2xl sm:text-3xl hover:text-yellow-400">40</span> / month
          </h1>
          <div className="text-center leading-7 text-gray-500 tracking-wider text-sm px-4">
            <p>Responsive Website</p>
            <p>Free Name</p>
            <p>Mobile Friendly</p>
            <p>Webmail Free</p>
            <p>Customer Support</p>
          </div>
          <div className="border border-gray-300 mt-8"></div>
          <div className="bg-gray-100 rounded-b-lg">
            <button className="text-white bg-green-700 py-2 px-4 rounded-lg my-6 mx-auto block">
              Purchase
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl w-[20rem] sm:w-[20rem] transition duration-700 hover:scale-110">
          <h1 className="font-semibold text-center font-serif text-xl sm:text-2xl bg-gray-100 py-6 rounded-t-lg hover:text-yellow-400 cursor-pointer">
            UNLIMITED
          </h1>
          <div className="border border-gray-300"></div>
          <h1 className="text-center mt-8 mb-2 text-gray-600 text-base sm:text-lg">
            $<span className="text-2xl sm:text-3xl hover:text-yellow-400">60</span> / month
          </h1>
          <div className="text-center leading-7 text-gray-500 tracking-wider text-sm px-4">
            <p>Responsive Website</p>
            <p>Free Name</p>
            <p>Mobile Friendly</p>
            <p>Webmail Free</p>
            <p>Customer Support</p>
          </div>
          <div className="border border-gray-300 mt-8"></div>
          <div className="bg-gray-100 rounded-b-lg">
            <button className="text-white bg-green-700 py-2 px-4 rounded-lg my-6 mx-auto block">
              Purchase
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default H3;
