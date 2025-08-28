// import React from 'react'

// const H5 = () => {
//   return (
//     <div className='bg-blue-950 h-screen'>
//     <h1 className='text-white text-center text-4xl font-bold pt-20 animate-ping  '>CONTACT US</h1>
//     <div className='flex justify-center mt-10'>
//     <form action="">
//         <label htmlFor="" className='text-white italic font-serif'>User Name :</label><br />
//         <input type="text" name="" id="" placeholder='User Name...' className='w-[30rem] py-1 mt-1 mb-2 rounded pl-3 italic font-serif outline-none'/><br />
//         <label htmlFor="" className='text-white italic font-serif'>E-mail :</label><br />
//         <input type="email" name="" id="" placeholder='E-mail...' className='w-[30rem] py-1 mt-1 mb-2 rounded pl-3 italic font-serif outline-none'/><br />
//         <label htmlFor="" className='text-white italic font-serif'>Message :</label><br />
//         <textarea name="" id="" rows={5}   placeholder='Your Message...' className='w-[30rem] py-1 mt-1 mb-2 rounded pl-3 italic font-serif outline-none'></textarea><br />
//         <div className='flex gap-1'>
//         <button className='text-white bg-blue-600 py-2 px-3 italic font-serif rounded'>RESET</button>
//         <button className='text-white bg-red-600 py-2 px-3 italic font-serif rounded'>SUBMIT</button>
//         </div>
//     </form>
//     </div>
//     </div>
//   )
// }
// export default H5


import React from 'react';

const H5 = () => {
  return (
    <div className="bg-blue-950 min-h-screen py-16 px-4">
      {/* Title */}
      <h1 className="text-white text-center text-3xl sm:text-4xl font-bold mb-10 animate-pulse pt-10">
        CONTACT US
      </h1>

      {/* Form Container */}
      <div className="flex justify-center">
        <form className="w-full max-w-lg">
          {/* User Name */}
          <label className="text-white italic font-serif">User Name :</label>
          <input
            type="text"
            placeholder="User Name..."
            className="w-full py-2 mt-1 mb-4 rounded pl-3 italic font-serif outline-none"
          />

          {/* Email */}
          <label className="text-white italic font-serif">E-mail :</label>
          <input
            type="email"
            placeholder="E-mail..."
            className="w-full py-2 mt-1 mb-4 rounded pl-3 italic font-serif outline-none"
          />

          {/* Message */}
          <label className="text-white italic font-serif">Message :</label>
          <textarea
            rows={5}
            placeholder="Your Message..."
            className="w-full py-2 mt-1 mb-4 rounded pl-3 italic font-serif outline-none resize-none"
          />

          {/* Buttons */}
          <div className="flex gap-2 justify-start">
            <button
              type="reset"
              className="text-white bg-blue-600 py-2 px-4 italic font-serif rounded hover:bg-blue-700 transition"
            >
              RESET
            </button>
            <button
              type="submit"
              className="text-white bg-red-600 py-2 px-4 italic font-serif rounded hover:bg-red-700 transition"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default H5;
