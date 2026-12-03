import React, { useEffect, useRef, useState } from 'react';
import { roadSigns } from './data/roadSigns.js';
import { identifyRoadSign } from './services/roadSignModel.js';

const roles = [
  { id: 'pedestrian', label: 'Pedestrian', icon: '🚶' },
  { id: 'passenger', label: 'Passenger', icon: '🧑‍🤝‍🧑' },
  { id: 'driver', label: 'Driver', icon: '🚘' },
];

const languages = [
  { id: 'en', label: 'English', speech: 'en-US' },
  { id: 'tw', label: 'Twi', speech: 'tw-GH' },
  { id: 'fr', label: 'Français', speech: 'fr-FR' },
];

const copy = {
  en: {
    appIntro: 'Clear, simple road-sign explanations with audio support—made for everyone on the road.',
    safety: 'Never use your phone while driving. Drivers may scan only before a trip or when safely parked.',
    roleHeading: 'How are you using GLEAN-GUARD?',
    driverNotice: 'Driver mode: use the scanner only before your trip or when safely parked. This prototype does not provide live driving alerts.',
    passengerNotice: 'Passenger mode: you may help scan signs, but do not distract the driver or obstruct their view.',
    pedestrianNotice: 'Pedestrian mode: scan only from a safe place away from moving traffic. Do not step into the road to take a photo.',
    scan: 'Scan a sign', learn: 'Learn signs', scanTitle: 'What does this sign mean?',
    scanHelp: 'Start the camera or choose a photo. Make sure the full sign is visible and you are in a safe place.',
    camera: 'Open live camera', gallery: 'Choose from gallery', identify: 'Identify this sign',
    checking: 'Checking…', cameraTitle: 'Live camera', capture: 'Capture photo',
    retake: 'Retake', usePhoto: 'Use this photo', close: 'Close camera',
    cameraError: 'Camera access was unavailable. Check browser permission or choose an image from your gallery.',
    cameraSecure: 'Live camera access usually requires HTTPS or localhost and permission from your browser.',
    changePhoto: 'Choose a different image', imageAlt: 'Selected road sign',
    hear: 'Hear explanation', captions: 'Spoken words / captions',
    notConnected: 'Image ready — AI not connected yet',
    notConnectedText: 'The AI model is not connected yet. The learning guide is available below.',
    unknown: 'Sign not in the current guide',
    unknownText: 'There is no verified explanation for this model result yet. Check an official local source.',
    possible: 'POSSIBLE MATCH', confidence: 'CONFIDENCE', meaning: 'Meaning',
    action: 'What to do', learnTitle: 'Learn the signs before you need them.',
    learnHelp: 'Open a card to read its explanation. Use the speaker button to hear it.',
    how: 'HOW IT WORKS', howTitle: 'Simple help, one sign at a time.',
    step1: 'Show the sign', step1Text: 'Take or choose a photo only when it is safe.',
    step2: 'Get an explanation', step2Text: 'The connected model finds a sign and matches it to a guide.',
    step3: 'Listen or read', step3Text: 'Listen to the explanation and follow the matching captions.',
    privacy: 'Your photo is sent to a model service only after you press Identify and configure that service.',
    disclaimer: 'Learning guide only. Sign designs and traffic rules vary by location; follow official local guidance.',
    footer: 'Understand signs in a simple way.', footerSafety: 'Not a substitute for official road rules.',
    stopAudio: 'Stop audio', audioUnavailable: 'Spoken audio is not available in this browser.',
    audioError: 'Audio could not be played. You can still read the explanation.',
  },
  tw: {
    appIntro: 'Nkyerɛkyerɛmu a ɛyɛ mmerɛw wɔ akwantwɛn nsɛnkyerɛnne ho, a nne nka ho.',
    safety: 'Mfa wo fon nni dwuma bere a woreka kar no. Kafoɔ betumi ahwehwɛ nsɛnkyerɛnne ansa na wɔatu kwan anaa sɛ wɔagyina baabi a ɛyɛ ahobammɔ.',
    roleHeading: 'Ɔkwan bɛn so na wode GLEAN-GUARD redi dwuma?',
    driverNotice: 'Kafoɔ: fa scanner no di dwuma ansa na woatu kwan anaa sɛ woagyina baabi a ɛyɛ ahobammɔ. Saa nhwɛso yi nni karka bere mu kɔkɔbɔ.',
    passengerNotice: 'Ɔkwantuni: wubetumi aboa ahwehwɛ nsɛnkyerɛnne, nanso mma wo nkyerɛkyerɛmu no ntwetwe kafoɔ no adwene.',
    pedestrianNotice: 'Ɔnantefoɔ: hwehwɛ nsɛnkyerɛnne wɔ baabi a ɛyɛ ahobammɔ na ɛne kar a ɛretwam ntam kwan wɔ hɔ. Nkɔ kwan no mu mfa mfonini.',
    scan: 'Hwehwɛ sɛnkyerɛnne', learn: 'Sua nsɛnkyerɛnne', scanTitle: 'Sɛnkyerɛnne yi kyerɛ dɛn?',
    scanHelp: 'Bue camera no anaa paw mfonini. Hwɛ sɛ sɛnkyerɛnne no nyinaa da adi na wowɔ baabi a ɛyɛ ahobammɔ.',
    camera: 'Bue camera', gallery: 'Paw mfonini', identify: 'Hwehwɛ sɛnkyerɛnne yi',
    checking: 'Ɛrehwehwɛ…', cameraTitle: 'Camera', capture: 'Twa mfonini',
    retake: 'San twa', usePhoto: 'Fa mfonini yi di dwuma', close: 'To camera no mu',
    cameraError: 'Yɛantumi anhyɛ camera no ase. Hwɛ browser kwan ma camera no, anaa paw mfonini wɔ wo gallery mu.',
    cameraSecure: 'Camera no taa hia HTTPS anaa localhost ne kwan a browser no bɛma.',
    changePhoto: 'Paw mfonini foforo', imageAlt: 'Sɛnkyerɛnne mfonini',
    hear: 'Tie nkyerɛkyerɛmu', captions: 'Nsɛm a wɔreka / nkyerɛwee',
    notConnected: 'Wɔasiesie mfonini no — AI no nnya nka ho',
    notConnectedText: 'AI nhwɛso no nnya nka ho. Wubetumi asua wɔ akwankyerɛ a ɛwɔ ase ha no mu.',
    unknown: 'Sɛnkyerɛnne no nni akwankyerɛ yi mu',
    unknownText: 'Yɛnnnya nkyerɛkyerɛmu a wɔagye atom wɔ nea AI no ada no adi ho. Hwɛ aban kwan so nsɛm.',
    possible: 'EBIA ƐYƐ SƐNKRƐNNE NO', confidence: 'AHOTOSO', meaning: 'Nea ɛkyerɛ',
    action: 'Nea ɛsɛ sɛ woyɛ', learnTitle: 'Sua nsɛnkyerɛnne ansa na wode ahia.',
    learnHelp: 'Bue krataa bi kenkan ne nkyerɛkyerɛmu. Mia nne bɔtn no tie.',
    how: 'ƆKWAN A ƐFA SO', howTitle: 'Mmoa a ɛyɛ mmerɛw, sɛnkyerɛnne baako bere biara.',
    step1: 'Kyerɛ sɛnkyerɛnne no', step1Text: 'Twa anaa paw mfonini bere a ɛyɛ ahobammɔ nko ara.',
    step2: 'Nya nkyerɛkyerɛmu', step2Text: 'AI nhwɛso a wɔde aka ho no hwehwɛ sɛnkyerɛnne no na ɛde toto akwankyerɛ no ho.',
    step3: 'Tie anaa kenkan', step3Text: 'Tie nkyerɛkyerɛmu no na kenkan nsɛm a ɛne nne no hyia.',
    privacy: 'Wɔde wo mfonini kɔ AI dwumadie bi mu bere a wumia Identify nko ara na woasiesie dwumadie no.',
    disclaimer: 'Akwankyerɛ a wɔde sua ade nko ara. Nsɛnkyerɛnne ne mmara gu ahorow; di mpɔtam hɔ aban akwankyerɛ akyi.',
    footer: 'Sua nsɛnkyerɛnne no wɔ ɔkwan a ɛyɛ mmerɛw so.', footerSafety: 'Ɛnyɛ aban kwan mmara ananmu.',
    stopAudio: 'Gyae nne', audioUnavailable: 'Browser yi ntumi mfa nne nka nsɛm no.',
    audioError: 'Yɛantumi anbɔ nne no. Wubetumi akan nkyerɛkyerɛmu no.',
  },
  fr: {
    appIntro: 'Des explications simples sur les panneaux routiers, avec assistance audio.',
    safety: 'N’utilisez jamais votre téléphone en conduisant. Les conducteurs peuvent scanner avant le trajet ou lorsqu’ils sont garés en sécurité.',
    roleHeading: 'Comment utilisez-vous GLEAN-GUARD ?',
    driverNotice: 'Conducteur : utilisez le scanner avant le trajet ou lorsque le véhicule est garé en sécurité. Cette version ne fournit pas d’alertes en conduite.',
    passengerNotice: 'Passager : vous pouvez aider à scanner les panneaux, sans distraire le conducteur ni gêner sa visibilité.',
    pedestrianNotice: 'Piéton : scannez depuis un endroit sûr, à l’écart de la circulation. N’entrez pas sur la chaussée pour prendre une photo.',
    scan: 'Scanner un panneau', learn: 'Apprendre les panneaux', scanTitle: 'Que signifie ce panneau ?',
    scanHelp: 'Ouvrez la caméra ou choisissez une photo. Le panneau doit être entièrement visible et vous devez être en sécurité.',
    camera: 'Ouvrir la caméra', gallery: 'Choisir dans la galerie', identify: 'Identifier ce panneau',
    checking: 'Vérification…', cameraTitle: 'Caméra en direct', capture: 'Prendre une photo',
    retake: 'Reprendre', usePhoto: 'Utiliser cette photo', close: 'Fermer la caméra',
    cameraError: 'Accès à la caméra indisponible. Vérifiez les autorisations du navigateur ou choisissez une image dans la galerie.',
    cameraSecure: 'La caméra nécessite généralement HTTPS ou localhost et l’autorisation du navigateur.',
    changePhoto: 'Choisir une autre image', imageAlt: 'Panneau routier sélectionné',
    hear: 'Écouter l’explication', captions: 'Paroles / sous-titres',
    notConnected: 'Image prête — IA non connectée',
    notConnectedText: 'Le modèle d’IA n’est pas encore connecté. Le guide d’apprentissage est disponible ci-dessous.',
    unknown: 'Panneau absent du guide actuel',
    unknownText: 'Aucune explication vérifiée n’est disponible pour ce résultat. Consultez une source officielle locale.',
    possible: 'CORRESPONDANCE POSSIBLE', confidence: 'CONFIANCE', meaning: 'Signification',
    action: 'Que faire', learnTitle: 'Apprenez les panneaux avant d’en avoir besoin.',
    learnHelp: 'Ouvrez une fiche pour lire son explication. Utilisez le bouton audio pour l’écouter.',
    how: 'FONCTIONNEMENT', howTitle: 'Une aide simple, un panneau à la fois.',
    step1: 'Présenter le panneau', step1Text: 'Prenez ou choisissez une photo uniquement lorsque c’est sûr.',
    step2: 'Obtenir une explication', step2Text: 'Le modèle connecté identifie un panneau et le relie au guide.',
    step3: 'Écouter ou lire', step3Text: 'Écoutez l’explication et suivez les sous-titres correspondants.',
    privacy: 'La photo est envoyée au service de modèle uniquement après avoir appuyé sur Identifier et configuré ce service.',
    disclaimer: 'Guide pédagogique uniquement. Les panneaux et règles varient selon les lieux ; suivez les consignes officielles locales.',
    footer: 'Comprendre les panneaux simplement.', footerSafety: 'Ne remplace pas le code de la route officiel.',
    stopAudio: 'Arrêter l’audio', audioUnavailable: 'La lecture audio n’est pas disponible dans ce navigateur.',
    audioError: 'La lecture audio a échoué. Vous pouvez toujours lire l’explication.',
  },
};

