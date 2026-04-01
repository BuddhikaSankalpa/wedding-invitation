import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Landing from './components/Landing';
import CoupleIllustration from './components/CoupleIllustration';
import Countdown from './components/Countdown';
import RSVPModal from './components/RSVPModal';

//thsis my new update
function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showInvitation, setShowInvitation] = useState(false);
  const [landingHide, setLandingHide] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const invitationRef = useRef(null);

  function openInvitation() {
    setLandingHide(true);
    setTimeout(() => {
      setIsOpen(true);
      requestAnimationFrame(() => {
        setShowInvitation(true);
      });
    }, 800);
  }

  // Scroll reveal using IntersectionObserver
  useEffect(() => {
    if (!showInvitation) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    const revealEls = document.querySelectorAll('.reveal');
    revealEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [showInvitation]);

  return (
    <>
      {/* Landing Screen */}
      {!isOpen && (
        <div className={`landing ${landingHide ? 'hide' : ''}`}>
          <div className="envelope-bg"></div>
          <div className="fold-lines"></div>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="petal"></div>
          ))}
          <div className="landing-content">
            <p className="landing-top-line">Wedding Invitation</p>
            <div className="landing-names">නදීෂා &amp; කසුන්</div>
            <div className="gold-divider"></div>
            <button className="tap-btn" onClick={openInvitation}>
              TAP TO OPEN
            </button>
          </div>
        </div>
      )}

      {/* Main Invitation */}
      <div
        ref={invitationRef}
        className={`invitation ${showInvitation ? 'show' : ''}`}
      >
        {/* HERO */}
        <section className="section hero">
          <p className="hero-subtitle">🌸 සුභ මංගලට් 🌸</p>
          <div className="hero-title">නදීෂා</div>
          <div className="hero-and">සහා</div>
          <div className="hero-title">කසුන්</div>
          <CoupleIllustration />
          <div className="gold-divider"></div>
          <p className="scroll-hint reveal">↓ &nbsp; scroll down for more &nbsp; ↓</p>
        </section>

        {/* SAVE THE DATE */}
        <section className="section save-date reveal">
          <p className="save-date-label">Save The Date</p>
          <div className="save-date-number">15 . 08 . 2026</div>
          <div className="decorative-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </section>

        {/* MESSAGE */}
        <section className="section message-section reveal">
          <h2 className="section-title">ආරාධනයයි!</h2>
          <p className="sinhala-text">
            අපගේ සදාකාලික බැඳීමේ සුභ ආරම්භය නිමිති කරමින්, ගරු
          </p>
          <div className="couple-names-fancy">Mr &amp; Mrs Dissanayaka</div>
          <p className="sinhala-text">
            ඔබව අපගේ මංගල් උත්සවයට ඉතාමත් ආදරෙන් ආරාධනා කරමු.
            <br /><br />
            අපි දෙදෙනා ඕස්ව මේ සුන්දර ජීවිතයට ගමන ආරම්භ කරන මේ මොහොතේ,
            ඔබගේ ආදරය සහ ආශීර්වාදය අප් සමඟ ඇතිවේ.
          </p>
          <div className="gold-divider"></div>
        </section>

        {/* VENUE */}
        <section className="section venue-section reveal">
          <h2 className="section-title">ආරාධිත උත්සවය</h2>
          <div className="venue-card">
            <div className="venue-name">හිල්ටන් කොළඹ</div>
            <div className="venue-time">ප.ව. 10:00</div>
            <p className="venue-address">
              Hilton Colombo, 2 Sir Chittampalam A Gardiner Mawatha, Colombo 02
            </p>
            <a
              className="map-btn"
              href="https://maps.google.com/?q=Hilton+Colombo"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 Google Maps හරහා විවෘත කරන්න
            </a>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="section timeline-section reveal">
          <h2 className="section-title">මංගල දවස . . .</h2>
          <div className="timeline">
            {[
              { time: 'ප.ව. 10:00', event: 'මතෙමාල\nමහාගේ ළඟමස', left: true },
              { time: 'ප.ව. 10', event: 'පෙරුම් වාරිත', left: false },
              { time: 'ප.ව. 12:00', event: 'ආශීර්වාද හා\nසාම්ප්‍රදායික\nනාතාන', left: true },
              { time: 'ප.ව. 01:00', event: 'දිවා ආහාරය', left: false },
              { time: 'ප.ව. 02:30', event: 'නර්තන\nවේදිකාව\nවිවෘත කිරීම', left: true },
              { time: 'ප.ව. 04:00', event: 'රාත්‍රී ආහාරය\nසහ සෙල්ලම', left: false },
            ].map((item, idx) => (
              <div key={idx} className="tl-item">
                {item.left ? (
                  <>
                    <div className="tl-content">
                      <div className="tl-time">{item.time}</div>
                      <div className="tl-event" style={{ whiteSpace: 'pre-line' }}>{item.event}</div>
                    </div>
                    <div className="tl-dot"></div>
                    <div className="tl-content"></div>
                  </>
                ) : (
                  <>
                    <div className="tl-content"></div>
                    <div className="tl-dot"></div>
                    <div className="tl-content">
                      <div className="tl-time">{item.time}</div>
                      <div className="tl-event" style={{ whiteSpace: 'pre-line' }}>{item.event}</div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* COUNTDOWN */}
        <Countdown />

        {/* RSVP */}
        <section className="section rsvp-section reveal">
          <h2 className="section-title">ප‍්‍රමාණය තහවුරු කරන්න</h2>
          <p className="rsvp-note">කරුණාකර පහත ලිංකයෙන් RSVP කරන්න</p>
          <p className="rsvp-deadline">(before 10th May 2026)</p>

          <div className="rsvp-buttons">
            <a
              className="cal-btn"
              href="https://calendar.google.com/calendar/r/eventedit?text=නදීෂා+%26+කසුන්+විවාහ+උත්සවය&dates=20260815T040000Z/20260815T120000Z&details=Hilton+Colombo&location=Hilton+Colombo"
              target="_blank"
              rel="noopener noreferrer"
            >
              📅 &nbsp; Add to Google Calendar
            </a>
            <button className="rsvp-btn" onClick={() => setRsvpOpen(true)}>
              ✉️ &nbsp; ප‍්‍රමාණය තහවුරු කරන්ත
            </button>
          </div>

          <div className="footer-names">නදීෂා &amp; කසුන් — 2026</div>
        </section>
      </div>

      {/* RSVP Modal */}
      <RSVPModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </>
  );
}

export default App;