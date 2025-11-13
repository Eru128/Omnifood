import React from "react";
import ReactDom from 'react-dom/client'
import App from './component/App'

//Make mobile navigation work
// const btnNavEl= document.querySelector('.btn-mobile-nav');
// const headerEl= document.querySelector('.header');

// btnNavEl.addEventListener('click', function(){
//   headerEl.classList.toggle('nav-open');
// })

        // const allLinks= document.querySelectorAll('a');
        // console.log(allLinks);

        // allLinks.forEach(function(link) {
        //     link.addEventListener('click', function(e){
        //         e.preventDefault();


        //         const href= link.getAttribute('href')
        //         // console.log(href)

        //         //Scrolls back to top
        //         if (href==='#')window.scrolTo({
        //             top:0,
        //             behavior:'smooth'
        //         })

        //         // Scroll to other links
        //         if(href !=='#' && href.startsWith('#'))
        //             document.querySelector(href).scrollIntoView({behavior:'smooth'})

        //         // Close mobile navigation
        //         if(link.classlist.contains('main-nav-link'))
        //             headerEl.classList.toggle('nav-open')
        //     })
        // });

// Script for safari browsers. it is called polyfill
//https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js






const root=ReactDom.createRoot(document.getElementById('root'))

root.render(<App />)


// ---------------------- New Modern Way of doing things -------------
        // const sectionHeroEl= document.querySelector('.section-hero');

        // const obs = new IntersectionObserver (function(entries){
        //         const ent=entries[0];
        //         // console.log(ent)
        //         if(ent.isIntersecting  === false){
        //                 document.querySelector('.header').classlist.add('sticky')}
        // }
        //         if(ent.isIntersecting  === true){
        //                 document.querySelector('.header').classlist.remove('sticky')}
        // }
        // , {
        //         // In the viewport (The root : null meams inside the viewport)
        //         root:null, 
        //         threshold:0,
        //        rootMargin:'-80px' (use pixels and not rem)
        // })
        // obs.observe(sectionHeroEl)