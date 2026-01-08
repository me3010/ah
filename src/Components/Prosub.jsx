import React from 'react';

const Prosub = () => {
  return (
    <div 
      className='bg-light py-5 px-4 text-dark rounded-5 shadow-lg mx-auto position-relative z-3' 
      style={{ 
        width: "87%", 
        minHeight: "200px",

        marginTop: "80px", 
        marginBottom: "-100px" 
      }}
    >
      <div className="row row-cols-1  row-cols-lg-2 g-4 align-items-center  m-auto x m-0">
        
        <div className="col text-center text-lg-start">
          <h2 className="fw-bold fs-3">
            See My Projects At Once & Leave Here your E-mail Address 
          </h2>
        </div>

        <div className="col">
          <div className="input-group rounded-4  p-1 bg-white shadow-sm rr"      >
            <input 
              type="email" 
              className="form-control p-3   border-0 shadow-none bg-transparent" 
              placeholder="Email Address" 
              style={{ outline: "none" }}
            />
            <button 
              className="btn px-4 px-md-5 rounded-4 fw-bolder text-white" 
              type="button"
              style={{ 
                background: "linear-gradient(to left, #3a52cc, #b515ab)", 
                border: "none" 
              }}
            >
              Submit
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default Prosub;