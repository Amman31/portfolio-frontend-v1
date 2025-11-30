import { bodyColor, borderColor, moreTextColor, builtWithColor, buttonColor } from '../staticData/ProjectColors'
import Project from '../interfaces/ProjectsInterface';
import Card from './Card';
import './Carousel.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useEffect, useState } from 'react';

interface ProjectsArray {
   projectData: Project[];
   setImagePopup: (trueFalse: boolean) => void;
   setImagePopupSource: (image: string) => void;
   setDescriptionPopup: (trueFalse: boolean) => void;
   setDescriptionPopupText: (image: string) => void;
   setVideoPopup: (trueFalse: boolean) => void;
   setVideoPopupSource: (video: string) => void;
}

function Carousel({ projectData, setImagePopup, setImagePopupSource, setDescriptionPopup, setDescriptionPopupText, setVideoPopup, setVideoPopupSource }: ProjectsArray) {

   const [width, setWidth] = useState(window.innerWidth);

   useEffect(() => {
      const resizing = () => {
         setWidth(window.innerWidth);
      }

      window.addEventListener('resize', resizing);

      return () => {
         window.removeEventListener('resize', resizing);
      };
   }, []);

   const setProjectNumber = () => {
      if (width > 1530) {
         return 4;
      } else if (width > 1140) {
         return 3;
      } else if (width > 850) {
         return 2;
      } else {
         return 1;
      }
   }

   return (
      <div className='mainSwiper'>
         <div className='swiper-button-prev'></div>
         <Swiper
            slidesPerView={setProjectNumber()}
            spaceBetween={1}
            centeredSlides={projectData.length < 3 ? true : false}
            pagination={{ dynamicBullets: true }}
            autoplay={{ pauseOnMouseEnter: true, delay: 90000 }}
            navigation={{
               nextEl: '.swiper-button-next',
               prevEl: '.swiper-button-prev'
            }}
            modules={[Pagination, Navigation, Autoplay]}
            className="swiper">
            <div className='carouselDiv'>
               {
                  projectData.map((data, index) => {
                     const colorIndex = index % bodyColor.length;
                     return <SwiperSlide key={index} className='swiper-slide'>
                        <div className='cardDiv'>
                           <Card title={data.title}
                              description={data.description}
                              liveDemoLink={data.liveDemoLink}
                              githubRepoLink={data.githubRepoLink}
                              image={data.image}
                              builtWith={data.builtWith}
                              bodyColor={bodyColor[colorIndex]}
                              borderColor={borderColor[colorIndex]}
                              moreTextColor={moreTextColor[colorIndex]}
                              builtWithColor={builtWithColor[colorIndex]}
                              buttonColor={buttonColor[colorIndex]}
                              setImagePopup={setImagePopup}
                              setImagePopupSource={setImagePopupSource}
                              setDescriptionPopup={setDescriptionPopup}
                              setDescriptionPopupText={setDescriptionPopupText}
                              setVideoPopup={setVideoPopup}
                              setVideoPopupSource={setVideoPopupSource} />
                        </div>
                     </SwiperSlide>
                  })
               }
            </div>
         </Swiper>
         <div className='swiper-button-next'></div>
      </div>
   );
}

export default Carousel;