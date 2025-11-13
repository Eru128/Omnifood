import React from 'react'
import './Omnifood.css'
import './Cta.css'
import './queries.css'


function Cta(){
  return (
    <section className='section-cta' id='cta'>
      <div className='container'>
        <div className='cta'>
            <div className='cta-text-box'>
              <h2 className='heading-secondary'>
                Get your first meal for free!
              </h2>
              <p className='cta-text'>
                Healthy, tasty and hassle-free meals are waiting for you. 
                Start eating well today. You can cancel or pause anytime.
                And the first meal is on us!
              </p>

              <form className='cta-form' action='#' name='sign-up'>
                
                <div>
                  <label htmlFor='full-name'>Full Name </label>
                  <input id='full-name' placeholder='Vincent Chibuike' type='text' name='full-name' className='cta-input' required/>
                </div>
                
                <div>
                  <label htmlFor='email'>Email address </label>
                  <input id='email' required type='email' name='email' className='cta-email' placeholder='me@example.com'/>
                </div>


                <div>
                    <label htmlFor='select-where'>Where did you hear from us </label>
                      <select id='select-where' name='select-where' required>
                          <option value=''>Please choose one option</option>
                          <option value='family'>Family</option>
                          <option value='friends'>Friends</option>
                          <option value='youtube'>Youtube video</option>
                          <option value='facebook'>Facebook ad</option>
                          <option value='podcast'>Podcast</option>
                          <option value='others'>Others</option>
                      </select>
                </div>


                <button className='btnsend btn--form'>Sign up now</button>

              </form>



            </div>
          <div className='cta-img-box' role='img' aria-label='women enjoying food'></div>
        </div>
      </div>
    </section>
  )
}

export default Cta
