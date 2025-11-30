import './BetweenHeroandAbout.css'
import betweenHandAImage from '../assets/betweenHeroAndAbout.jpg'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'


const BetweenHeroandAbout = () => {
    useEffect(() => {
        AOS.init();
    }, []);
    return (
        <div className='BetweenHeroandAbout'>
            <div className='betweenHeroAndAbout-image' data-aos='fade-up'>
                <img src={betweenHandAImage} alt="" />
            </div>
        </div>
    )
}

export default BetweenHeroandAbout
