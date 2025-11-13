import React from 'react';
import './Testimonials.css'
import './Omnifood.css'
import './queries.css'
// Customers
import davePix from './Picture/customers/dave.jpg'
import benPix from './Picture/customers/ben.jpg'
import hannahPix from './Picture/customers/hannah.jpg'
import stevePix from './Picture/customers/steve.jpg'

// Gallery
import gallery1 from './Picture/gallery/gallery-1.jpg'
import gallery2 from './Picture/gallery/gallery-2.jpg'
import gallery3 from './Picture/gallery/gallery-3.jpg'
import gallery4 from './Picture/gallery/gallery-4.jpg'
import gallery5 from './Picture/gallery/gallery-5.jpg'
import gallery6 from './Picture/gallery/gallery-6.jpg'
import gallery7 from './Picture/gallery/gallery-7.jpg'
import gallery8 from './Picture/gallery/gallery-8.jpg'
import gallery9 from './Picture/gallery/gallery-9.jpg'
import gallery10 from './Picture/gallery/gallery-10.jpg'
import gallery11 from './Picture/gallery/gallery-11.jpg'
import gallery12 from './Picture/gallery/gallery-12.jpg'



function Testimonials(){
    return(
       
        <section className='section-testimonials' id='testimonials'>
            
            <div className='testimonials-container'>
            
                <span className='subheading'>
                    Testimonials
                </span>

                <h2 className='heading-secondary'>
                    Once you try it, you can't go back
                </h2>
            



                <div className='testimonials'> 
                    
                    <figure className='testimonial'>
                        
                        <img src={davePix} alt='Customer dave picture' className='testimonial-img' />
                        
                        <blockquote className='testimonial-text'>
                            Inexpensive, healthy and great-testing meals, 
                            without even having to order manually! It feels truly magical.
                        </blockquote>
                        <p className='testimonial-name'>&mdash; Dave Bryson</p>
                    </figure>
                
                    

                    <figure className='testimonial'>
                        
                        <img src={benPix} alt='Customer ben picture' className='testimonial-img'/>
                        
                        <blockquote className='testimonial-text'>
                            The AI algorithm is crazy good, it chooses the right meals for me every time.
                            Its amazing not to worry about food anymore!
                        </blockquote>
                        <p className='testimonial-name'>&mdash; Ben Harley</p>
                    </figure>
                
                    
                    <figure className='testimonial'>
                        
                        <img src={stevePix} alt='Customer steve picture' className='testimonial-img' />
                        
                        <blockquote className='testimonial-text'>
                            Omnifood is a life saver! I just started a company, so ther's no time
                            for cooking. I couldn't live without my daily meals now!
                        </blockquote>
                        <p className='testimonial-name'>&mdash; Steve Miller</p>
                    </figure>

                    
                    <figure className='testimonial'>
                        
                        <img src={hannahPix} alt='Customer hannah picture' className='testimonial-img' />
                        
                        <blockquote className='testimonial-text'>
                            I got Omnifood for the whole family, and it frees up so much time! 
                            Plus, everything is organic and vegan and without plastic.
                        </blockquote>
                        <p className='testimonial-name'>&mdash; Hannah Smith</p>
                    </figure>

                    

                
                </div>

            </div>

            <div className='gallery'>

                <figure className='gallery-item'>
                    <img src={gallery1} alt='Gallery 1'/>

                    {/* <figcaption>Caption</figcaption>  we use this inside figure element */}
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery2} alt='Gallery 2'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery3} alt='Gallery 3'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery4} alt='Gallery 4'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery5} alt='Gallery 5'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery6} alt='Gallery 6'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery7} alt='Gallery 7'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery8} alt='Gallery 8'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery9} alt='Gallery 9'/>
                </figure>

                <figure className='gallery-item'>
                    <img src={gallery10} alt='Gallery 10'/>
                </figure>
                
                <figure className='gallery-item'>
                    <img src={gallery11} alt='Gallery 11'/>
                </figure>
                
                <figure className='gallery-item'>
                    <img src={gallery12} alt='Gallery 12'/>
                </figure>
                


            </div>
       </section>
    )
}

export default Testimonials;