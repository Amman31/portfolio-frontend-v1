import { useEffect, useState } from "react";
import { serverIP } from "../config/config";
import './Card.css'

interface Props {
   title: string;
   description: string;
   image: string;
   githubRepoLink: string;
   liveDemoLink: string;
   builtWith: string[];
   bodyColor: string;
   moreTextColor: string;
   buttonColor: string;
   builtWithColor: string;
   borderColor: string;
   setImagePopup: (trueFalse: boolean) => void;
   setImagePopupSource: (image: string) => void;
   setDescriptionPopup: (trueFalse: boolean) => void;
   setDescriptionPopupText: (description: string) => void;
   setVideoPopup: (trueFalse: boolean) => void;
   setVideoPopupSource: (video: string) => void;
}

const Card = ({ title, description, image, githubRepoLink, liveDemoLink, builtWith, bodyColor, moreTextColor, buttonColor, builtWithColor, borderColor, setImagePopup, setImagePopupSource, setDescriptionPopup, setDescriptionPopupText, setVideoPopup, setVideoPopupSource }: Props) => {
   const [imageSource, setImageSource] = useState('');

   const openImagePopup = (image: string) => {
      setImagePopup(true);
      setImagePopupSource(image);
      document.body.style.overflow = 'hidden';
   };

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

   return (
      <>
         <div className="cardf" style={{ background: `${borderColor}` }}>
            <div className="content" style={{ background: `${bodyColor}` }}>
               <div className="imageContainer">
                  <span className="hoverText">Click to see full image</span>
                  <img className="titleImage" src={imageSource} alt="No image found" onClick={() => openImagePopup(imageSource)} />
               </div>
               <div className="textsContainer">
                  <h2 className="titleText" style={{ color: `${moreTextColor}` }}>{title}</h2>
                  <div className="descriptionContainer">
                     {description.length < 90 ? <p>{description}</p> :
                        <p>{description.substring(0, 90)} <span className="moreText" style={{ color: `${moreTextColor}` }}
                           onClick={() => openDescriptionPopup(description)}>...more</span></p>}
                  </div>
                  <ul className="builts">
                     {builtWith.map(data => {
                        return <li key={data} style={{ backgroundColor: `${builtWithColor}` }}><p className="builtsText">{data}</p></li>
                     })}
                  </ul>
                  <div className="buttons">
                     <button onClick={() => window.open(githubRepoLink, '_blank')} style={{ background: `${buttonColor}` }}>Code</button>
                     <button onClick={() => liveDemoLink.includes('https://youtu.be/') ? openVideoPopup(liveDemoLink) : window.open(liveDemoLink, '_blank')} style={{ background: `${buttonColor}` }}>Demo</button>
                  </div>
               </div>
            </div>
         </div>


         <div className="cardf" style={{ background: `${borderColor}` }}>
            <div className="content" style={{ background: `${bodyColor}` }}>
            </div>
         </div>
      </>
   )
}

export default Card
