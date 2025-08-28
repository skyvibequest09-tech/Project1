// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/pagination';
// import 'swiper/css/navigation';
// import { Pagination, Autoplay, Navigation } from 'swiper/modules';
// import { motion } from 'framer-motion';
// import img1 from '../../public/frty.jpg'
// import img2 from '../../public/girls.jpg'
// import img3 from  '../../public/pics copy.jpeg'

 
// const Img = () => {
//   return (
//     <div className="relative w-full h-screen">
//       <Swiper
//         modules={[Pagination, Autoplay, Navigation]}
//         pagination={{ clickable: true }}
//         navigation
//         autoplay={{ delay: 3000 }}
//         loop={true}
//         className="h-full"
//       >
//         <SwiperSlide>
//           <img src="/frty.jpg" className="w-full h-screen object-cover" alt="Slide 1" />

//         </SwiperSlide>
//         <SwiperSlide>
//           <img src="/girls.jpg" className="w-full h-screen object-cover" alt="Slide 2  " />
//         </SwiperSlide>
//         <SwiperSlide>
//           <img src="/pics copy.jpeg" className="w-full h-screen object-cover" alt="Slide 3" />
//         </SwiperSlide>
//       </Swiper>

//       <motion.div
//         className="absolute bottom-20 w-full text-center text-white z-10"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         <h1 className="text-2xl sm:text-4xl font-bold">Khizar Shahal Technical</h1>
//         <p className="text-xs sm:text-sm mt-2">Please Like, Share & Subscribe</p>
//       </motion.div>
//     </div>
//   );
// };

// export default Img;



import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';

// Use correct image imports
import img1 from '../../public/frty.jpg';
import img2 from '../../public/girls.jpg';
import img3 from '../../public/pics copy.jpeg';

const Img = () => {
  return (
    <div className="relative w-full h-screen">
      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        className="h-full"
      >
        <SwiperSlide>
          <img
            src={img1}
            className="w-full h-[100vh] pt-16 object-cover"
            alt="Slide 1"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={img2}
            className="w-full h-[100vh] pt-16 object-cover"
            alt="Slide 2"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={img3}
            className="w-full h-[130vh] pt-16 object-cover"
            alt="Slide 3"
          />
        </SwiperSlide>
      </Swiper>

      {/* Animated overlay text */}
      <motion.div
        className="absolute bottom-16 sm:bottom-20 w-full text-center text-white z-10 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-xl sm:text-3xl md:text-4xl font-bold">
          Khizar Shahal Technical
        </h1>
        <p className="text-xs sm:text-sm md:text-base mt-2">
          Please Like, Share & Subscribe
        </p>
      </motion.div>
    </div>
  );
};

export default Img;

