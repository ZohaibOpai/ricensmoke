const items = [
  "BBQ Rice",
  "Loaded Pizza",
  "Creamy Pasta",
  "Lasagna",
  "Macaroni",
  "Desi Curries",
  "Ghar Ka Khana",
  "Pre-Orders Welcome",
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-inner">
        {doubled.map((item, i) => (
          <div className="m-item" key={i}>
            <div className="m-dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
