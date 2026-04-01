import React, { useState } from 'react';

function RSVPModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', attend: '', guests: '1' });

  function handleChange(e) {
    setForm({ ...form, [e.target.id]: e.target.value });
  }

  function handleSubmit() {
    if (!form.name.trim() || !form.attend) {
      alert('කරුණාකර සියලු තොරතුරු ඇතුළත් කරන්ල.');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setForm({ name: '', phone: '', attend: '', guests: '1' });
    }, 3000);
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  if (!isOpen) return null;

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={handleOverlayClick}>
      <div className="modal-sheet">
        <button className="close-modal" onClick={onClose}>✕</button>
        <div className="modal-handle"></div>

        {!submitted ? (
          <>
            <h3 className="modal-title">ආරාධනය තහවුරු කරන්ල</h3>
            <div className="form-group">
              <label>ඔබගේ නම</label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleChange}
                placeholder="ඔබගේ නම ඇතුළත් කරන්ල"
              />
            </div>
            <div className="form-group">
              <label>දුරකථන අංකය</label>
              <input
                type="tel"
                id="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="07X XXX XXXX"
              />
            </div>
            <div className="form-group">
              <label>සහභාගිතාව</label>
              <select id="attend" value={form.attend} onChange={handleChange}>
                <option value="">තෝරන්ල...</option>
                <option value="yes">ඔව්, එන්නෙ!</option>
                <option value="maybe">සිදු වේ</option>
                <option value="no">නොයෙ, සමාවෙන්ල</option>
              </select>
            </div>
            <div className="form-group">
              <label>පැමිණෙන අය ගණන</label>
              <select id="guests" value={form.guests} onChange={handleChange}>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4+</option>
              </select>
            </div>
            <button className="submit-btn" onClick={handleSubmit}>
              ප‍්‍රමාණය යවන්ල 💌
            </button>
          </>
        ) : (
          <div className="success-msg">
            <div className="check">💌</div>
            <p>ඔබගේ ප‍්‍රතිචාරය ලැබිණි!<br />ඔබ සමඟ සිටීමට ඉතා සතුටු වෙනවා. 🌸</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default RSVPModal;