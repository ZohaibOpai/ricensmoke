const floatItems = [
  { emoji: "🍕", name: "Pizza" },
  { emoji: "🍝", name: "Pasta" },
  { emoji: "🍛", name: "BBQ Rice" },
  { emoji: "🫕", name: "Lasagna" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-pattern" />
      <div className="hero-content">
        <div className="hero-badge">✦ Comfort Food for Family</div>
        <h1 className="hero-title">
          Rice n<span className="line2">Smoke</span>
        </h1>
        <p className="hero-tagline">
          <strong>Ghar Ka Khana.</strong> Pizza bhi. Pasta bhi. Sab kuch fresh.
        </p>
        <div className="hero-note">🔔 Pre-Orders Are Welcomed — Order karo, fresh banega!</div>
        <div className="hero-btns">
          <a href="#menu" className="btn btn-orange">
            Explore Menu
          </a>
          <a
            href="https://www.instagram.com/ricensmoke_"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            @ricensmoke_
          </a>
        </div>
      </div>
      <div className="hero-right">
        <div className="float-grid">
          {floatItems.map((item) => (
            <div className="float-card" key={item.name}>
              <span className="float-emoji">{item.emoji}</span>
              <span className="float-name">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
