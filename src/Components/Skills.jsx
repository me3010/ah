import { useState } from "react";
import Skillcomp from "./Skillcomp";

const skills = [
  { x: "56.5", y: "90%", z: "CSS3" },
  { x: "85", y: "85%", z: "JavaScript" },
  { x: "113", y: "80%", z: "React JS" },
  { x: "56.5", y: "90%", z: "Bootstrap" },
  { x: "56.5", y: "90%", z: "Next.js" },
  { x: "28", y: "95%", z: "HTML5" },
];

const Skills = () => {
  const [start, setStart] = useState(0);

  const next = () => {
    setStart((prev) => (prev + 1) % skills.length);
  };

  const prev = () => {
    setStart((prev) => (prev - 1 + skills.length) % skills.length);
  };

  const visibleSkills = [
    skills[start],
    skills[(start + 1) % skills.length],
    skills[(start + 2) % skills.length],
  ];

  return (
    <div className="x mb-5 text-center m-auto">
  <h1>Skills</h1>
  <h5 className="pb-5">You Can See My Skills Here</h5>

   <div className="d-flex align-items-center  justify-content-center gap-2   w-100">
    
     <button className="btn bg-gradient rounded-circle p-3" onClick={prev} style={{zIndex: 10}}>
      <i className="fas fa-chevron-left text-light"></i>
    </button>

     <div className="row w-100 justify-content-center m-0 flex-nowrap overflow-hidden">
      {visibleSkills.map((skill, index) => (
         <div className="col-12 col-md-4 flex-shrink-0" key={index}>
          <Skillcomp {...skill} />
        </div>
      ))}
    </div>

     <button className="btn bg-gradient rounded-circle p-3" onClick={next} style={{zIndex: 10}}>
      <i className="fas fa-chevron-right text-light"></i>
    </button>

  </div>
</div>
  );
};

export default Skills;
