import { useState, useEffect } from "react";
import HeadingText from "../components/HeadingText";
import { skillsList } from "../staticData/selectionItems";
import { serverIP } from '../config/config';
import Axios from 'axios';
import './Skills.css';
import Skill from "../interfaces/SkillsInterface";
import SkillComponent from "../components/SkillComponent";
import SelectionBar from "../components/SelectionBar";

const Skills = () => {
   const [skillCategory, setSkillCategory] = useState('languages');
   const [allSkills, setAllSkills] = useState<Skill[]>([]);
   const [selectorLeft, setSelectorLeft] = useState(0);
   const [widthScreen, setWidthScreen] = useState(0);

   useEffect(() => {
      const fetchDataFromServer = async () => {
         try {
            const responseS = await Axios.get(`${serverIP}/mySkills/${skillCategory}`);
            if (responseS.status === 200) {
               const projectsS = await responseS.data;
               setAllSkills(projectsS);
            }
         }
         catch (error) {
            console.log(error);
         }
      }
      fetchDataFromServer()
   }, [skillCategory])

   useEffect(() => {
      const handleResize = () => {
         const innerWidth = window.innerWidth;
         setWidthScreen(innerWidth);
      };

      window.addEventListener('resize', handleResize);

      handleResize();

      return () => {
         window.removeEventListener('resize', handleResize);
      };
   }, []);


   const handleItemClick = (value: number) => {
      setSkillCategory(skillsList[value].toLowerCase().replace(/\s/g, ''));
      if (widthScreen > 769) {
         setSelectorLeft(value * 150);
      }
      else if (widthScreen > 509) {
         setSelectorLeft(value * 100);
      }
      else {
         setSelectorLeft(value * 70);
      }
   };

   return (
      <div className="skills-root" style={{ zIndex: '999' }} id="skills">
         <div className="skill-glow-g"></div>
         <div className="skill-glow-b"></div>
         <div className="skill-glow-t"></div>
         <div style={{ marginBottom: '80px', transform: 'scale(1.4)', marginTop: '50px' }}>
            <HeadingText headingText="My_Skills" />
         </div>
         <div className="skills-main">
            <SelectionBar handleItemClick={handleItemClick} selectorLeft={selectorLeft} skillsList={skillsList} />
            <div className="skills-div">
               {allSkills.map((skilldata, index) => {
                  return <div className="each-skill-container" key={index} style={{ boxShadow: `0 0 10px ${skilldata.color}`, borderRadius: '10px', position: 'relative', border: `1px solid ${skilldata.color}` }}>
                     <SkillComponent key={index} color={skilldata.color} skillImage={skilldata.skillImage} skillName={skilldata.skillName} category={skilldata.category} _id={skilldata._id} />
                     <div style={{ position: 'absolute', width: '100%', height: '10%', background: skilldata.color, filter: 'blur(20px)' }}></div>
                  </div>
               })}
            </div>
         </div>
      </div>
   )
}

export default Skills
