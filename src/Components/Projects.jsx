import { NavLink, Outlet } from "react-router-dom";
const Projects = () => {
  return (
    <div className='projects-section w-100   text-light pt-4  mt-2  text-center position-relative '  style= { {background: "linear-gradient(to left, rgb(31 43 101), rgb(113 64 110))" }}>
      <h1 className="my-3"> My Projects</h1>
     <h5 className=" text-capitalize">My name is Menna, I live in Menofia, Shebin Al_Kom Center,These are some of my projects.
     </h5>

  <div class="row  m-auto w-75 rounded-pill border  border-1 border-light mt-5    " style= {{ backgroundColor:"#343a40" }} >
    <div class="col  p-1   position-relative j" tabIndex="0">
  
<NavLink className=' btn mt-1 w-100 border-0  fs-5 fw-bold  text-light '  to='/project/1sec' >1st Section </NavLink>   
 </div>
    <div class="col border  border-light border-bottom-0 border-top-0 p-1 j1 position-relative"  to={'/2sec'}>
<NavLink className=' btn mt-1 w-100 border-0  fs-5 fw-bold  text-light'  to='/project/2sec'>2nd Section </NavLink>   
    </div>
    <div class="col  p-1 position-relative j2" >
<NavLink className='  btn mt-1 w-100 border-0  fs-5 fw-bold text-light' to='/project/3sec'>3rd Section </NavLink>   
    </div>
  </div>
<Outlet/> 

 
 
</div>    
  );
};

export default Projects;