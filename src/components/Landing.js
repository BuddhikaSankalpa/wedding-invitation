import React from 'react';

function Landing({ onOpen }) {
  return (
    <div className="landing" id="landing">
      <div className="envelope-bg"></div>
      <div className="fold-lines"></div>
      {[...Array(8)].map((_, i) => (
        <div key={i} className="petal"></div>
      ))}
      <div className="landing-content">
        <p className="landing-top-line">Wedding Invitation</p>
        <div className="landing-names">නදීෂා &amp; කසුන්</div>
        <div className="gold-divider"></div>
        <button className="tap-btn" onClick={onOpen}>TAP TO OPEN</button>
      </div>
    </div>
  );
}

export default Landing;