const signTranslations = {
  stop: {
    tw: ['Gyae', 'Gyae kar no koraa wɔ gyinabea no so anaa ansa na woakɔhyɛn nkwanta no mu.', 'Hwɛ nnipa ne kar. Toa so bere a ɛyɛ ahobammɔ nko ara.'],
    fr: ['Stop', 'Arrêtez-vous complètement à la ligne d’arrêt ou avant d’entrer dans le carrefour.', 'Vérifiez la présence de piétons et de véhicules. Avancez seulement lorsque la voie est libre.'],
  },
  yield: {
    tw: ['Ma kwan', 'Ma kar anaa nnipa a wɔwɔ kwan no kan.', 'Teɛw ahoɔhare so na sɛ ɛho hia a gyina. Kɔ so bere a kwan no da hɔ.'],
    fr: ['Cédez le passage', 'Laissez passer les véhicules ou les personnes prioritaires.', 'Ralentissez et arrêtez-vous si nécessaire. Avancez lorsque la voie est libre.'],
  },
  no_entry: {
    tw: ['Ɛnnkɔ mu', 'Ɛnsɛ sɛ kar hyɛn saa kwan anaa lane yi mu wɔ saa afã yi.', 'Mma wo nkɔ mu. Hwehwɛ kwan a wɔama ho kwan.'],
    fr: ['Sens interdit', 'Les véhicules ne doivent pas entrer dans cette rue ou voie depuis cette direction.', 'N’entrez pas. Cherchez un itinéraire autorisé.'],
  },
  speed_limit: {
    tw: ['Ahoɔhare anohyeto', 'Nɔma a ɛwɔ sɛnkyerɛnne no so kyerɛ ahoɔhare a ɛnsɛ sɛ wudi so tra.', 'Hwɛ nɔma ne susudua a ɛwɔ sɛnkyerɛnne no so, na di mpɔtam hɔ mmara akyi.'],
    fr: ['Limitation de vitesse', 'Le nombre affiché indique la vitesse maximale autorisée, généralement dans l’unité locale.', 'Vérifiez le nombre et l’unité sur le panneau et respectez les règles locales.'],
  },
  pedestrian_crossing: {
    tw: ['Nnantefoɔ twa kwan', 'Ebetumi aba sɛ nnipa betwa kwan wɔ ha.', 'Teɛw ahoɔhare so na hwɛ nnipa a wɔretwa kwan no yiye.'],
    fr: ['Passage piéton', 'Des piétons peuvent traverser ou être susceptibles de traverser ici.', 'Ralentissez et surveillez attentivement les personnes qui traversent.'],
  },
  road_work: {
    tw: ['Kwan so adwuma', 'Wɔreyɛ kwan so adwuma anaa nsiesie wɔ anim.', 'Teɛw ahoɔhare so na di nsɛnkyerɛnne, akwanside ne adwumayɛfo akwankyerɛ akyi.'],
    fr: ['Travaux', 'Des travaux ou un entretien de la route peuvent se trouver plus loin.', 'Ralentissez et suivez les panneaux temporaires, les barrières et les consignes des agents.'],
  },
  curve_left: {
    tw: ['Kwan dane kɔ benkum', 'Kwan no dane kɔ benkum denneennen wɔ anim.', 'Teɛw ahoɔhare so wɔ ahobammɔ kwan so na fa wo kar wɔ wo kwan afa.'],
    fr: ['Virage serré à gauche', 'La route tourne fortement vers la gauche plus loin.', 'Réduisez votre vitesse prudemment et restez sur votre voie.'],
  },
  speed_bump: {
    tw: ['Kwan so koko', 'Kwan so koko bi wɔ anim.', 'Teɛw ahoɔhare so wɔ ahobammɔ kwan so na hwɛ koko a ɛwɔ kwan no so.'],
    fr: ['Dos d’âne', 'Un ralentisseur peut se trouver plus loin.', 'Ralentissez prudemment et faites attention à la surélévation de la chaussée.'],
  },
};

