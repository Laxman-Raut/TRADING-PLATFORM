import React from 'react'
import Hero from './Hero';
import Awards from './Awards';
import Stats from './stats';
import Pricing from './price';
import Education from './education';
import OpenAccount from '../../openaccount';
import Navbar from '../../navbar';
import Footer from '../../footer';


function Homepage() {
    return (  
        <>
               

        <Hero/>

        <Awards/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
        

        
        </>
    );
}

export default Homepage;