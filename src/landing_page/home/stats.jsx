import React from 'react'
function Stats() {
    return ( 
        <div className='container p-5'>
            <div className='row p-5'>
                <div className='col-6 p-3 '>
                    <h1> Trust with Confidence</h1> 
                    <h2 className='fs-4'>Customer-first always</h2>
                    <p style={{ margin: "4px 0" }} > Thats why 1.3+ core customers trust Zerodha with </p>
                       <p style={{ margin: "4px 0" }}>  rs 3.5 lakh core worth of investments</p>
                                        <h2 className='fs-4'> No spam or gimmicks</h2>
                    <p style={{ margin: "5px 0" }}> No gimmicks spam,"gamification",or annoying push </p>
                    <p style={{ margin: "5px 0" }}>    notifications High quality apps thats you use at your pace,the way you like.
                    </p>
                                        <h2 className='fs-4'>The Zerodha universe </h2>
                    <p style={{ margin: "5px 0" }}> Not just app,but a whole ecosystem our investments in  </p>
                       
                       <p style={{ margin: "5px 0" }}> 30+ fintech startup offer you tailored services specific to your need.
                    </p>
                      <h2 className='fs-4'> Do better with money</h2>
                      <p style={{ margin: "5px 0" }}> With initiatives like Nudge and kill switch,we </p>
                      <p style={{ margin: "5px 0" }}>We don't just facillite transactions, byt actively help you do better with your money</p>

                    </div>
                <div className='col-6'>
                    <img src="\public\ecosystem.png" alt=""  style={{width:"90%"}} />
                    <div className='text-center'>
                         <a href="" className='mr-5'>Explore our products </a>
                         <a href="" className='mx-5'> Try Kits Demo</a>
                        </div>  
                        </div>

            </div>
        </div>
     );
}

export default Stats;