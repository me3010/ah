import React from 'react';

const Sec1 = ({ x, y,z }) => {
  return (
    <div className=" bg-light-subtle p-0 rounded-4   ss position-relative overflow-hidden">
      
      <img
        src={z}
        alt="Project"
        className="w-100 rounded-4 h-100"
      />

      <div className="card-body position-absolute top-100 start-50 opacity-0 w-100 translate-middle text-center text-light z-3 sd">
        <h3 className="fw-bold mb-2">{x}</h3>
        <p className="text-capitalize small fs-5">{y}</p>
      </div>

    </div>
  );
};

export default Sec1;
