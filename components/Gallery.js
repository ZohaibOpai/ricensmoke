const tiles = [
  { emoji: "🍛", label: "BBQ Rice" },
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍲", label: "Desi Curry" },
  { emoji: "🫕", label: "Lasagna" },
  { emoji: "🍝", label: "Pasta" },
  { emoji: "🍜", label: "Macaroni" },
  { emoji: "🍱", label: "Family Meal" },
  { emoji: "🔥", label: "Fresh Baked" },
  { emoji: "🥩", label: "BBQ" },
  { emoji: "🥘", label: "Veggies" },
  { emoji: "⭐", label: "Our Special" },
  { emoji: "📦", label: "Order Now" },
];

export default function Gallery() {
  return (
    <section className="insta" id="gallery">
      <span className="label">✦ Follow the Kitchen</span>
      <h2 className="heading">We&apos;re on Instagram</h2>
      <a
        href="https://www.instagram.com/ricensmoke_"
        target="_blank"
        rel="noreferrer"
        className="insta-handle"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
        @ricensmoke_
      </a>
      <div className="insta-grid">
        {tiles.map((t) => (
          <div className="i-tile reveal" data-label={t.label} key={t.label}>
            {t.emoji}
          </div>
        ))}
      </div>
      <a
        href="https://www.instagram.com/ricensmoke_"
        target="_blank"
        rel="noreferrer"
        className="insta-cta"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="white" stroke="none" />
        </svg>
        Follow @ricensmoke_ on Instagram
      </a>
    </section>
  );
}
