import './footer.css';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p className="footer-brand">AICHA RHAZI</p>
        <div className="footer-links">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:user@gmail.com">user@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
