import './TopProjectsCard.css'

import { useEffect, useState } from "react";
import { serverIP } from "../config/config";

interface Props {
    title: string;
    description: string;
    image: string;
    githubRepoLink: string;
    liveDemoLink: string;
    builtWith: string[];
    moreTextColor: string;
    builtWithColor: string;
    buttonColor: string;
    setDescriptionPopup: (trueFalse: boolean) => void;
    setDescriptionPopupText: (description: string) => void;
    setVideoPopup: (trueFalse: boolean) => void;
    setVideoPopupSource: (video: string) => void;
}

const TopProjectsCard = ({ title, description, image, githubRepoLink, buttonColor, moreTextColor, builtWithColor, liveDemoLink, builtWith, setDescriptionPopup, setDescriptionPopupText, setVideoPopup, setVideoPopupSource }: Props) => {
    const [imageSource, setImageSource] = useState('');
    const [widthScreen, setWidthScreen] = useState(0);
    const [chars, setChars] = useState(250);

    const openDescriptionPopup = (text: string) => {
        setDescriptionPopup(true);
        setDescriptionPopupText(text);
        document.body.style.overflow = 'hidden';
    };

    const openVideoPopup = (video: string) => {
        setVideoPopup(true);
        setVideoPopupSource(video);
        document.body.style.overflow = 'hidden';
    };

    useEffect(() => {
        let imageURL = '';
        async function imageDownload() {
            try {
                const imageResponse = await fetch(`${serverIP}/images/${image}`);
                if (imageResponse.ok) {
                    const blob = await imageResponse.blob();
                    imageURL = URL.createObjectURL(blob);
                    setImageSource(imageURL);
                } else {
                    console.log(`Failed to fetch image with ID ${image}`);
                }
            } catch (error) {
                console.error(`Error fetching image with ID ${image}:`, error);
            }
        }
        imageDownload();

        return () => {
            if (imageURL) {
                URL.revokeObjectURL(imageURL);
            }
        };
    }, [image]);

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

    useEffect(() => {
        if (widthScreen > 1100) {
            setChars(250);
        }
        else if (widthScreen > 820) {
            setChars(50);
        }
        else {
            setChars(40);
        }
    }, [widthScreen]);


    return (
        <div className='top-projects-card-root'>
            <div className="imageContainer-tp">
                <img className="titleImage-tp" src={imageSource} alt="No image found" />
            </div>
            <div className="textsContainer-tp">
                <div className='tp-first-row'>
                    <h2 className="titleText-tp">{title}</h2>
                    <div className="buttons-tp">
                        <button style={{ backgroundColor: buttonColor }} onClick={() => window.open(githubRepoLink, '_blank')}>CODE</button>
                        <button style={{ backgroundColor: buttonColor }} onClick={() => liveDemoLink.includes('https://youtu.be/') ? openVideoPopup(liveDemoLink) : window.open(liveDemoLink, '_blank')}>DEMO</button>
                    </div>
                </div>
                <div className="descriptionContainer-tp">
                    {description.length < chars ? <p>{description}</p> :
                        <p>{description.substring(0, chars)} <span className="moreText-tp" style={{ color: moreTextColor }}
                            onClick={() => openDescriptionPopup(description)}>...more</span></p>}
                </div>
                <ul className="builts-tp">
                    {builtWith.map(data => {
                        return <li style={{ backgroundColor: builtWithColor }} key={data}><p className="builtsText-tp">{data}</p></li>
                    })}
                </ul>
            </div>
        </div>
    )
}

export default TopProjectsCard
