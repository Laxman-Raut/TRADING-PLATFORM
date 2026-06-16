import React from 'react'

function Hero() {
    return ( 
        <div className='container mt-5 text-center'>
            <div className='text-center'>
                <h4 className='text-body-secondary'>We pioneered the discount broking model in India. <br />
                    
                    Now, we are breaking ground with our technology.

                </h4>
               

            </div>

             <hr  className=" w-100 mt-5"  style={{
    width: "100%",
    marginTop: "50px"
  }} />

  <div className='row mt-5'>
    <div className='col-5 d-flex justify-content-between '>
        <p className=' text-start'  style={{ lineHeight: "2" ,fontSize: "1.2rem" }}>We kick-started operations o
        n the 15th of August, 2010 with the goal of breaking all barriers that tr
        aders and investors face in India in terms of cost, 
        support, and technology. We named the company Zerodha, 
        a combination of Zero and "Rodha", the Sanskrit word for 
        barrier.

Today, our disruptive pricing models and in-house tec

hnology have made us the biggest stock broker in India.

Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
</p></div>
    <div className='col-5'>
        <p  className=' text-start'  style={{ lineHeight: "2" ,fontSize: "1.2rem" }}>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.

Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.

And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.

</p>
    </div>
  </div>
        </div>
     );
}

export default Hero;