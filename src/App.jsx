import { useEffect, useRef, useState } from 'react';
import { roadSigns } from './data/roadSigns.js';
import { identifyRoadSign } from './services/roadSignModel.js';

const roles = [
  { id: 'pedestrian', label: 'Pedestrian', icon: '🚶' },
  { id: 'passenger', label: 'Passenger', icon: '🧑‍🤝‍🧑' },
  { id: 'driver', label: 'Driver', icon: '🚘' },
];

function speak(text) {
  if (!('speechSynthesis' in window)) {
    window.alert('Spoken audio is not available in this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

function App() {
  const [activeRole, setActiveRole] = useState('pedestrian');
  const [activeTab, setActiveTab] = useState('scan');
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedSign, setExpandedSign] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => () => {
    if (image?.url) URL.revokeObjectURL(image.url);
  }, [image]);

  function selectImage(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file, such as JPG, PNG, or WEBP.');
      return;
    }
    setImage({ file, url: URL.createObjectURL(file) });
    setResult(null);
    setError('');
  }

  async function identify() {
    if (!image) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const prediction = await identifyRoadSign(image.file);
      if (prediction.status === 'unavailable') {
        setResult({ status: 'unavailable', message: prediction.message });
      } else {
        const sign = roadSigns.find((item) => item.id === prediction.label);
        setResult(sign
          ? { status: 'success', sign, confidence: prediction.confidence }
          : { status: 'unknown', label: prediction.label, confidence: prediction.confidence });
      }
    } catch (requestError) {
      setError(requestError.message || 'Could not identify this image. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const driverSelected = activeRole === 'driver';

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="GLEAN-GUARD home">
          <span className="brand-mark" aria-hidden="true">G</span>
          <span>GLEAN<span className="brand-light">-GUARD</span></span>
        </a>
        <span className="model-pill"><span className="status-dot" /> AI model: not connected</span>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">ROAD SIGN ASSISTANT</p>
            <h1>Know the sign.<br /><span>Know what to do.</span></h1>
            <p className="hero-text">Clear, simple road-sign explanations with audio support—made for everyone on the road.</p>
            <div className="safety-note"><span aria-hidden="true">ⓘ</span><span>Use the scanner only when walking, riding as a passenger, or safely parked. Never use your phone while driving.</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="road-sign sign-octagon"><span>STOP</span></div>
            <div className="art-spark spark-one">✦</div><div className="art-spark spark-two">✦</div>
            <div className="art-caption">Understand signs<br />in a simple way</div>
          </div>
        </section>

        <section className="role-section" aria-labelledby="role-heading">
          <div className="section-heading compact-heading">
            <div><p className="eyebrow">MADE FOR ROAD USERS</p><h2 id="role-heading">How are you using GLEAN-GUARD?</h2></div>
          </div>
          <div className="role-picker" role="tablist" aria-label="Choose your role">
            {roles.map((role) => (
              <button key={role.id} className={`role-option ${activeRole === role.id ? 'selected' : ''}`} role="tab" aria-selected={activeRole === role.id} onClick={() => setActiveRole(role.id)}>
                <span className="role-icon" aria-hidden="true">{role.icon}</span><span>{role.label}</span>
              </button>
            ))}
          </div>
          {driverSelected && <p className="driver-reminder"><strong>For drivers:</strong> scan only before your trip or when safely parked. This prototype does not provide live driving alerts.</p>}
        </section>

        <nav className="main-tabs" aria-label="App sections">
          <button className={activeTab === 'scan' ? 'tab active' : 'tab'} onClick={() => setActiveTab('scan')}>�� <span>Scan a sign</span></button>
          <button className={activeTab === 'learn' ? 'tab active' : 'tab'} onClick={() => setActiveTab('learn')}>▤ <span>Learn signs</span></button>
        </nav>

        {activeTab === 'scan' ? (
          <section className="scan-layout">
            <div className="panel upload-panel">
              <div className="panel-heading"><div><p className="eyebrow">IMAGE CHECK</p><h2>What does this sign mean?</h2></div><span className="step-number">01</span></div>
              <p className="muted">Take a clear photo or choose one from your device. Good light and a view of the full sign help.</p>
              <input ref={inputRef} className="file-input" type="file" accept="image/*" capture="environment" onChange={(event) => selectImage(event.target.files?.[0])} aria-label="Take or choose a road sign image" />
              {!image ? (
                <button className="dropzone" onClick={() => inputRef.current?.click()}>
                  <span className="camera-icon" aria-hidden="true">▣</span><strong>Take a photo or upload an image</strong><span>Tap here to open your camera or photo library</span><span className="choose-button">Choose an image</span>
                </button>
              ) : (
                <div className="preview-wrap"><img src={image.url} alt="Selected road sign for checking" /><button className="change-photo" onClick={() => inputRef.current?.click()}>Choose a different image</button></div>
              )}
              <button className="primary-button identify-button" disabled={!image || loading} onClick={identify}>{loading ? <><span className="spinner" /> Checking…</> : 'Identify this sign'}</button>
              {error && <p className="message error-message" role="alert">{error}</p>}
              {result?.status === 'unavailable' && <div className="message info-message" role="status"><strong>Image ready — AI not connected yet</strong><span>{result.message} The learning guide below is available now.</span></div>}
              {result?.status === 'unknown' && <div className="message warning-message" role="status"><strong>Sign not in the current guide</strong><span>The model returned “{result.label}” ({Math.round(result.confidence * 100)}% confidence), but there is no verified explanation for it yet. Please check an official local source.</span></div>}
              {result?.status === 'success' && (
                <div className="result-card" role="status">
                  <div className={`mini-sign ${result.sign.color}`} aria-hidden="true">{result.sign.symbol}</div>
                  <div className="result-copy"><p className="eyebrow">POSSIBLE MATCH · {Math.round(result.confidence * 100)}% CONFIDENCE</p><h3>{result.sign.name}</h3><p><strong>Meaning:</strong> {result.sign.meaning}</p><p><strong>What to do:</strong> {result.sign.action}</p><button className="audio-button" onClick={() => speak(`${result.sign.name}. ${result.sign.meaning} What to do: ${result.sign.action}`)}>�� Hear explanation</button></div>
                </div>
              )}
            </div>
            <aside className="panel how-panel"><span className="how-icon">✦</span><p className="eyebrow">HOW IT WORKS</p><h3>Simple help, one sign at a time.</h3><ol><li><span>1</span><div><strong>Show the sign</strong><p>Take or choose a photo when it is safe.</p></div></li><li><span>2</span><div><strong>Get an explanation</strong><p>The connected model finds a sign and matches it to a guide.</p></div></li><li><span>3</span><div><strong>Listen or read</strong><p>Use a short explanation and optional spoken audio.</p></div></li></ol><div className="privacy-note">Your photo is sent to a model service only after you press “Identify” and configure that service.</div></aside>
          </section>
        ) : (
          <section className="learn-section">
            <div className="learn-intro"><div><p className="eyebrow">QUICK LEARNING GUIDE</p><h2>Learn the signs before you need them.</h2><p className="muted">Tap a card to read a simple explanation. Use the speaker button to hear it.</p></div><span className="learn-badge">{roadSigns.length} starter signs</span></div>
            <div className="sign-grid">
              {roadSigns.map((sign) => (
                <article className={`sign-card ${expandedSign === sign.id ? 'expanded' : ''}`} key={sign.id}>
                  <button className="sign-card-toggle" aria-expanded={expandedSign === sign.id} onClick={() => setExpandedSign(expandedSign === sign.id ? null : sign.id)}>
                    <span className={`mini-sign ${sign.color}`} aria-hidden="true">{sign.symbol}</span><span className="sign-card-title"><small>{sign.category}</small><strong>{sign.name}</strong></span><span className="chevron">{expandedSign === sign.id ? '−' : '+'}</span>
                  </button>
                  {expandedSign === sign.id && <div className="sign-details"><p><strong>Meaning:</strong> {sign.meaning}</p><p><strong>What to do:</strong> {sign.action}</p><button className="audio-button" onClick={() => speak(`${sign.name}. ${sign.meaning} What to do: ${sign.action}`)}>🔊 Hear this sign</button></div>}
                </article>
              ))}
            </div>
            <p className="catalog-disclaimer">Learning guide only. Sign designs and traffic rules vary by location; follow official local guidance.</p>
          </section>
        )}
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true">G</span><span>GLEAN<span className="brand-light">-GUARD</span></span></a><span>Understand the road, one sign at a time.</span><span className="footer-safety">Not a substitute for official road rules.</span></footer>
    </div>
  );
}

export default App;
