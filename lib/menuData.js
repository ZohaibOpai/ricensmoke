export const menuTabs = [
  { key: "pizza", label: "Pizza" },
  { key: "pasta", label: "Pasta & More" },
  { key: "rice", label: "Rice & Desi" },
  { key: "specials", label: "Specials" },
];

export const menuItems = {
  pizza: [
    {
      emoji: "🍕",
      badge: "Fan Fav",
      badgeType: "fav",
      name: "Loaded BBQ Chicken Pizza",
      desc: "Smoky BBQ sauce base, grilled chicken, bell peppers, black olives & loads of mozzarella. The one everyone orders.",
    },
    {
      emoji: "🍕",
      badge: "Spicy 🌶️",
      badgeType: "hot",
      name: "Desi Masala Pizza",
      desc: "Tomato base, spiced keema, jalapeños, onions & cheddar-mozzarella blend. Desi vibes on every slice.",
    },
    {
      emoji: "🍕",
      badge: "New",
      badgeType: "new",
      name: "Veggie Supreme",
      desc: "Fresh tomatoes, mushrooms, corn, capsicum & olives on a herbed tomato base. Light and satisfying.",
    },
  ],
  pasta: [
    {
      emoji: "🍝",
      badge: "Fan Fav",
      badgeType: "fav",
      name: "Creamy White Pasta",
      desc: "Penne in a rich béchamel sauce with chicken & mushrooms. The comfort food classic you need.",
    },
    {
      emoji: "🫕",
      badge: "Hot Pick",
      badgeType: "hot",
      name: "Classic Lasagna",
      desc: "Layers of pasta sheets, spiced beef bolognese & creamy béchamel, baked to golden perfection.",
    },
    {
      emoji: "🍜",
      badge: "New",
      badgeType: "new",
      name: "Desi Style Macaroni",
      desc: "Elbow pasta in a spiced tomato-cream sauce with chicken. That desi-continental fusion everyone loves.",
    },
  ],
  rice: [
    {
      emoji: "🍛",
      badge: "Signature",
      badgeType: "fav",
      name: "BBQ Rice",
      desc: "Smoky grilled chicken on a bed of spiced rice with raita & salad. The dish that started it all at Rice n Smoke.",
    },
    {
      emoji: "🍲",
      badge: "Comfort",
      badgeType: "hot",
      name: "Ghar Ka Salan",
      desc: "Home-style chicken or beef curry, slow-cooked with fresh spices. Exactly like maa ke haath ka khana.",
    },
    {
      emoji: "🥘",
      badge: "Weekend",
      badgeType: "new",
      name: "Desi Pulao",
      desc: "Aromatic long-grain rice with whole spices, tender meat & caramelized onions. Weekend special only.",
    },
  ],
  specials: [
    {
      emoji: "🎉",
      badge: "Family Deal",
      badgeType: "new",
      name: "Family Feast Box",
      desc: "1 large pizza + pasta of choice + BBQ rice. Perfect for a family dinner night in. Best value order!",
    },
    {
      emoji: "🍱",
      badge: "Limited",
      badgeType: "hot",
      name: "Weekend Special Tray",
      desc: "Chef's choice changes every weekend. Follow our Instagram to see what's cooking before it sells out!",
    },
    {
      emoji: "🥳",
      badge: "Events",
      badgeType: "fav",
      name: "Bulk / Dawat Orders",
      desc: "Planning a birthday, dawat or function? We cater! DM us on Instagram for custom party orders.",
    },
  ],
};

export const allMenuNames = Object.values(menuItems)
  .flat()
  .map((item) => item.name);
