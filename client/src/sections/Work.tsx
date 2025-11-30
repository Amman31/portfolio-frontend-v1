import { useEffect, useState } from 'react';
import HeadingText from '../components/HeadingText';
import './Work.css';
import WorkCardLeft from '../components/WorkCardLeft';
import WorkCardRight from '../components/WorkCardRight';

const Work = () => {
    const [scrollPercentage, setScrollPercentage] = useState(0);
    const [workTrigger1, setWorkTrigger1] = useState(false);
    const [workTrigger2, setWorkTrigger2] = useState(false);
    const [workTrigger3, setWorkTrigger3] = useState(false);

    useEffect(() => {
        const sectionElement = document.getElementById('work');

        const handleScroll = () => {
            if (sectionElement) {
                const scrollTop = window.scrollY;
                const sectionTop = sectionElement.offsetTop;
                const sectionHeight = sectionElement.offsetHeight;
                const windowHeight = window.innerHeight;

                // Calculate the middle point of the section
                const sectionMiddle = sectionTop + sectionHeight / 1.8;

                // Check if the user has scrolled past the middle of the section
                if (scrollTop + windowHeight >= sectionMiddle) {
                    const scrolledInSection = Math.max(0, scrollTop + windowHeight - sectionMiddle);
                    const maxScrollInSection = sectionHeight / 1.8; // Only consider scrolling halfway through the section

                    const percentage = (scrolledInSection / maxScrollInSection) * 100;
                    setScrollPercentage(percentage);
                }
            }
        }
        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (scrollPercentage >= 25) {
            setWorkTrigger1(true);
        } else {
            setWorkTrigger1(false);
        }
        if (scrollPercentage >= 50) {
            setWorkTrigger2(true);
        } else {
            setWorkTrigger2(false);
        }
        if (scrollPercentage >= 75) {
            setWorkTrigger3(true);
        } else {
            setWorkTrigger3(false);
        }
    }, [scrollPercentage]);

    return (
        <div className='work-root' id='work'>
            <div style={{ marginBottom: '80px', transform: 'scale(1.4)', marginTop: '50px' }}>
                <HeadingText headingText="Work_Experience" />
            </div>
            <div className='work-main'>
                <div className='works-left'>
                    <WorkCardLeft position='Event Organizer' companyName='Inter School programming contests' period='October 2017 - Febuary 2018' description='Was one of the organizers for inter school programming contests in the region.' isTriggered={workTrigger1} />
                    <WorkCardLeft position='Fullstack Developer' companyName='Visma Solutions ( Maventa )' period='January 2024 - May 2024' description='Worked with Visma Solutions to develop a their Maventa Payslip application in university work placement.' isTriggered={workTrigger3} />
                </div>
                <div className="progress-bar">
                    <div className="progress-fill" style={{ height: `${scrollPercentage}%` }}></div>
                </div>
                <div className='works-right'>
                    <WorkCardRight position='Teaching Assistant' companyName='Comilla Victoria College' period='April 2019 - October 2019' description='Taught basis of Computer Science, python and basic C 
programming to first year students.' isTriggered={workTrigger2} />
                </div>
            </div>
        </div>
    );
};

export default Work;
