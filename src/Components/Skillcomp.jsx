
const Skillcomp = ({ x, y, z }) => {
  return (
    <div className="text-center p-2 ">
      <div className="position-relative d-inline-block w-100  " style={{ maxWidth: "200px" }}>
         <svg viewBox="0 0 250 250" className="w-100 h-auto">
          <circle cx="125" cy="125" r="90" fill="none" stroke="#222" strokeWidth="20" />
          <circle
            className="progress-circle"
            cx="125"
            cy="125"
            r="90"
            fill="none"
            stroke="#980cb4ff"
            strokeWidth="20"
            strokeDasharray="565"
            strokeDashoffset={x}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.5s ease" }}  
          />
        </svg>
        <div className="position-absolute top-50 start-50 translate-middle">
          <h2 className="text-white m-0 fs-2">{y}</h2>
        </div>
      </div>
      <h4 className="mt-2 text-white">{z}</h4>
    </div>
  );
};

export default Skillcomp