import React from 'react'
import './Pricing.css'
import './Omnifood.css'
import './queries.css'


function Pricing(){
  return (
    <section className='section-pricing' id='pricing'>

        <div className='container'>
            <span className='subheading'>
               Pricing
            </span>
            <h2 className='heading-secondary'>
                Eating well without breaking the bank
            </h2>
        </div>


        <div className='container grid grid--2-cols margin-bottom-md'>
            
            <div className='pricing-plan pricing-plan--starter'>
                <header className='plan-header'>
                    <p className='plan-name'>Starter</p>
                    
                    <p className='plan-price'><span>$</span>399</p>
                    
                    <p className='plan-text'>
                        per month. That's just $13 per meal!
                    </p>
                </header>
                <ul className='list'>
                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span>1 meal per day</span>
                    </li>

                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span>Order from 11am to 9pm</span>
                    </li>

                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span>Delivery is free</span>
                    </li>

                    <li className='list-item'>
                        <ion-icon name="close-outline" className='list-icon'></ion-icon>
                    </li>

                </ul>

                <div className='plan-sign-up'>
                    <a href='#️' className='btn btn1'>
                        Start eating well 
                    </a>
                </div>

            </div>

            {/* -----Part two---- */}
            
           <div className='pricing-plan pricing-plan--complete'>
                <header className='plan-header'>
                    <p className='plan-name'>Complete</p>
                    
                    <p className='plan-price'><span>$</span>649</p>
                    
                    <p className='plan-text'>
                        per month. That's just $11 per meal!
                    </p>
                </header>

                <ul className='list'>
                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span><strong>2 meals</strong> per day</span>
                    </li>

                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span><strong>Order</strong> 24/7</span>
                    </li>

                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span>Delivery is free</span>
                    </li>

                    <li className='list-item'>
                        <ion-icon name="checkmark-outline" className='list-icon'></ion-icon>
                        <span>Get access to the latest recipes</span>
                    </li>

                </ul>
                
                <div className='plan-sign-up'>
                    <a href='#️' className='btn btn1'>
                        Start eating well 
                    </a>
                </div>

            </div>

        </div>

        <div className='container grid'>
            <aside className='plan-details'>
                Prices include all applicable taxes. 
                You can cancel at any time. Both plans include the following:
            </aside>
        </div>





        {/* FEATURE SECTION */}

        <div className='container grid grid--4-cols'>


            <div className='feature'>
            
                <ion-icon name="infinite-outline" className='feature-icon'></ion-icon>
                <p className='feature-title'>
                    Never cook again!
                </p>    
                
                <p className='feature-text'>
                    Our subscriptions cover 365 days per year, 
                    even including major holidays
                </p>
            </div>


            <div className='feature'>
            
                <ion-icon name="nutrition-outline" className='feature-icon'></ion-icon>
                <p className='feature-title'>
                    Local and organic
                </p>    
                
                <p className='feature-text'>
                    Our cooks only use local, fresh, and organic products
                    to prepare your meal
                </p>
            </div>


            <div className='feature'>
            
                <ion-icon name="leaf-outline" className='feature-icon'></ion-icon>
                <p className='feature-title'>
                    No waste
                </p>    
                
                <p className='feature-text'>
                    All our partners only use reuseable containers
                    to package all your meals
                </p>
            </div>

            <div className='feature'>
            
                <ion-icon name="pause-outline" className='feature-icon'></ion-icon>
                <p className='feature-title'>
                    Pause anytime
                </p>    
                
                <p className='feature-text'>
                    Going on vacation? Just pause your subscription, 
                    and we refund unused days
                </p>
            </div>

        </div>

    </section>
  )
}

export default Pricing
