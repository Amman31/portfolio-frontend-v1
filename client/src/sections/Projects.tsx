import { useEffect, useState } from 'react';
import Axios from 'axios';
import { categories, languages } from '../staticData/selectionItems'
import Carousel from '../components/Carousel';
import Project from '../interfaces/ProjectsInterface';
import { serverIP } from '../config/config';
import './Projects.css';
import Selector from '../components/Selector';
import LanSelector from '../components/LanSelector';
import { IoClose } from "react-icons/io5";
import { Triangle } from 'react-loader-spinner'
import HeadingText from '../components/HeadingText';
import VideoPlayer from '../components/VideoPlayer';

function Projects() {
   const [category, setCategory] = useState('allcategories');
   const [language, setLanguage] = useState('alllanguages');
   const [allProjects, setAllProjects] = useState<Project[]>([]);
   const [imagePopup, setImagePopup] = useState(false);
   const [imgPopupSrc, setImagePopupSource] = useState('');
   const [descriptionPopup, setDescriptionPopup] = useState(false);
   const [descriptionPopupText, setDescriptionPopupText] = useState('');
   const [videoPopup, setVideoPopup] = useState(false);
   const [videoPopupSrc, setVideoPopupSource] = useState('');
   const [isLoading, setIsLoading] = useState(false);

   const closeImagePopup = () => {
      setImagePopup(false);
      document.body.style.overflow = 'auto';
   };

   const closeDescriptionPopup = () => {
      setDescriptionPopup(false);
      document.body.style.overflow = 'auto';
   };

   const closeVideoPopup = () => {
      setVideoPopup(false);
      document.body.style.overflow = 'auto';
   };



   useEffect(() => {
      const fetchDataFromServer = async () => {
         setIsLoading(true);
         try {
            const response = await Axios.get(`${serverIP}/myProjects/${category}/${language}`);
            if (response.status === 200) {
               const projects = await response.data;
               setIsLoading(false);
               setAllProjects(projects);

               sessionStorage.setItem(`${category}_${language}_projects`, JSON.stringify(projects));
            }
         }
         catch (error) {
            console.log(error);
            setIsLoading(false);
         }
         finally {
            setIsLoading(false);
         }
      };

      const checkSessionStorageForData = () => {
         const cachedData = sessionStorage.getItem(`${category}_${language}_projects`);
         if (cachedData) {
            setAllProjects(JSON.parse(cachedData));
         } else {
            fetchDataFromServer();
         }
      };

      checkSessionStorageForData();

   }, [category, language]);

   useEffect(() => {
      return () => {
         sessionStorage.clear();
      };
   }, []);

   return (
      <>
         {descriptionPopup && (
            <div className="descriptionPopup">
               <span className="closeButton" onClick={closeDescriptionPopup}><IoClose /></span>
               <div className='descriptionPopupTextBox'>
                  <p className='descriptionPopupTextClass'>{descriptionPopupText}</p>
               </div>
            </div>
         )}
         {imagePopup && (
            <div className="imagePopup">
               <span className="closeButton" onClick={closeImagePopup}><IoClose /></span>
               <img className="popupImage" src={imgPopupSrc} alt="No image found" />
            </div>
         )}
         {videoPopup && (
            <div className="videoPopup">
               <span className="closeButton" onClick={closeVideoPopup}><IoClose /></span>
               <VideoPlayer url={videoPopupSrc} />
            </div>
         )}
         <div id='projectsSection'>
            <div style={{ marginBottom: '80px', transform: 'scale(1.4)' }}>
               <HeadingText headingText='All_Projects' />
            </div>
            <div className="selectionRow">
               <Selector setSelectedItem={setCategory} itemsArray={categories} />
               <LanSelector setSelectedItem={setLanguage} itemsArray={languages} />
            </div>
            {isLoading ? (
               <div className='loaderProjects'>
                  <Triangle
                     visible={true}
                     height="100"
                     width="100"
                     color="#13bcff"
                     ariaLabel="triangle-loading"
                     wrapperStyle={{}}
                     wrapperClass=".loader"
                  />
               </div>
            ) : (allProjects.length === 0 ? <h3 style={{ marginBottom: '357px' }}>No projects to show</h3> : <Carousel projectData={allProjects} setImagePopup={setImagePopup} setImagePopupSource={setImagePopupSource} setDescriptionPopup={setDescriptionPopup} setDescriptionPopupText={setDescriptionPopupText} setVideoPopup={setVideoPopup} setVideoPopupSource={setVideoPopupSource} />)}
         </div>
      </>
   )
}

export default Projects
