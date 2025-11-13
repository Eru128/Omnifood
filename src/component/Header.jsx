import React, {useState, useEffect} from 'react'
import './Header.css'
import logo from './Picture/omnifood-logo.png'
import './queries.css'


//.nav-open
//Make mobile navigation work
// const btnNavEl= document.querySelector('.btn-mobile-nav');
// const headerEl= document.querySelector('.header');

// btnNavEl.addEventListener('click', function(){
//   headerEl.classList.toggle('nav-open');
// })

// const [navOpen, setNav] =usestate(false)

//   const btnEl= ()=>{
//     setNav(!navOpen)
//   }

function Header(){
  
const [addClass, setAddClass]= useState(false)  
const [isScrolled, setScrolled]= useState(false)



const btnNavEffect=function(){
  setAddClass(true)
}

const btnNavEffect2=function(){
  setAddClass(false)
}

useEffect(()=>{

      window.addEventListener('scroll', function(){
        if (window.scrollY > window.innerHeight){
          setScrolled(true)
        }else {
          setScrolled(false)
        }
      })

      return()=>{
      window.removeEventListener('scroll', function(){
        if (window.scrollY > window.innerHeight){setScrolled(true)}
        else {setScrolled(false)}
      })
    }
    
}, []);






  return (
    <>
        <header className={`header ${addClass ? 'nav-open' : ''} ${isScrolled ? 'sticky': ''} `}>
          <a href='#' id='logo-footer'>
            <img src={logo} alt='omnifood-logo' className='logo' />'
          </a>
            
            <nav className='main-nav'>
                <ul className='main-nav-list'>
                    <li><a href='#how' className='main-nav-link'>How it works</a></li>
                    <li><a href='#meals' className='main-nav-link'>Meals</a></li>
                    <li><a href='#testimonials' className='main-nav-link'>Testimonials</a></li>
                    <li><a href='#pricing' className='main-nav-link'>Pricing</a></li>
                    <li><a href='#cta' className='main-nav-link nav-cta'>Try for free</a></li>
                </ul>
            </nav> 
            
            <button className='btn-mobile-nav'> 
              <ion-icon className='icon-mobile-nav' name="menu-outline" onClick={btnNavEffect}></ion-icon>

              <ion-icon className='icon-mobile-nav' name="close-outline" onClick={btnNavEffect2}></ion-icon>
            
            </button>

        </header>    
    </>
  ) 
}

export default Header
