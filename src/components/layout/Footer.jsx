export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div className="footer__brand">
          <p className="disp footer__big">ELEMIDE<br/>DANIEL</p>
          <p className="read footer__tag">frontend + ai engineer</p>
        </div>
        <div className="footer__col">
          <p className="label">// channels</p>
          <ul>
            <li><a href="https://github.com/elemidedaniel" target="_blank" rel="noreferrer">github <span className="grn">↗</span></a></li>
            <li><a href="https://www.linkedin.com/in/danielelemide/" target="_blank" rel="noreferrer">linkedin <span className="grn">↗</span></a></li>
            <li><a href="mailto:elemidedaniel4@gmail.com">email <span className="grn">↗</span></a></li>
            <li><a href="https://x.com/CodeWithKorede" target="_blank" rel="noreferrer">x / twitter <span className="grn">↗</span></a></li>
          </ul>
        </div>
        <div className="footer__col">
          <p className="label">// navigate</p>
          <ul>
            <li><button onClick={() => onNavigate('home')}>~/home</button></li>
            <li><button onClick={() => onNavigate('about')}>~/about</button></li>
            <li><button onClick={() => onNavigate('blog')}>~/blog</button></li>
            <li><button onClick={() => onNavigate('work')}>~/work</button></li>
          </ul>
        </div>
      </div>
      <div className="shell footer__base">
        <span className="read">© {year} elemide daniel · all systems nominal</span>
        <span className="read grn">● online</span>
      </div>
    </footer>
  );
}