function getSignText(sign, language) {
  const translated = signTranslations[sign.id]?.[language];
  if (!translated) return { name: sign.name, meaning: sign.meaning, action: sign.action };
  return { name: translated[0], meaning: translated[1], action: translated[2] };
}

function App() {
  const [activeRole, setActiveRole] = useState('pedestrian');
  const [activeTab, setActiveTab] = useState('scan');
  const [language, setLanguage] = useState('en');
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedSign, setExpandedSign] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [caption, setCaption] = useState('');
  const [audioPlaying, setAudioPlaying] = useState(false);
  const inputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const t = copy[language];

  useEffect(() => () => {
    if (image?.url) URL.revokeObjectURL(image.url);
  }, [image]);

  useEffect(() => {
    if (!cameraOpen) return undefined;
    let active = true;
    async function startCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera unavailable');
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { ideal: 'environment' } },
        });
        if (!active) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch {
        if (active) setCameraError(t.cameraError);
      }
    }
    startCamera();
    return () => {
      active = false;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [cameraOpen, t.cameraError]);

  useEffect(() => () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  function selectImage(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Choose an image file, such as JPG, PNG, or WEBP.');
      return;
    }
    setImage({ file, url: URL.createObjectURL(file) });
    setResult(null);
    setError('');
    setCaption('');
  }

  function capturePhoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setCameraError(t.cameraError);
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob) {
        setCameraError(t.cameraError);
        return;
      }
      const file = new File([blob], `glean-guard-${Date.now()}.jpg`, { type: 'image/jpeg' });
      selectImage(file);
      setCameraOpen(false);
    }, 'image/jpeg', 0.92);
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

  function speakSign(sign) {
    const words = getSignText(sign, language);
    const spokenText = `${words.name}. ${words.meaning} ${t.action}: ${words.action}`;
    setCaption(spokenText);
    if (!('speechSynthesis' in window)) {
      setAudioPlaying(false);
      setError(t.audioUnavailable);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = languages.find((item) => item.id === language).speech;
    utterance.rate = 0.9;
    utterance.onstart = () => setAudioPlaying(true);
    utterance.onend = () => setAudioPlaying(false);
    utterance.onerror = () => {
      setAudioPlaying(false);
      setError(t.audioError);
    };
    window.speechSynthesis.speak(utterance);
  }

  function stopAudio() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setAudioPlaying(false);
  }

  const roleNotice = activeRole === 'driver'
    ? t.driverNotice
    : activeRole === 'passenger'
      ? t.passengerNotice
      : t.pedestrianNotice;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="GLEAN-GUARD home">
          <span className="brand-mark" aria-hidden="true">G</span>
          <span>GLEAN<span className="brand-light">-GUARD</span></span>
        </a>
        <div className="topbar-tools">
          <label className="language-control"><span>Language</span>
            <select value={language} onChange={(event) => { stopAudio(); setLanguage(event.target.value); setCaption(''); }}>
              {languages.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <span className="model-pill"><span className="status-dot" /> AI model: not connected</span>
        </div>
      </header>
      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">ROAD SIGN ASSISTANT</p>
            <h1>Know the sign.<br /><span>Know what to do.</span></h1>
            <p className="hero-text">{t.appIntro}</p>
            <div className="safety-note"><span aria-hidden="true">ⓘ</span><span>{t.safety}</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="road-sign sign-octagon"><span>STOP</span></div>
            <div className="art-spark spark-one">✦</div><div className="art-spark spark-two">✦</div>
            <div className="art-caption">Understand signs<br />in a simple way</div>
          </div>
        </section>
        <section className="role-section" aria-labelledby="role-heading">
          <div className="section-heading compact-heading"><div><p className="eyebrow">MADE FOR ROAD USERS</p><h2 id="role-heading">{t.roleHeading}</h2></div></div>
          <div className="role-picker" role="tablist" aria-label="Choose your role">
            {roles.map((role) => (
              <button key={role.id} className={`role-option ${activeRole === role.id ? 'selected' : ''}`} role="tab" aria-selected={activeRole === role.id} onClick={() => { setActiveRole(role.id); stopAudio(); }}>
                <span className="role-icon" aria-hidden="true">{role.icon}</span><span>{role.label}</span>
              </button>
            ))}
          </div>
          <p className={`role-reminder ${activeRole}`}><strong>{roles.find((role) => role.id === activeRole).label}:</strong> {roleNotice}</p>
        </section>
        <nav className="main-tabs" aria-label="App sections">
          <button className={activeTab === 'scan' ? 'tab active' : 'tab'} onClick={() => setActiveTab('scan')}>📷 <span>{t.scan}</span></button>
          <button className={activeTab === 'learn' ? 'tab active' : 'tab'} onClick={() => setActiveTab('learn')}>▤ <span>{t.learn}</span></button>
        </nav>
        {activeTab === 'scan' ? (
          <section className="scan-layout">
            <div className="panel upload-panel">
              <div className="panel-heading"><div><p className="eyebrow">IMAGE CHECK</p><h2>{t.scanTitle}</h2></div><span className="step-number">01</span></div>
              <p className="muted">{t.scanHelp}</p>
              <input ref={inputRef} className="file-input" type="file" accept="image/*" onChange={(event) => selectImage(event.target.files?.[0])} aria-label="Choose a road sign image" />
              {!image ? (
                <div className="capture-options">
                  <button className="camera-launch" onClick={() => { setCameraError(''); setCameraOpen(true); }}><span aria-hidden="true">▣</span>{t.camera}</button>
                  <button className="gallery-launch" onClick={() => inputRef.current?.click()}><span aria-hidden="true">▧</span>{t.gallery}</button>
                </div>
              ) : (
                <div className="preview-wrap"><img src={image.url} alt={t.imageAlt} /><button className="change-photo" onClick={() => { setImage(null); setResult(null); inputRef.current?.click(); }}>{t.changePhoto}</button></div>
              )}
              <button className="primary-button identify-button" disabled={!image || loading} onClick={identify}>{loading ? <><span className="spinner" /> {t.checking}</> : t.identify}</button>
              {error && <p className="message error-message" role="alert">{error}</p>}
              {result?.status === 'unavailable' && <div className="message info-message" role="status"><strong>{t.notConnected}</strong><span>{t.notConnectedText}</span></div>}
              {result?.status === 'unknown' && <div className="message warning-message" role="status"><strong>{t.unknown}</strong><span>{t.unknownText} ({result.label}, {Math.round(result.confidence * 100)}%).</span></div>}
              {result?.status === 'success' && (() => {
                const words = getSignText(result.sign, language);
                return <div className="result-card" role="status">
                  <div className={`mini-sign ${result.sign.color}`} aria-hidden="true">{result.sign.symbol}</div>
                  <div className="result-copy"><p className="eyebrow">{t.possible} · {Math.round(result.confidence * 100)}% {t.confidence}</p><h3>{words.name}</h3><p><strong>{t.meaning}:</strong> {words.meaning}</p><p><strong>{t.action}:</strong> {words.action}</p>
                    <div className="result-audio-tools"><label className="language-control"><span>Language</span><select value={language} onChange={(event) => { stopAudio(); setLanguage(event.target.value); setCaption(''); }}>{languages.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><button className="audio-button" onClick={() => speakSign(result.sign)}>🔊 {t.hear}</button>{audioPlaying && <button className="audio-button stop-audio" onClick={stopAudio}>{t.stopAudio}</button>}</div>
                    <div className="caption-box" aria-live="polite"><strong>{t.captions}</strong><p>{caption || `${words.name}. ${words.meaning} ${t.action}: ${words.action}`}</p></div>
                    {language === 'tw' && <p className="voice-note">Twi voice support depends on the voices installed on your device/browser. Captions remain available if a Twi voice is unavailable.</p>}
                  </div>
                </div>;
              })()}
            </div>
            <aside className="panel how-panel"><span className="how-icon">✦</span><p className="eyebrow">{t.how}</p><h3>{t.howTitle}</h3><ol><li><span>1</span><div><strong>{t.step1}</strong><p>{t.step1Text}</p></div></li><li><span>2</span><div><strong>{t.step2}</strong><p>{t.step2Text}</p></div></li><li><span>3</span><div><strong>{t.step3}</strong><p>{t.step3Text}</p></div></li></ol><div className="privacy-note">{t.privacy}</div></aside>
          </section>
        ) : (
          <section className="learn-section">
            <div className="learn-intro"><div><p className="eyebrow">QUICK LEARNING GUIDE</p><h2>{t.learnTitle}</h2><p className="muted">{t.learnHelp}</p></div><span className="learn-badge">{roadSigns.length} starter signs</span></div>
            <div className="sign-grid">
              {roadSigns.map((sign) => {
                const words = getSignText(sign, language);
                return <article className={`sign-card ${expandedSign === sign.id ? 'expanded' : ''}`} key={sign.id}>
                  <button className="sign-card-toggle" aria-expanded={expandedSign === sign.id} onClick={() => setExpandedSign(expandedSign === sign.id ? null : sign.id)}>
                    <span className={`mini-sign ${sign.color}`} aria-hidden="true">{sign.symbol}</span><span className="sign-card-title"><small>{sign.category}</small><strong>{words.name}</strong></span><span className="chevron">{expandedSign === sign.id ? '−' : '+'}</span>
                  </button>
                  {expandedSign === sign.id && <div className="sign-details"><p><strong>{t.meaning}:</strong> {words.meaning}</p><p><strong>{t.action}:</strong> {words.action}</p><button className="audio-button" onClick={() => speakSign(sign)}>🔊 {t.hear}</button><div className="caption-box" aria-live="polite"><strong>{t.captions}</strong><p>{caption || `${words.name}. ${words.meaning} ${t.action}: ${words.action}`}</p></div></div>}
                </article>;
              })}
            </div>
            <p className="catalog-disclaimer">{t.disclaimer}</p>
          </section>
        )}
      </main>
      {cameraOpen && <div className="camera-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setCameraOpen(false); }}>
        <section className="camera-dialog" role="dialog" aria-modal="true" aria-labelledby="camera-title">
          <div className="camera-dialog-heading"><h2 id="camera-title">{t.cameraTitle}</h2><button className="camera-close" onClick={() => setCameraOpen(false)} aria-label={t.close}>×</button></div>
          <video ref={videoRef} className="camera-video" autoPlay playsInline muted />
          {cameraError && <p className="message error-message">{cameraError}</p>}
          <p className="camera-hint">{t.cameraSecure}</p>
          <div className="camera-actions"><button className="gallery-launch" onClick={() => { setCameraOpen(false); inputRef.current?.click(); }}>{t.gallery}</button><button className="primary-button" onClick={capturePhoto} disabled={Boolean(cameraError)}>{t.capture}</button></div>
        </section>
      </div>}
      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true">G</span><span>GLEAN<span className="brand-light">-GUARD</span></span></a><span>{t.footer}</span><span className="footer-safety">{t.footerSafety}</span></footer>
    </div>
  );
}

export default App;
