import React from 'react';

function Hero(){
    return(
        <section className='container-fluid' id='supportHero'>
            <div className='p-5 ' id='supportWrapper'>
               <h4>Support Portal</h4>
               <a href='' style={{color:"white"}}>Track Tickets</a>
            </div>
            <div className='row p-5 mx-5' >
                <div className='col-6 p-5 ml-3' >
                    <h1 className='fs-3'>Search for an answer or browser help topics to create a ticket</h1>
                    <input className="mb-3"placeholder='Eg. how do i activate F&O,why is my order getting rejected'/><br/>
                    <a href=''>Track account opening</a>
                    <a href=''>Track segment activation</a>
                    <a href=''>Intraday margins</a>
                    <a href=''>Kite user manual</a>
               </div>
               <div className='col-6 p-5  ' >
                    <h1 className='fs-3'>Featured</h1>
                    <ol>
                        <li className='mb-2'><a href=''>Current Takeovers and Delisting - January 2024</a><br/></li>
                        <li><a href=''>Latest Intraday leverages - MIS & CO</a></li>
                    </ol>
               </div>
            </div>
        </section>
    );
}
export default Hero;