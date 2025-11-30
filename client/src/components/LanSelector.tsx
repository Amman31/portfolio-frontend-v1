import { useState, useEffect, useRef } from 'react';
import { FaChevronDown } from "react-icons/fa";
import './LanSelector.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

interface Props {
    setSelectedItem: (category: string) => void;
    itemsArray: string[];
}

const LanSelector = ({ setSelectedItem, itemsArray }: Props) => {
    const [actualCategory, setActualCategory] = useState(itemsArray[0])
    const [isOpened, setIsOpened] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleItemClick = (value: string) => {
        setSelectedItem(value.toLowerCase().replace(/\s/g, ''));
        setActualCategory(value);
        setIsOpened(false);
    };

    const handleDropdownClick = () => {
        setIsOpened(!isOpened);
    };

    useEffect(() => {
        const checkIfClickedOutside = (e: any) => {
            if (
                isOpened &&
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setIsOpened(false);
            }
        };

        document.addEventListener("mousedown", checkIfClickedOutside);

        return () => {
            document.removeEventListener("mousedown", checkIfClickedOutside);
        };
    }, [isOpened]);

    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <div className='LanOuterContainerSelector' data-aos='fade-left'>
            <div className="boxSelector" ref={dropdownRef}>
                <div className={`dropdownButtonL ${isOpened ? 'active' : ''}`} onClick={handleDropdownClick}>
                    <span className="left-icon">{actualCategory}</span>
                    <span className="right-icon" style={{ transform: isOpened ? 'rotate(180deg)' : 'rotate(0deg)' }}><FaChevronDown /></span>
                </div>
                <ul className={`LanItems ${isOpened ? 'active' : ''}`}>
                    {itemsArray.map((item, index) => (
                        <li key={index} onClick={() => handleItemClick(item)}>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default LanSelector;
