import HeadingText from '../components/HeadingText'
import './AboutMe.css'
import AOS from 'aos'
import { useEffect } from 'react'
import 'aos/dist/aos.css'

const AboutMe = () => {

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <div className='aboutme-root' id='about'>
            <div style={{ transform: 'scale(1.4)' }}>
                <HeadingText headingText='About_Me' />
            </div>
            <div className='about-text-container' data-aos='fade-left'>
                <p>Hello! I'm Amman, a Software & Robotics developer based in Finland. I'm passionate about creating efficient and user-friendly software solutions. I enjoy solving complex problems and continuously
                    pushing the boundaries of what software can achieve. Beyond coding, I'm a team player and enthusiastic learner. Explore my portfolio to discover more about my projects and skills. Let's connect and explore the world of technology together!</p>
            </div>
        </div>
    )
}

export default AboutMe
