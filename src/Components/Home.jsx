import { useEffect, useState } from "react";
import Skills from './Skills';
import Projects from './Projects';
import Footer from './Footer';

const Home = () => {
  const [scrollValue, setScrollValue] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollValue(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const getHomeBackground = () => {
    if (scrollValue > 1000) {
      return "#1f1a1aff"; 
      
    } else {
      return "#000000ff";  
      

    }
  };
  return (
  <div className='container-fluid  home d-flex flex-column  align-items-center px-0 ' style={{ 
        backgroundColor: getHomeBackground(), 
        transition: "background-color 0.8s ease",  
        minHeight: "100vh" 
      }}>
 <div id="skill" className="text-center  sk x text-light pb-5  pt-4 skc "   style= {{ backgroundColor:"#343a40" }  }>
        <Skills />
      </div>
      
      <div id="project" className="w-100">
        <Projects />
      </div>
        <Footer />
</div>



    
  )
  
}

export default Home