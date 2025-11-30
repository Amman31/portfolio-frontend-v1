import './SkillComponent.css'

import { useEffect, useState } from "react";
import { serverIP } from "../config/config";
import Skill from '../interfaces/SkillsInterface';

const SkillComponent = ({ skillName, skillImage, color }: Skill) => {
    const [skillImageSource, setSkillImageSource] = useState('');

    useEffect(() => {
        let imageURL = '';
        async function imageDownload() {
            try {
                const imageResponse = await fetch(`${serverIP}/images/${skillImage}`);
                if (imageResponse.ok) {
                    const blob = await imageResponse.blob();
                    imageURL = URL.createObjectURL(blob);
                    setSkillImageSource(imageURL);
                } else {
                    console.log(`Failed to fetch image with ID ${skillImage}`);
                }
            } catch (error) {
                console.error(`Error fetching image with ID ${skillImage}:`, error);
            }
        }
        imageDownload();

        return () => {
            if (imageURL) {
                URL.revokeObjectURL(imageURL);
            }
        };
    }, [skillImage]);


    return (
        <div className="skill-component-root" style={{ background: `linear-gradient(220deg, ${color} 0%, rgba(0, 0, 0, 0.05) 100%)` }}>
            <div className="skillContainer-main">
                <p>{skillName}</p>
                <div className='skill-image-container'>
                    <img src={skillImageSource} alt="No image" />
                </div>
            </div>
        </div>
    )
}

export default SkillComponent

