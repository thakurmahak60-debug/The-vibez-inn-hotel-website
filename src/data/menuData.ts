export interface MenuItem {
  name: string;
  description: string;
  isPopular?: boolean;
}

export interface MenuSubcategory {
  name: string;
  items: MenuItem[];
}

export interface MenuCategory {
  id: string; // "veg" | "non-veg" | "beverages"
  name: string; // "Veg", "Non-Veg", "Beverages"
  subcategories: MenuSubcategory[];
}

export const MENU_DATA: MenuCategory[] = [
  {
    id: "veg",
    name: "Veg",
    subcategories: [
      {
        name: "Paneer Dishes",
        items: [
          { name: "Paneer Tikka Masala", description: "Clay-oven roasted cottage cheese cubes simmered in a rich, buttery, spiced onion-tomato gravy.", isPopular: true },
          { name: "Kadhai Paneer", description: "Cottage cheese wok-tossed with fresh bell peppers, onions, and freshly ground whole spices in a thick gravy." },
          { name: "Paneer Butter Masala", description: "Succulent paneer pieces cooked in a creamy, velvety tomato sauce finished with fresh cream and butter.", isPopular: true },
          { name: "Shahi Paneer", description: "A royal Mughal dish of paneer cubes cooked in a mild, sweetish gravy of cashews and soft cardamom." },
          { name: "Palak Paneer", description: "Fresh cottage cheese cubes folded gently into a smooth, mildly spiced puree of fresh spinach." }
        ]
      },
      {
        name: "Dal",
        items: [
          { name: "Dal Makhani (Slow Cooked)", description: "Black lentils and kidney beans slow-cooked overnight on charcoal, enriched with fresh cream and white butter.", isPopular: true },
          { name: "Dal Tadka (Double Fried)", description: "Yellow lentils tempered twice with cumin seeds, whole red chilies, freshly chopped garlic, and pure ghee." },
          { name: "Dal Fry", description: "Comforting yellow lentils cooked with onions, tomatoes, green chilies, and hand-ground spices." }
        ]
      },
      {
        name: "Rice",
        items: [
          { name: "Veg Pulao", description: "Fragrant premium Basmati rice cooked with a colorful selection of garden vegetables and whole cardamoms." },
          { name: "Jeera Rice", description: "Fluffy steamed long-grain Basmati rice tossed with roasted cumin seeds and fresh coriander leaves." },
          { name: "Steam Basmati Rice", description: "Perfectly steamed, premium long-grain aromatic Indian Basmati rice." }
        ]
      },
      {
        name: "Noodles",
        items: [
          { name: "Veg Hakka Noodles", description: "Sautéed julienned vegetables and wheat noodles tossed in a seasoned wok with light soy sauce and white pepper." },
          { name: "Schezwan Noodles", description: "Fiery wheat noodles tossed with spicy house-made Schezwan paste and crunchy spring greens." },
          { name: "Chili Garlic Noodles", description: "Zesty noodles flavored with charred garlic cloves, dry red chili flakes, and scallions." }
        ]
      },
      {
        name: "Starters",
        items: [
          { name: "Tandoori Paneer Tikka", description: "Cubes of paneer marinated in hung curd, mustard oil, and Kashmiri chilies, skewered and baked in charcoal tandoor.", isPopular: true },
          { name: "Hara Bhara Kabab", description: "Pan-fried patties made of minced green spinach, green peas, mashed potatoes, and delicate spices." },
          { name: "Veg Crispy", description: "Stir-fried farm-fresh vegetables battered and deep fried, tossed in a tangy sweet-chili glazed wok." },
          { name: "Crispy Corn", description: "Sweet corn kernels coated with spices, fried golden crisp, and seasoned with finely chopped spring onions." },
          { name: "Honey Chili Potato", description: "Crispy potato wedges tossed in a sticky honey-chili glaze, sprinkled with toasted sesame seeds." }
        ]
      },
      {
        name: "Soups",
        items: [
          { name: "Rich Tomato Soup", description: "Creamy classic soup of roasted vine-ripe tomatoes, finished with golden bread croutons." },
          { name: "Veg Manchow Soup", description: "A hot and spicy dark-broth soup infused with ginger, coriander, and crispy fried noodles." },
          { name: "Hot & Sour Soup", description: "Thick vegetable broth seasoned with vinegar, dark soy sauce, crushed white pepper, and green chilies." }
        ]
      },
      {
        name: "Indian Breads",
        items: [
          { name: "Butter Naan", description: "Soft, leavened clay-oven flatbread brushed with pure premium salted butter." },
          { name: "Garlic Naan", description: "Tandoori baked flatbread topped with minced aromatic garlic and fresh parsley, glazed with butter.", isPopular: true },
          { name: "Tandoori Roti", description: "Traditional whole-wheat flatbread baked to perfection in a scorching hot clay oven." },
          { name: "Butter Roti", description: "Whole-wheat tandoori flatbread lightly glazed with fresh desi ghee." },
          { name: "Laccha Paratha", description: "Multi-layered whole-wheat flatbread with a crispy exterior and soft, flaky layers." },
          { name: "Missi Roti", description: "Savory flatbread made with chickpea flour, whole wheat, chopped green chilies, and carom seeds." }
        ]
      },
      {
        name: "Chinese",
        items: [
          { name: "Veg Manchurian (Wet / Dry)", description: "Fried vegetable balls tossed in a classic ginger, garlic, green chili, and dark soy glaze." },
          { name: "Paneer Chili", description: "Cottage cheese chunks tossed with bell peppers, onion petals, and hot green chili-garlic soy reduction.", isPopular: true },
          { name: "Veg Fried Rice", description: "Wok-tossed long grain Basmati rice with finely minced colorful veggies and soy dressing." }
        ]
      },
      {
        name: "South Indian",
        items: [
          { name: "Masala Dosa", description: "Crispy golden fermented rice crepe rolled with a spiced, savory potato mash, served with sambhar and coconut chutney." },
          { name: "Idli Sambhar", description: "Steamed fluffy white rice cakes served with hot lentil vegetable stew and cool mint chutneys." },
          { name: "Onion Uttapam", description: "Thick savory pancake topped with chopped sweet onions, green chilies, and fresh cilantro leaves." }
        ]
      },
      {
        name: "Snacks",
        items: [
          { name: "French Fries", description: "Golden, crispy potato sticks lightly salted, served with high-end premium herb mayonnaise." },
          { name: "Paneer Pakoda", description: "Double-layered paneer slices stuffed with green mint chutney, dipped in spiced chickpea batter and deep fried." },
          { name: "Mix Veg Pakoda", description: "Crispy, spiced vegetable fritters made with sliced onions, potatoes, and spinach leaves." }
        ]
      },
      {
        name: "Desserts",
        items: [
          { name: "Gulab Jamun (2 Pcs)", description: "Warm, soft berry-sized milk-solid dumplings soaked in aromatic rose and cardamom flavored sugar syrup." },
          { name: "Sizzling Brownie with Ice Cream", description: "A hot, dense chocolate brownie served on a sizzling hot plate with vanilla bean ice cream and hot fudge syrup.", isPopular: true },
          { name: "Shahi Rabdi", description: "Rich, creamy condensed-milk sweet topped with crushed pistachios, almonds, and saffron strands." }
        ]
      }
    ]
  },
  {
    id: "non-veg",
    name: "Non-Veg",
    subcategories: [
      {
        name: "Chicken Starters",
        items: [
          { name: "Chicken Lollipop", description: "Golden fried chicken winglets shaped like drumsticks, tossed in hot szechuan chili sauce.", isPopular: true },
          { name: "Chili Chicken (Dry)", description: "Crispy chicken chunks wok-tossed with green bell peppers, red onion layers, garlic, and hot soy chili glaze." },
          { name: "Chicken 65", description: "Southern Indian style deep-fried spiced chicken sautéed with fresh curry leaves and green chilies." }
        ]
      },
      {
        name: "Chicken Curry",
        items: [
          { name: "Classic Butter Chicken", description: "Tandoori grilled chicken shreds folded into a creamy, buttery tomato sauce scented with dry fenugreek leaves.", isPopular: true },
          { name: "Kadhai Chicken", description: "Juicy chicken pieces cooked with freshly pounded kadhai spices, onions, and bell peppers in a traditional gravy." },
          { name: "Handi Chicken", description: "Succulent chicken cooked slowly in a clay handi with rich onions, tomatoes, and aromatic whole spices." },
          { name: "Mughlai Chicken Curry", description: "A luxurious cashew-nut based white gravy with hard boiled eggs and rich cardamom notes." }
        ]
      },
      {
        name: "Fish",
        items: [
          { name: "Fish Amritsari Fry", description: "Boneless fish fillets marinated in carom-scented chickpea batter and fried crisp, served with lemon wedges." },
          { name: "Fish Tikka Masala", description: "Clay-oven grilled fish chunks tossed in a highly seasoned spiced onion-tomato curry.", isPopular: true },
          { name: "Homestyle Fish Curry", description: "A comforting tangy fish gravy made with local Madhya Pradesh spices and fresh coriander leaves." }
        ]
      },
      {
        name: "Egg",
        items: [
          { name: "Dhaba Style Egg Curry", description: "Pan-fried hard-boiled eggs simmered in a spicy, homestyle onion and tomato gravy." },
          { name: "Masala Egg Bhurji", description: "Scrambled eggs wok-tossed with chopped green chilies, onions, tomatoes, and local spice powders." },
          { name: "Double Egg Masala Omelette", description: "Fluffy double egg pan-fried omelette folded with fresh herbs, green chilies, and ground pepper." }
        ]
      },
      {
        name: "Biryani",
        items: [
          { name: "Hyderabadi Chicken Dum Biryani", description: "Fragrant long-grain Basmati rice and tender chicken marinated in spices, dum-cooked slowly in sealed handi.", isPopular: true },
          { name: "Special Mutton Biryani", description: "Aromatic Basmati rice slow cooked with tender local mutton shank pieces, saffron, and fried onions." },
          { name: "Royal Egg Biryani", description: "Baked Basmati rice layered with seasoned hard-boiled eggs, mint leaves, and brown onions, served with cooling raita." }
        ]
      },
      {
        name: "Tandoori",
        items: [
          { name: "Full Tandoori Chicken", description: "Whole premium chicken marinated in spicy hung-curd and mustard oil, roasted in a blazing clay tandoor.", isPopular: true },
          { name: "Chicken Malai Tikka", description: "Super-tender chicken chunks marinated in cream, cheese, cardamoms, and cashews, grilled over soft coals." },
          { name: "Achari Chicken Tikka", description: "Charcoal-grilled chicken pieces infused with pickles, mustard seeds, and fennel marinade." }
        ]
      },
      {
        name: "Rice",
        items: [
          { name: "Chicken Fried Rice", description: "Fluffy rice wok-fried with tender chicken bits, scrambled eggs, spring onions, and light soy seasoning." },
          { name: "Egg Fried Rice", description: "Wok-fried Basmati rice tossed with double scrambled eggs, sweet cabbage, and soy sauce." },
          { name: "Schezwan Chicken Fried Rice", description: "Fiery wok-fried rice with shredded chicken, eggs, scallions, and home-brewed spicy red Schezwan sauce." }
        ]
      },
      {
        name: "Chinese",
        items: [
          { name: "Chicken Manchurian (Wet / Dry)", description: "Crispy chicken fritters tossed in sweet-sour dark garlic-ginger Chinese gravy." },
          { name: "Chicken Chili Garlic Noodles", description: "Stir-fried wok noodles with shredded chicken, garlic pods, and spicy red pepper paste." }
        ]
      }
    ]
  },
  {
    id: "beverages",
    name: "Beverages",
    subcategories: [
      {
        name: "Tea & Coffee",
        items: [
          { name: "Special Masala Chai", description: "Freshly brewed milk tea infused with crushed ginger, green cardamoms, cinnamon, and cloves." },
          { name: "Elachi Tea", description: "Comforting milk tea prepared with fresh green cardamom pods." },
          { name: "Hot Cappuccino", description: "A rich double-shot espresso topped with hot frothy steamed milk and a dusting of fine cocoa." },
          { name: "Traditional Filter Coffee", description: "South Indian style strong decoction coffee frothed with boiling hot milk in a brass tumbler." }
        ]
      },
      {
        name: "Cold Coffee",
        items: [
          { name: "Classic Cold Coffee", description: "Chilled whipped coffee blended with fresh whole milk and dark chocolate syrup.", isPopular: true },
          { name: "Cold Coffee with Vanilla Ice Cream", description: "Classic creamy blended coffee topped with a thick scoop of Madagascar vanilla bean ice cream." },
          { name: "Hazelnut Cold Coffee", description: "Creamy cold coffee infused with gourmet roasted hazelnut syrup." }
        ]
      },
      {
        name: "Fresh Juice",
        items: [
          { name: "Sweet Lime Juice (Mosambi)", description: "Freshly cold-pressed sweet lime juice, lightly salted and sweet, served chilled." },
          { name: "Fresh Orange Juice", description: "Pure squeezed oranges packed with vitamins, served with ice or natural." },
          { name: "Pineapple Energizer", description: "Squeezed tropical pineapples with a pinch of black salt and mint." }
        ]
      },
      {
        name: "Mocktails",
        items: [
          { name: "Classic Virgin Mojito", description: "Muddled fresh mint leaves, lime wedges, pure sugar cane syrup, topped with sparkling club soda and crushed ice.", isPopular: true },
          { name: "Blue Lagoon Mocktail", description: "A stunning vibrant blue drink of sweet curacao syrup, freshly squeezed lime, and carbonated lemon-lime soda." },
          { name: "Sunset Glory", description: "A gorgeous layered mocktail made of fresh orange juice, sweet grenadine syrup, and club soda." },
          { name: "Royal Fruit Punch", description: "A refreshing blend of mango, pineapple, orange juices finished with vanilla syrup and soda." }
        ]
      },
      {
        name: "Soft Drinks",
        items: [
          { name: "Coca Cola / Thums Up", description: "Refreshing carbonated cola served with lemon slices and ice cubes." },
          { name: "Sprite / Fanta", description: "Fizzy citrus carbonated soft drinks, chilled to perfection." }
        ]
      },
      {
        name: "Milkshakes",
        items: [
          { name: "Oreo Cookie Milkshake", description: "Thick creamy vanilla ice cream blended with crushed chocolate Oreo cookies and fudge sauce.", isPopular: true },
          { name: "Rich Chocolate Milkshake", description: "Creamy whole milk blended with luxury dark Belgian chocolate cocoa and chocolate ice cream." },
          { name: "Alfonso Mango Shake", description: "Luscious sweet seasonal Alfonso mango puree blended with chilled milk and premium ice cream." }
        ]
      },
      {
        name: "Mineral Water",
        items: [
          { name: "Premium Mineral Water", description: "Chilled packaged purified drinking water bottle." }
        ]
      }
    ]
  }
];
