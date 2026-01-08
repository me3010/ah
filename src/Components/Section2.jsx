import Prosub from "./Prosub"

const Section2 = () => {
  return (
<div className=" mx-auto w-100 p-0    text-start" style={{
   marginTop: "98px",
    backgroundImage: `url("https://i.pinimg.com/1200x/9b/d8/83/9bd88329471f8b27e652d7672ae55a58.jpg")`,
    backgroundSize: "cover", 
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed", 
    minHeight: "125vh", 

  }} >
    <div className="row row-cols-2 g-4    mx-auto x p-0 " >
  <div className="col    ">
<img src="https://i.pinimg.com/736x/1f/00/78/1f00789a2856f593e81635602b7c640b.jpg" alt="" width={"100%"} height={"100%"} className="gg" />
  </div>
  <div className="col pt-4 " >
    <h1 className=' fw-bolder'>Get In Touch</h1>
    <form className="row g-2 mt-3">
  <div className=" col-12 col-md-12 col-sm-12 col-lg-6 ">
    <input type="text" className="form-control p-3 rounded-4 fw-bolder custom-input" placeholder="First Name"  />
  </div>
  <div className=" col-12 col-md-12 col-sm-12  col-lg-6 ">
    <input type="text" className="form-control p-3 rounded-4 fw-bolder custom-input" placeholder="Last Name" />
  </div>
  <div className="col-12 col-md-12 col-sm-12  col-lg-6 ">
    <input type="email" className="form-control p-3 rounded-4 fw-bolder  custom-input"  placeholder="Email Address"/>
  </div>
  <div className="col-12 col-md-12 col-lg-6 col-sm-12  ">
    <input type="text" className="form-control p-3 rounded-4 fw-bolder custom-input"  placeholder="Phone No."/>
  </div>
  
  <div className="col-12 px-2"> 
   <textarea 
    className="form-control p-3 rounded-4 fw-bolder custom-input   w-100" 
    rows="10" 
    placeholder="Message"
    style={{ minWidth: "100%" }}  
  />
</div>
</form>
    <button  className="bg-light  btn fw-bolder  border-0 mt-4 py-3  px-5 rounded-0  fs-5 u position-relative"> <span> Send</span>
 </button> 

  </div>
  </div>
    <Prosub/>

</div>  )
}

export default Section2