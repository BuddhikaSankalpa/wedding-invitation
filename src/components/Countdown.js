import React, { useState, useEffect } from 'react';

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: '—', hours: '—', mins: '—', secs: '—' });

  useEffect(() => {
    const target = new Date('2026-08-15T10:00:00').getTime();

    function update() {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ days: '0', hours: '00', mins: '00', secs: '00' });
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft({
        days: String(d),
        hours: String(h).padStart(2, '0'),
        mins: String(m).padStart(2, '0'),
        secs: String(s).padStart(2, '0'),
      });
    }

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section countdown-section reveal">
      <p className="countdown-title">සදාකාලිත බැඳීමට තවත් දිය තිහිරයෙත්...</p>
      <div className="countdown-grid">
        <div className="cd-unit">
          <span className="cd-num">{timeLeft.days}</span>
          <span className="cd-label">දිය</span>
        </div>
        <div className="cd-sep">:</div>
        <div className="cd-unit">
          <span className="cd-num">{timeLeft.hours}</span>
          <span className="cd-label">පැය</span>
        </div>
        <div className="cd-sep">:</div>
        <div className="cd-unit">
          <span className="cd-num">{timeLeft.mins}</span>
          <span className="cd-label">මිනිත්තු</span>
        </div>
        <div className="cd-sep">:</div>
        <div className="cd-unit">
          <span className="cd-num">{timeLeft.secs}</span>
          <span className="cd-label">තත්පර</span>
        </div>
      </div>
      <p className="countdown-subtitle">
        අපගේ විශේෂ දිනවට ඔබව අප සමඟ එකතුවීමට ආරාධනා කරමු
      </p>
    </section>
  );
}

export default Countdown;