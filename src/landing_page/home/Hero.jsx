import React from 'react'
function Hero() {
    return (  
        <div className='container p-5'>
            <div className='row text-center'>
 
                   <img src="/homeHero.png" alt="Hero Image" className='mb-5' />
                   <h1 className='mt-5'>
                    Invest in everything
                   </h1>
                   <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.

</p>
                   <button  style={{width:"30%",margin:"0 auto"}} className='btn btn-primary'> Sign up for free</button>
            </div>

        </div>
    );
}

export default Hero;