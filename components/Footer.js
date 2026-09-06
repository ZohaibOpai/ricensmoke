export default function Footer() {
  return (
    <footer>
      <div className="f-brand">
        Rice <span>n</span> Smoke
      </div>
      <div className="f-copy">© {new Date().getFullYear()} Rice n Smoke · Comfort Food for Family</div>
      <div className="f-links">
        <a href="https://www.instagram.com/ricensmoke_" target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href="#menu">Menu</a>
        <a href="#preorder">Pre-Order</a>
        <a href="#contact">Contact</a>
      </div>
    </footer>
  );
}
