import React from "react";
import { ArrowRight } from "lucide-react";
import "./CompleteProfile.css";  

const CompleteProfile = () => {
  return (
    <div className="complete-profile-container">
      <div className="complete-profile">
        <div className="your-profile">
          <h6>Get up to 25 Avasar Coins by completing  your profile</h6>
        </div>
        <a href="/feedback" className="next-click">
          <ArrowRight className="icon" />
        </a>
      </div>
    </div>
  );
};

export default CompleteProfile;
