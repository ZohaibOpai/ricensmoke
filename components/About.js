const stats = [
  { big: "45+", desc: "Posts & Recipes" },
  { big: "100%", desc: "Made Fresh" },
  { big: "∞", desc: "Love in Every Dish" },
  { big: "0", desc: "Shortcuts Ever" },
];

const pills = ["Home Cooked", "Made Fresh", "Family Portions", "Pre-Orders", "Best in Flavor"];

export default function About() {
  return (
    <div className="about" id="about">
      <div className="about-left reveal">
        <span className="label">✦ Our Story</span>
        <h2 className="heading">
          Made with Love,
          <br />
          Served with Heart
        </h2>
        <p>
          Rice n Smoke is a <strong>home-based comfort food kitchen</strong> that believes every
          family deserves amazing food — whether it&apos;s a classic desi curry or a cheesy loaded
          pizza.
        </p>
        <p>
          We cook everything <strong>fresh to order</strong>, with real ingredients and real care.
          Pre-orders are always welcome — because great food takes time and love.
        </p>
        <p>
          From ghar ka salan to continental pasta, our menu is built around what families actually
          crave. <strong>Hungry for more? Follow us!</strong>
        </p>
        <div className="pills">
          {pills.map((p) => (
            <span className="pill" key={p}>
              {p}
            </span>
          ))}
        </div>
      </div>
      <div className="about-right">
        {stats.map((s) => (
          <div className="a-stat reveal" key={s.desc}>
            <div className="stat-big">{s.big}</div>
            <div className="stat-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
