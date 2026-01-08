import { useEffect, useState } from "react";

const Head1 = () => {
  const [scrollValue, setScrollValue] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollValue(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getBackgroundColor = () => {
    if (scrollValue > 2000) return "black";
    if (scrollValue > 1500) return "#5b2b55";
    if (scrollValue > 50) return "black";
    return "transparent";
  };

  return (
    <nav
      className={`container-fluid navbar navbar-expand-lg fixed-top header    ${scrollValue > 50 ? "scrolled" : ""}`}
      style={{ 
        minHeight: "95px",
        backgroundColor: getBackgroundColor(),
        transition: "background-color 0.5s ease",
        padding: "0 15px"  
      }}
    >
       <div className="row m-auto  align-items-center  flex-sm-column  xx align-items-sm-start   justify-content-between align-items-md-start    flex-lg-row    x  fl
        flex-nowrap">
        
         <a className="navbar-brand text-light col-auto    " href="#">
          <h1 className=" xxxx    mt-lg-2 pt-1 " style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}>Portfolio</h1>
        </a>

         <button 
          className="navbar-toggler col-auto border-light  bg-black  ms-auto  xxx
           text-light   " 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNavDropdown" 
          aria-controls="navbarNavDropdown" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
          style={{ filter: "invert(1)" }}  
          
        >
          <span className="navbar-toggler-icon"></span>
        </button>

         <div className="collapse navbar-collapse col-lg-auto   mt-lg-2   mt-xxl-3  pt-1
          
           flex-sm-column 
           " id="navbarNavDropdown">
          <ul className="navbar-nav align-items-center text-center  ms-auto">
            <li className="nav-item w-100">
              <a className="nav-link text-light fw-bolder f fs-5 px-3  " href="/#">Home</a>
            </li>
            <li className="nav-item w-100 " >
              <a className="nav-link text-light fw-bolder f fs-5 px-3" href='/#skill'>Skills</a>
            </li>
            <li className="nav-item w-100">
              <a className="nav-link text-light fw-bolder fs-5 px-3" href='/#project'>Project</a>
            </li>

             <li className="nav-item d-flex justify-content-center my-2 my-lg-0 w-100 ">
              <a className="nav-link text-light border border-light mx-1 z rounded-circle p-2"  href="#" style={{width:"40px", height:"40px"}}><i className="fab fa-linkedin-in"></i></a>
              <a className="nav-link text-light border border-light mx-1 z rounded-circle p-2" href="#" style={{width:"40px", height:"40px"}}><i className="fab fa-github"></i></a>
              <a className="nav-link text-light border border-light mx-1 z rounded-circle p-2" href="#"style={{width:"40px", height:"40px"}}><i className="fab fa-facebook-f"></i></a>
                            <a className="nav-link text-light border  z border-light mx-1 rounded-circle p-2" href="#" style={{width:"40px", height:"40px"}}><i className="fab fa-instagram"></i></a>

            </li>

            <li className="nav-item w-100">
              <a className="nav-link text-light fw-bolder btn border border-light ms-lg-3 fs-5 px-4 py-2 rounded-0 text-nowrap b">
                <span>Contact Me</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Head1;