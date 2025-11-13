import React from 'react'
import './Omnifood.css'
import meal1 from './Picture/meals/meal-1.jpg'
import meal2 from './Picture/meals/meal-2.jpg'
import './queries.css'

const Card = () => {
  return (
    <section className='section-meals' id='meals'>
        
        
        <div className='container center-text'>
            <span className='subheading'>
                Meals
            </span>
            <h2 className='heading-secondary'>
                Omnifood AI chooses from 5,000+ recipes
            </h2>
        </div>



        <div className='container grid grid--3-cols margin-bottom-md'>
            
          
          {/* ------------- Card 1 ------------- */}  
            
            <div className='meal'>
                
                <img src={meal1} className='meal-img' alt='Japanese' />
             <div className='meal-content'>    
                <div className='meal-tags'>
                    <span className='tag tag--vegetarian'>Vegetarian</span>
                </div>
                
                <p className='meal-title'>Japanese Gyozas</p>
             
                <ul className='meal-attributes'>
                    <li className='meal-attribute'><ion-icon name="flame-outline"  className='meal-icon'></ion-icon><span><strong>650</strong> calories</span></li>
                    <li className='meal-attribute'><ion-icon name="disc-outline" className='meal-icon'></ion-icon><span> NutriScore &reg; <strong>74</strong></span></li>
                    <li className='meal-attribute'><ion-icon name="star-outline"  className='meal-icon'></ion-icon><span><strong>4.9</strong> rating (537)</span></li>
                </ul>
             </div>
            </div>

           
           {/* ------------- Card 2 ------------- */}

            <div className='meal'>

                <img src={meal2} className='meal-img' alt='Avacado Salad' />

                <div className='meal-content'>    
                        
                    <div className='meal-tags'>
                        <span className='tag tag--vegan'>Vegan</span>
                        <span className='tag tag--paleo'>Paleo</span>
                    </div>
                        
                    <p className='meal-title'>Avacado Salad</p>
                    
                    <ul className='meal-attributes'>
                        <li className='meal-attribute'><ion-icon name="flame-outline"  className='meal-icon'></ion-icon><span><strong>480</strong> calories</span></li>
                        <li className='meal-attribute'><ion-icon name="disc-outline" className='meal-icon'></ion-icon><span> NutriScore &reg; <strong>92</strong></span></li>
                        <li className='meal-attribute'><ion-icon name="star-outline"  className='meal-icon'></ion-icon><span><strong>4.9</strong> rating (441)</span></li>
                    </ul>
                </div>
            </div>



            <div className='diets'>
                <h3 className='heading-tertiary'>Works with any diet</h3>
                <ul className='list'>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Vegetarian</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Vegan</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Pescatarian</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Gluton-free</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Lactose-free</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Keto</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Paleo</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Low FODMAP</span></li>
                    <li className='list-item'><ion-icon name="checkmark-outline" className='list-icon'></ion-icon><span>Kid-friendly</span></li>
                </ul>

            </div>
        </div>
        
        
        <div className='container all-receipes'>
            <a href='#' className='link'>See all receipes &rarr;</a>
        </div>


    </section>
  )
}

export default Card;
