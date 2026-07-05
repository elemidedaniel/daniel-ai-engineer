import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Modal from './Modal.jsx';

/* EmailJS — replace with your own (dashboard.emailjs.com). Template vars: {{name}}, {{email}} */
const SERVICE_ID = 'service_0tbodgs';
const TEMPLATE_ID = 'template_ee27eps';
const PUBLIC_KEY = 'edDp3w-wZmgaIok8F';
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function WelcomeModal({ onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setErr('name required');
    if (!isEmail(email)) return setErr('invalid email format');
    setErr(''); setStatus('sending');
    if (SERVICE_ID === 'YOUR_SERVICE_ID') { setTimeout(() => setStatus('ok'), 850); return; }
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, { name, email, time: new Date().toLocaleString() }, { publicKey: PUBLIC_KEY });
      setStatus('ok');
    } catch { setStatus('error'); setErr('transmission failed — retry'); }
  };

  return (
    <Modal onClose={onClose} label="handshake.sh" size="sm">
      {status === 'ok' ? (
        <div className="wm wm--done">
          <p className="wm__ok grn">✓ CONNECTION ESTABLISHED</p>
          <h2 className="disp wm__title">access<br/>granted.</h2>
          <p className="wm__sub">logged as <span className="grn">{name.split(' ')[0]}</span>. i'll be in touch.</p>
          <button className="btn btn--solid" onClick={onClose}>ENTER SYSTEM →</button>
        </div>
      ) : (
        <form className="wm" onSubmit={submit} noValidate>
          <p className="wm__boot read">$ ./handshake --require identity</p>
          <h2 className="disp wm__title">who's<br/>connecting?</h2>
          <p className="wm__sub">drop your handle before you explore the system. no spam — just a hello.</p>

          <label className="field">
            <span className="label prompt">name</span>
            <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" autoComplete="name" />
          </label>
          <label className="field">
            <span className="label prompt">email</span>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ada@domain.dev" autoComplete="email" />
          </label>
          {err && <p className="field__err">✕ {err}</p>}
          <div className="wm__actions">
            <button type="button" className="wm__skip" onClick={onClose}>skip →</button>
            <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
              {status === 'sending' ? 'CONNECTING…' : 'CONNECT ↗'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
