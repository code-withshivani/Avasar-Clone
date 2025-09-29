import React from "react";
import { ArrowRight } from "lucide-react";
import "./CompleteProfile.css";  

const Favouritestore = () => {
  return (
    <div className="complete-profile-container">
      <div className="complete-profile" style={{borderLeft:"5px solid rgb(0,184,133)"}}>
        <div className="your-profile">
          <h6>Unable to locate your favorite store? Let us know, we will have <br/> that for you.</h6>
        </div>
        <a href="/feedback" className="next-click" style={{background:"rgb(0,184,133)"}}>
          <ArrowRight className="icon"/>
        </a>
      </div>
    </div>
  );
};

export default Favouritestore;
