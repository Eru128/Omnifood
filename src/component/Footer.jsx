import react from 'react'
import './Footer.css'
import './Omnifood.css'
import './queries.css'
import logo from './Picture/omnifood-logo.png'

function Footer(){
    return(
            <footer className='footer'>
                <div className='container grid grid-footer'>
                    
                    <div className='logo-col'>
                        <a href='#logo-footer' className='footer-logo' >
                            <img src={logo} alt='omnifood-logo' className='logo' />'
                        </a>

                        <ul className='social-links'>
                            <li><a className='footer-link' href='#'><ion-icon className='social-icon' name="logo-instagram"></ion-icon></a></li>
                            <li><a className='footer-link' href='#'><ion-icon className='social-icon' name="logo-facebook"></ion-icon></a></li>
                            <li><a className='footer-link' href='#'><ion-icon className='social-icon' name="logo-twitter"></ion-icon></a></li>
                        </ul>

                        <p className='copyright'>Copyright &copy; 
                            {new Date().getFullYear()} by Omnifood, Inc. 
                            All rights reserved.
                        </p>

                    </div>

                    <div className='address-col'>

                        <p className='footer-heading'>
                            Contact us
                        </p>
                        
                        <address className='contacts'>
                            <p className='address'> 623 Harrison St., 2nd Floor, San Francisco, CA
                                94107
                            </p>

                            <p>
                                <a className='footer-link' href='tel:415-201-6370'>415-201-6370</a> <br />
                                <a className='footer-link' href='mailto:hello@omnifood.com'>hello@omnifood.com</a>
                            </p>
                        </address>
                    </div>


                    <div className='nav-col'>
                        <p className='footer-heading'>
                           Account 
                        </p>
                        <ul className='footer-nav'>
                            <li>
                                <a href='#' className='footer-link'>Create Account </a> 
                            </li>

                            <li>
                                <a href='#' className='footer-link'>Sign in</a>
                            </li>

                            <li>
                                <a href='#' className='footer-link'>ios app</a>
                            </li>

                            <li>
                                <a href='#' className='footer-link'>Andriod app</a> 
                            </li>
                        </ul>
                    </div>

                    <div className='nav-col'>
                        <p className='footer-heading'>
                           Company 
                        </p>
                        <ul className='footer-nav'>
                            <li>
                                <a href='#' className='footer-link'>About Omnifood</a> 
                            </li>

                            <li>
                                <a href='#' className='footer-link'>For Business</a>
                            </li>

                            <li>
                                <a href='#' className='footer-link'>Cooking Partners</a>
                            </li>

                            <li>
                                <a href='#' className='footer-link'>Careers</a> 
                            </li>
                        </ul>
                    </div>


                    <div className='nav-col'>
                        <p className='footer-heading'>
                           The resources 
                        </p>
                        <ul className='footer-nav'>
                            <li>
                                <a href='#' className='footer-link'>Recipe directory</a> 
                            </li>

                            <li>
                                <a href='#' className='footer-link'>Help center</a>
                            </li>

                            <li>
                                <a href='#' className='footer-link'>Privacy & terms</a>
                            </li>

                        </ul>
                    </div>

                </div>
            </footer>
        )
}

export default Footer;