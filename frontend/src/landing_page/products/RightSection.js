import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore
}) {
  return (
    <div className='container mt-3'>
            <div className='row align-items-center'>
                <div className='col-md-6 text-center'>
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div>
                    <a href={learnMore} style={{textDecoration:"none"}}>Learn More<i class="fa-solid fa-arrow-right-long"></i></a>
                    </div>
                </div>
                <div className='col-md-6 text-center'>
                    <img src={imageURL} className='p-5'/>
                </div>
            </div>
        </div>
  );
}
export default RightSection;
