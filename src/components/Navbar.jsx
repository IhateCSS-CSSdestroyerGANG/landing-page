import '../css/Navbar.css'
import { useState, useEffect } from 'react';
import close_icon from '../images/icon-close.svg'
import hamburger_icon from '../images/icon-hamburger.svg'
import logo from '../images/logo.svg'

function Navbar(){

    const [isOpen, setIsOpen] = useState(false);

    const openHandler = () =>{
        setIsOpen(previsOpen => !previsOpen);
    }

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [isOpen]);

    useEffect(() => {
        const handleResize = () => {
        if (window.innerWidth >= 800) {
            setIsOpen(false);
        }
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return(
        <nav className={`navbar ${isOpen ? "navbar__active" : ""}`}>
            <div className='navbar__wrapper'>
                <img className='navbar__logo' src={logo}/>
                <button onClick={openHandler} className='navbar__button'>
                    {isOpen ? 
                    <img src={close_icon} alt="" /> :
                    <img src={hamburger_icon} alt="" /> }
                </button>
            </div>
            

            <ul className={`navbar__menu ${isOpen ? "navbar__menu--active" : ""}`}>
                <li className='navbar__link-item'><a className='navbar__link' href="">About</a></li>
                <li className='navbar__link-item'><a className='navbar__link' href="">Careers</a></li>
                <li className='navbar__link-item'><a className='navbar__link' href="">Events</a></li>
                <li className='navbar__link-item'><a className='navbar__link' href="">Products</a></li>
                <li className='navbar__link-item'><a className='navbar__link' href="">Support</a></li>
            </ul>

        </nav>
    )
}

export default Navbar;