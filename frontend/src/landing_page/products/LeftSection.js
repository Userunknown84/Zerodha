import React from 'react';

function LeftSection({imageURL, productName, productDescription,tryDemo,learnMore,googlePlay,appStore}){
    return(
        <div className='container mt-5'>
            <div className='row align-items-center'>
                <div className='col-md-6 text-center'>
                    <img src={imageURL} className='p-5'/>
                </div>
                <div className='col-md-6  p-5'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div className="d-flex gap-4">
                    <a href={tryDemo}style={{textDecoration:"none"}}>Try Demo<i class="fa-solid fa-arrow-right-long"></i></a>
                    <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none"}}>Learn More<i class="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                    <div  className="mt-4 d-flex gap-4">
                    <a href={googlePlay}><img src="Images/googlePlayBadge.svg"/></a>
                    <a href={appStore} style={{marginLeft:"50px"}}><img src="Images/appStoreBadge.svg"/></a>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default LeftSection;