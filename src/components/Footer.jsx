import '../css/Footer.css';
import facebook_icon from '../images/icon-facebook.svg'
import instagram_icon from '../images/icon-instagram.svg'
import pintrest_icon from '../images/icon-pinterest.svg'
import twitter_icon from '../images/icon-twitter.svg'
import logo from '../images/logo.svg'

function Footer(){
    return(
        <footer className='footer'>
            <div className='footer__wrapper'>
                
                <div className='footer__list'>
                    <div className='footer__logo'>
                        <img className='footer__logo-img' src={logo} alt="" />
                    </div>
                    <ul className='footer__links-list'>
                        <li className='footer__link-item'><a className='footer__link' href="">About</a></li>
                        <li className='footer__link-item'><a className='footer__link' href="">Careers</a></li>
                        <li className='footer__link-item'><a className='footer__link' href="">Events</a></li>
                        <li className='footer__link-item'><a className='footer__link' href="">Products</a></li>
                        <li className='footer__link-item'><a className='footer__link' href="">Support</a></li>
                    </ul>
                </div>
                <div className='footer__info'>
                    <div className='footer__socials-list'>
                        <a className='footer__social-link' href=""><img className='footer__social-img' src={facebook_icon} alt="" /></a>
                        <a className='footer__social-link' href=""><img className='footer__social-img' src={twitter_icon} alt="" /></a>
                        <a className='footer__social-link' href=""><img className='footer__social-img' src={pintrest_icon} alt="" /></a>
                        <a className='footer__social-link' href=""><img className='footer__social-img' src={instagram_icon} alt="" /></a>
                    </div>
                    <div className='footer__info-rights'>
                        © 2021 Loopstudios. All rights reserved.
                    </div>
                </div>   
                
            </div>         

           
        </footer>
    )
}

export default Footer;