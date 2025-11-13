import React, { useEffect, useState } from 'react'
import './Omnifood.css'
import './queries.css'
import hero from './Picture/hero.png'
//import hero2 from './Picture/eating2.jpg'
import hero3 from './Picture/eating3.jpg'
import hero4 from './Picture/eating4.jpg'
import customer1 from './Picture/customers/customer-1.jpg'
import customer2 from './Picture/customers/customer-2.jpg'
import customer3 from './Picture/customers/customer-3.jpg'
import customer4 from './Picture/customers/customer-4.jpg'
import customer5 from './Picture/customers/customer-5.jpg'
import customer6 from './Picture/customers/customer-6.jpg'
import Header from './Header'
import imgApp1 from './Picture/app/app-screen-1.png'
import imgApp2 from './Picture/app/app-screen-2.png'
import imgApp3 from './Picture/app/app-screen-3.png'

import TechImg from './Picture/logos/techcrunch.png'
import BizImg from './Picture/logos/business-insider.png'
import ForbesImg from './Picture/logos/forbes.png'
import UsaImg from './Picture/logos/usa-today.png'
import NewyorkImg from './Picture/logos/the-new-york-times.png'
import Card from './Card'
import Testimonials from './Testimonials'
import Pricing from './Pricing'
import Cta from './Calltoaction'
import Footer from './Footer'


const Omnifood = () => {
    
    const frontImg=[hero,hero3,hero4]
    
    const[change, setChange]= useState(0)


useEffect(()=>{
    
    const interval= setInterval(() => {
        setChange((change)=>(change+1)%frontImg.length)
    }, 9000);

    return (()=>
        clearInterval(interval))
},[frontImg])



  return (
<>  
        <Header />
    <main>
        <section className='section-hero'>
            <div className='hero'>  
                    <div className='hero-text-box'>
                    
                        <h1 className='heading-primary'>A healthy meal delivered to your door, every single day </h1>

                        <p className='hero-description'>
                            The smart 365-days-per-year food subscription that will make you eat 
                            healthy again. Tailored to your personal tastes and nutritional needs.
                        </p>

                        <a href='#cta' className='btn btn1'>Start eating well </a>
                        
                        <a href='#how' className='btn btn2'>Learn more &darr;</a>

                       
                        <div className='delivered-meals'>
                            <div className='delivered-imgs'>
                                <img src={customer1} alt='customer1' />
                                <img src={customer2} alt='customer2' />
                                <img src={customer3} alt='customer3' />
                                <img src={customer4} alt='customer4' />
                                <img src={customer5} alt='customer5' />
                                <img src={customer6} alt='customer6' />
                            </div>
                            <p className='delivered-text'><span>250,000+</span> meals delivered last year!</p>
                        </div>
                    </div>
                
                <div className='hero-img-box'>
                    
                    {/* <img src={hero}  alt='hero-icon' className='hero-img'/> */}
                    <img src={frontImg[change]}  alt='hero-icon' className='hero-img'/>
                </div>
            </div>
        </section>


        <section className='section-featured'>
            <div className='container'>
                <h2 className='heading-featured-in'>
                    As featured in
                </h2>
                <div className='logos'>
                    <img src={TechImg} alt='Techcrunch' />
                    <img src={BizImg} alt='Business' />
                    <img src={NewyorkImg} alt='Newyork Times' />
                    <img src={UsaImg} alt='Usa today' />
                    <img src={ForbesImg} alt='Forbes Newspaper' />
                </div> 
            </div>
        </section>


        <section className='section-how' id='how' >
            <div className='container'>
                <span className='subheading'>How it works</span>
                <h2 className='heading-secondary'>
                    Your daily dose of health in 3 simple steps
                </h2>
            </div>

            <div className='container grid grid--2-cols'>
                
                {/* STEP 01 */}
                <div className='step-text-box'>
                    
                    <p className='step-number'>01</p>

                    <h3 className='heading-tertiary'>
                        Tell us what you like (and what not)
                    </h3>
                    
                    <p className='step-description'>
                        Never again waste time thinking about what to eat! 
                        Omnifood AI will create a 100% personalized weekly meal plan just for you.
                        It makes sure you get all the nutrients and vitamins you need, no matter what diet you follow!
                    </p>
                
                </div>

                <div className='step-img-box'>
                    <img src={imgApp1} alt='iPhone App Selection Preferences' className='step-img'/>
                </div>




                    {/* STEP 02 */}
                <div className='step-img-box'>
                    <img src={imgApp2} alt='iPhone App meal approving plan screen ' className='step-img'/>
                </div>

                <div className='step-text-box'>
                    <p className='step-number'>02</p>

                    <h3 className='heading-tertiary'>
                    Approve your weekly meal plan 
                    </h3>
                    
                    <p className='step-description'>
                        Once per week, approve the meal plan generated for you by Omnifood AI. 
                        You can change ingredients, swap entire meals, or even add your own receipe
                    </p>


                </div>


                    {/* STEP 03 */}
                <div className='step-text-box'>
                    <p className='step-number'>03</p>

                    <h3 className='heading-tertiary'>
                        Receive meals at convenient
                    </h3>
                    
                    <p className='step-description'>
                        Best chefs in town will cook your selected
                        meal everyday, and we will deliver it to your door whenever works best for you. 
                        You can change delivery schedule and address daily!
                    </p>


                </div>

                <div className='step-img-box'>
                    <img src={imgApp3} alt='iPhone App delivery screen' className='step-img'/>
                </div>
                  
            </div>
           
        </section>
        
        <Card /> 
        <Testimonials />
        <Pricing />
        <Cta />

    </main>
        <Footer />
    {/* <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script> */}
    <script noModule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>    
    <script type="module" src="https://cdn.jsdelivr.net/npm/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>

</>
  )
}

export default Omnifood
