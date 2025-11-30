import './Navbar.css'
import logo from '../assets/logo.png'
import { HashLink } from 'react-router-hash-link';
import { IoMdHome } from "react-icons/io";
import { BiSolidDetail } from "react-icons/bi";
import { GiMaterialsScience } from "react-icons/gi";
import { MdOutlineWork } from "react-icons/md";
import { RiProjectorFill } from "react-icons/ri";
import { MdMessage } from "react-icons/md";
import { useEffect, useState } from 'react'
import { auth_key } from '../config/config';
import { Link } from 'react-router-dom';

const Navbar = () => {
   const [width, setWidth] = useState(0);
   useEffect(() => {

      const handleScroll = () => {
         const navbar = document.querySelector('.navbar-root');

         const navbarFloat = document.querySelector('.navbar-float');
         navbar?.classList.toggle('sticky', window.scrollY > 0);
         navbarFloat?.classList.toggle('sticky', window.scrollY > 0);

         const navbarFloatMobile = document.querySelector('.navbar-float-mobile');
         navbarFloatMobile?.classList.toggle('sticky', window.scrollY > 0);
      };

      const handleResize = () => {
         const innerWidth = window.innerWidth;
         setWidth(innerWidth);
      };

      // Add scroll event listener
      window.addEventListener('scroll', handleScroll);

      // Add resize event listener
      window.addEventListener('resize', handleResize);

      handleResize();

      // Remove the event listeners when the component unmounts
      return () => {
         window.removeEventListener('scroll', handleScroll);
         window.removeEventListener('resize', handleResize);
      };
   }, []);


   return (
      <>
         <div className={width > 845 ? 'navbar-float' : 'navbar-float-mobile'}>
            {width > 720 ? (
               <ul>
                  <HashLink smooth to="#home">
                     <li className='navbar-list-elements'>Home</li>
                  </HashLink>
                  <HashLink smooth to="#about">
                     <li className='navbar-list-elements'>About</li>
                  </HashLink>
                  <HashLink smooth to="#skills">
                     <li className='navbar-list-elements'>Skills</li>
                  </HashLink>
                  <HashLink smooth to="#work">
                     <li className='navbar-list-elements'>Work</li>
                  </HashLink>
                  <HashLink smooth to="#projectsSection">
                     <li className='navbar-list-elements'>Projects</li>
                  </HashLink>
                  <HashLink smooth to="#contact">
                     <li className='navbar-list-elements'>Contact</li>
                  </HashLink>
               </ul>
            ) : (
               <ul>
                  <HashLink smooth to="#home">
                     <li className='navbar-list-elements-m'>
                        <IoMdHome color='aliceblue' size={25} />
                        <p>Home</p>
                     </li>
                  </HashLink>
                  <HashLink smooth to="#about">
                     <li className='navbar-list-elements-m'>
                        <BiSolidDetail color='aliceblue' size={25} />
                        <p>About</p>
                     </li>
                  </HashLink>
                  <HashLink smooth to="#skills">
                     <li className='navbar-list-elements-m'>
                        <GiMaterialsScience color='aliceblue' size={25} />
                        <p>Skills</p>
                     </li>
                  </HashLink>
                  <HashLink smooth to="#work">
                     <li className='navbar-list-elements-m'>
                        <MdOutlineWork color='aliceblue' size={25} />
                        <p>Work</p>
                     </li>
                  </HashLink>
                  <HashLink smooth to="#projectsSection">
                     <li className='navbar-list-elements-m'>
                        <RiProjectorFill color='aliceblue' size={25} />
                        <p>Projects</p>
                     </li>
                  </HashLink>
                  <HashLink smooth to="#contact">
                     <li className='navbar-list-elements-m'>
                        <MdMessage color='aliceblue' size={25} />
                        <p>Contact</p>
                     </li>
                  </HashLink>
               </ul>
            )}
         </div>
         <nav className='navbar-root'>
            <div className="navLeft">
               <img src={logo} alt="No image" />
            </div>
            <div className="navMiddle">
               <ul>
                  <HashLink smooth to="#home">
                     <li className='navbar-list-elements'>Home</li>
                  </HashLink>
                  <HashLink smooth to="#about">
                     <li className='navbar-list-elements'>About</li>
                  </HashLink>
                  <HashLink smooth to="#skills">
                     <li className='navbar-list-elements'>Skills</li>
                  </HashLink>
                  <HashLink smooth to="#work">
                     <li className='navbar-list-elements'>Work</li>
                  </HashLink>
                  <HashLink smooth to="#projectsSection">
                     <li className='navbar-list-elements'>Projects</li>
                  </HashLink>
                  <HashLink smooth to="#contact">
                     <li className='navbar-list-elements'>Contact</li>
                  </HashLink>
               </ul>
            </div>
            <div className="navRight">
               {localStorage.getItem('auth') === auth_key ?
                  <Link to={'/dashboard'}>
                     <button className='login-button'>Dashboard</button>
                  </Link>
                  :
                  <Link to={'/login'}>
                     <button className='login-button'>Login</button>
                  </Link>
               }
            </div>
         </nav>
      </>
   )
}

export default Navbar
