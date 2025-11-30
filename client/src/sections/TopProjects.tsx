import './TopProjects.css'
import { useState, useEffect } from 'react';
import Project from '../interfaces/ProjectsInterface';
import TopProjectsCard from '../components/TopProjectsCard';
import { IoClose } from "react-icons/io5";
import VideoPlayer from '../components/VideoPlayer';
import Axios from 'axios';
import { serverIP } from '../config/config';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import HeadingText from '../components/HeadingText';

interface Props {
    progress: number
}

const TopProjects = ({ progress }: Props) => {
    const [allTopProjects, setAllTopProjects] = useState<Project[]>([]);
    const [descriptionPopup, setDescriptionPopup] = useState(false);
    const [descriptionPopupText, setDescriptionPopupText] = useState('');
    const [videoPopup, setVideoPopup] = useState(false);
    const [videoPopupSrc, setVideoPopupSource] = useState('');

    const [backgroundColor, setBackgroundColor] = useState('radial-gradient(circle, rgb(0, 101, 88) 0%, rgb(0, 25, 22) 100%)');
    const [buttonColor, setButtonColor] = useState('rgb(0, 139, 91)');

    const closeDescriptionPopup = () => {
        setDescriptionPopup(false);
        document.body.style.overflow = 'auto';
    };

    const closeVideoPopup = () => {
        setVideoPopup(false);
        document.body.style.overflow = 'auto';
    };

    const handleSlideChange = (swiper: any) => {
        const activeIndex = swiper.activeIndex;

        const colors = ['radial-gradient(circle, rgb(0, 101, 88) 0%, rgb(0, 25, 22) 100%)',
            'radial-gradient(circle, rgb(96, 0, 101) 0%, rgb(25, 0, 25) 100%)',
            'radial-gradient(circle, rgb(0, 42, 101) 0%, rgb(3, 0, 25) 100%)',
            'radial-gradient(circle, rgb(101, 19, 0) 0%, rgb(25, 5, 0) 100%)'];

        const buttonColors = ['rgb(0, 139, 91)', 'rgb(139, 0, 139)', 'rgb(0, 44, 139)', 'rgb(139, 56, 0)']
        setBackgroundColor(colors[activeIndex % colors.length]);
        setButtonColor(buttonColors[activeIndex % buttonColors.length]);
    };

    useEffect(() => {
        async function getTopProjects() {
            try {
                const responseP = await Axios.get(`${serverIP}/api/topProjects`);
                if (responseP.status === 200) {
                    const projectsP = await responseP.data;
                    setAllTopProjects(projectsP);
                }
            }
            catch (error) {
                console.log(error);
            }
            finally {
            }
        }
        getTopProjects();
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
            {videoPopup && (
                <div className="videoPopup">
                    <span className="closeButton" onClick={closeVideoPopup}><IoClose /></span>
                    <VideoPlayer url={videoPopupSrc} />
                </div>
            )}
            <div className='top-projects-root' style={{ background: backgroundColor, filter: `brightness(${progress < 100 ? 0.3 : 1.1})` }} >
                <div style={{ display: 'flex', width: '100%', justifyContent: 'center', transform: 'scale(1.4)', marginBottom: '60px', marginTop: '50px' }}>
                    <HeadingText headingText='My_Top_Projects' />
                </div>
                <div className="top-projects-main">
                    <Swiper onSlideChange={(swiper) => handleSlideChange(swiper)} navigation={allTopProjects.length > 1} pagination={{ dynamicBullets: true }} modules={[Navigation, Pagination]} className="mySwiperT">
                        <div className="top-projects-div">
                            {allTopProjects.map((data2, index) => {
                                return <SwiperSlide key={index}>
                                    <div className="top-projects-card-div">
                                        < TopProjectsCard
                                            builtWith={data2.builtWith}
                                            description={data2.description}
                                            githubRepoLink={data2.githubRepoLink}
                                            buttonColor={buttonColor}
                                            image={data2.image}
                                            builtWithColor={buttonColor}
                                            moreTextColor={buttonColor}
                                            liveDemoLink={data2.liveDemoLink}
                                            setDescriptionPopup={setDescriptionPopup}
                                            setDescriptionPopupText={setDescriptionPopupText}
                                            setVideoPopup={setVideoPopup}
                                            setVideoPopupSource={setVideoPopupSource}
                                            title={data2.title}
                                        />
                                    </div>
                                </SwiperSlide>
                            })}
                        </div>
                    </Swiper>
                </div>
            </div >
        </>
    )
}

export default TopProjects
