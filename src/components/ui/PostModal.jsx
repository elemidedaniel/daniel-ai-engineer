import Modal from './Modal.jsx';

/** PostModal — a log entry opened as a `cat` output in the terminal. */
export default function PostModal({ post, onClose }) {
  if (!post) return null;
  return (
    <Modal onClose={onClose} label={`cat ${post.id}.md`} size="lg">
      <article className="pm">
        <p className="pm__cmd read">$ cat logs/{post.id}.md</p>
        <header className="pm__head">
          <div className="pm__tags">{post.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          <span className="read">{post.date} · {post.read}</span>
        </header>
        <h1 className="disp pm__title">{post.title}</h1>
        <div className="pm__body">
          {post.body.map((p, i) => <p key={i} className="pm__p">{p}</p>)}
        </div>
        <footer className="pm__foot">
          <span className="read grn">— EOF —</span>
          <button className="btn btn--ghost" onClick={onClose}>close [esc]</button>
        </footer>
      </article>
    </Modal>
  );
}
