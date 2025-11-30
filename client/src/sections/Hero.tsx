import Navbar from '../components/Navbar'
import './Hero.css'
import reactIcon from '../assets/react-icon.png'
import javascriptIcon from '../assets/javascript-icon.png'
import pythonIcon from '../assets/python-icon.png'
import javaIcon from '../assets/java-icon.png'
import ScrollDown from '../components/ScrollDown'
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import Lottie from "lottie-react"
import Robot from "../assets/robot.json"

const Hero = () => {
    return (
        <div className='hero-root' id='home'>
            <Navbar />
            <div className='hero-root2'>
                <div className='hero-main'>
                    <div className='hero-body-side'>
                        <img src={reactIcon} alt="No image" className='icon-1' />
                        <img src={javascriptIcon} alt="No image" className='icon-2' />
                    </div>
                    <div className='hero-body'>
                        <div className='lottie-robot'>
                            <h1>Hi, I'm Amman</h1>
                            <Lottie animationData={Robot} style={{ height: '150px', width: '150px' }} />
                        </div>
                        <h2>A Software & Robotics Developer</h2>
                        <p>I Transform Ideas into Digital Realities</p>
                        <div className='socialRow'>
                            <a href='https://www.facebook.com/profile.php?id=100078403182107' target='_blank' className='hero-social-icons fb'><FaSquareFacebook size='40px' /></a>
                            <a href='https://www.instagram.com/_amman_ahmed_/' target='_blank' className='hero-social-icons ins'><FaInstagram size='40px' /></a>
                            <a href='https://www.linkedin.com/in/mohammad-amman-3574a1202/' target='_blank' className='hero-social-icons ld'><FaLinkedin size='40px' /></a>
                        </div>
                        <a href="https://github.com/Amman31" className='downloadCV-btn' target='_blank'>Visit Github</a>
                        <div style={{ position: 'absolute', bottom: '-80px' }}>
                            <ScrollDown />
                        </div>
                    </div>
                    <div className='hero-body-side'>
                        <img src={pythonIcon} alt="No image" className='icon-3' />
                        <img src={javaIcon} alt="No image" className='icon-4' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
