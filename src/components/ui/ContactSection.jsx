import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Reveal from './Reveal.jsx';

const SERVICE_ID = 'service_0tbodgs';
const TEMPLATE_ID = 'template_ee27eps';
const PUBLIC_KEY = 'edDp3w-wZmgaIok8F';
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [err, setErr] = useState('');
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setErr('name required');
    if (!isEmail(form.email)) return setErr('invalid email');
    if (!form.message.trim()) return setErr('message empty');
    setErr(''); setStatus('sending');
    if (SERVICE_ID === 'YOUR_SERVICE_ID') { setTimeout(() => setStatus('ok'), 850); return; }
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...form, time: new Date().toLocaleString() }, { publicKey: PUBLIC_KEY });
      setStatus('ok');
    } catch { setStatus('error'); setErr('transmission failed'); }
  };

  return (
    <section className="section shell contact" id="contact">
      <Reveal>
        <p className="label prompt">open channel</p>
        <h2 className="disp d-lg contact__title">ping me.</h2>
      </Reveal>

      <Reveal className="contact__grid" delay={80}>
        <div className="contact__left">
          <p className="contact__lede">
            frontend, AI, or the seam between them. send a signal and let's
            talk about what you're building.
          </p>
          <div className="contact__meta term">
            <div className="term__bar">
              <span className="term__dot term__dot--g" /><span className="term__title">status</span>
            </div>
            <div className="contact__meta-body">
              <p className="read">response ...... <span className="grn">&lt; 24h</span></p>
              <p className="read">timezone ...... IST · UTC+5:30</p>
              <p className="read">state ......... <span className="grn">● accepting work</span></p>
            </div>
          </div>
        </div>

        <div className="contact__form-wrap term">
          <div className="term__bar">
            <span className="term__dot term__dot--r" /><span className="term__dot term__dot--a" /><span className="term__dot term__dot--g" />
            <span className="term__title">send_message.sh</span>
          </div>
          <div className="contact__form-inner">
            {status === 'ok' ? (
              <div className="contact__done">
                <p className="grn contact__done-ok">✓ SIGNAL RECEIVED</p>
                <p className="contact__done-sub">thanks {form.name.split(' ')[0]} — reply within a day.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <label className="field"><span className="label prompt">name</span>
                  <input className="input" value={form.name} onChange={set('name')} placeholder="your name" autoComplete="name" /></label>
                <label className="field"><span className="label prompt">email</span>
                  <input className="input" type="email" value={form.email} onChange={set('email')} placeholder="you@domain.dev" autoComplete="email" /></label>
                <label className="field"><span className="label prompt">message</span>
                  <textarea className="input input--area" rows={4} value={form.message} onChange={set('message')} placeholder="what are you building?" /></label>
                {err && <p className="field__err">✕ {err}</p>}
                <button type="submit" className="btn btn--solid contact__submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'TRANSMITTING…' : 'SEND SIGNAL ↗'}
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
