import React from 'react'

function Hero() {
    return ( 
        <div className='container '>
            <div className='text-center mt-5 p -5'>
  <h1>Charges</h1>
  <br />
            <h3 className='text-muted'>List of all charges and taxes

</h3>
<div className='row d-flex justify-content-evenly mt-5 p-5'>
    <div className='col-3 text-center p -5'>
        <img src="\public\pricing-eq.svg" alt="" />
        <h1>Free equity delivery</h1>
        <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>

    </div>
    <div className='col-3 text-center p -5'>
        <img src="\public\other-trades.svg" alt="" />
        <h1>Intraday and F&O trades</h1>
        <p  className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.

</p>
    </div>
    <div className='col-3 text-center p -5'>
        <img src="\public\pricing-eq (1).svg" alt="" />
        <h1>Intraday and F&O trades</h1>
        <p  className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
    </div>
</div>
            </div>
          
        </div>
     );
}

export default Hero;