import React from 'react'

const Footer = () => {
  return (
<div className="w-100  py-5   position-relative" style={{
    backgroundImage: `url("https://i.pinimg.com/1200x/13/16/b1/1316b16b85bca4cd27c602edfd3d7311.jpg")`,
    backgroundSize: "cover", 
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed", 
    backgroundColor:" black",
    minHeight: "350px", 
  }}>
   
 <div className="row gy-4    m-auto py-3    align-content-end text-light " style={{ width: "87%", minHeight: "300px",
   
  }}>
    <div className=" col-6 mt-2 d-flex   align-items-end">
 <a href="" className='text-decoration-none   text-light '> <h1 > Portifolio</h1>  </a> 
 
    </div>
      <div className=" col-6  d-flex justify-content-end  align-items-end"  >

<a   className='link-light fw-bolder d-inline-block text-decoration-none   fs-5 z border border-light ms-4 rounded-circle 
  text-center ' > <i className="fab fa-linkedin-in"></i></a>
<a    className='link-light fw-bolder d-inline-block text-decoration-none   fs-5 z border border-light ms-2  rounded-circle 
  text-center '  > <i className="fab fa-github"></i></a>

<a     className='link-light fw-bolder d-inline-block text-decoration-none   fs-5 z border border-light ms-2 rounded-circle 
   text-center' > <i className="fab fa-facebook-f"></i></a>
    
     <a    className='link-light fw-bolder d-inline-block text-decoration-none   fs-5 z border border-light  ms-2  rounded-circle 
        text-center' >  <i className="fab fa-instagram"></i></a>

  </div>

  <div className=" col-12 d-flex   justify-content-end  ">
<p className='fs-5 '> --&copy;Copyrights 2024--All Rights Reserved Here by Menna Aetf</p>  
    </div>
    
  </div>

</div>
  )
}

export default Footer