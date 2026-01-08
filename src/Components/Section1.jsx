import Sec1 from "./Sec1";
import Prosub from "./Prosub";

const Section1 = () => {
  return (
    <div 
      className="mx-auto w-100 p-0    text-start position-relative" 
      style={{ 
         minHeight: "100vh", 
        background: "linear-gradient(to left, rgb(31 43 101), rgb(113 64 110))",
        paddingBottom: "100px"  
      }}
    >
      
      


      <div 
        className="row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3 gx-4 gy-4 m-auto align-content-start" 
        style={{ width: "87%" }}
      >
        <div className="col">
          <Sec1 x="Project 1" y="simple design with HTML & CSS" z="https://i.pinimg.com/1200x/ac/6a/59/ac6a59f179de40685f22c18a8c073649.jpg" />
        </div>
        <div className="col">
          <Sec1 x="Project 2" y="E-commerce design" z="https://i.pinimg.com/1200x/9e/b1/53/9eb15363cdec6b577f9aafacd57fcd90.jpg" />
        </div>
        <div className="col">
          <Sec1 x="Project 3" y="Bootstrap landing page" z="https://i.pinimg.com/736x/6b/13/b1/6b13b11432197f50d066724aa44c995a.jpg" />
        </div>
        <div className="col">
          <Sec1 x="Project 4" y="Dashboard UI" z="https://i.pinimg.com/1200x/6e/64/cf/6e64cf6c3cb69eaca4fae3cc9197794d.jpg" />
        </div>
        <div className="col">
          <Sec1 x="Project 5" y="SoundSphere" z="https://i.pinimg.com/736x/27/3e/5e/273e5eec1dbfc22c90886368a5fb2969.jpg" />
        </div>
        <div className="col">
          <Sec1 x="Project 6" y="Next.js website" z="https://i.pinimg.com/736x/ae/f2/3c/aef23cb574b5e264ee42f3822c80f79d.jpg" />
        </div>

      </div>

              <Prosub />
     </div>
  );
};

export default Section1;