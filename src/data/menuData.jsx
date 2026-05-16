// Complete menu data with 24 realistic food items
const menuData = [
  // Starters
  {
    id: 1,
    name: "Crispy Spring Rolls",
    description: "Golden fried rolls stuffed with fresh vegetables and glass noodles, served with sweet chili sauce",
    price: 249,
    rating: 4.5,
    category: "Starters",
    veg: true,
    image: "https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    name: "Chicken Satay",
    description: "Tender grilled chicken skewers marinated in aromatic spices with creamy peanut dipping sauce",
    price: 299,
    rating: 4.7,
    category: "Starters",
    veg: false,
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    name: "Paneer Tikka",
    description: "Smoky chargrilled cottage cheese cubes marinated in spiced yogurt with mint chutney",
    price: 279,
    rating: 4.6,
    category: "Starters",
    veg: true,
    image: "https://images.pexels.com/photos/3850916/pexels-photo-3850916.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 4,
    name: "Fish Amritsari",
    description: "Crispy battered fish fillets seasoned with carom seeds and spices, served with tartar sauce",
    price: 349,
    rating: 4.4,
    category: "Starters",
    veg: false,
    image: "https://images.pexels.com/photos/6287525/pexels-photo-6287525.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  // Main Course
  {
    id: 5,
    name: "Butter Chicken",
    description: "Tender chicken pieces in a rich, creamy tomato-butter gravy with aromatic fenugreek notes",
    price: 399,
    rating: 4.8,
    category: "Main Course",
    veg: false,
    image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 6,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils simmered overnight in butter and cream, rich and velvety",
    price: 299,
    rating: 4.6,
    category: "Main Course",
    veg: true,
    image: "https://images.pexels.com/photos/7525199/pexels-photo-7525199.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 7,
    name: "Rogan Josh",
    description: "Aromatic Kashmiri-style braised lamb in a rich gravy of Kashmiri chilies and yogurt",
    price: 449,
    rating: 4.7,
    category: "Main Course",
    veg: false,
    image: "https://images.pexels.com/photos/7625064/pexels-photo-7625064.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 8,
    name: "Palak Paneer",
    description: "Cottage cheese cubes in a vibrant spinach gravy with garlic and cumin tempering",
    price: 329,
    rating: 4.5,
    category: "Main Course",
    veg: true,
    image: "https://images.pexels.com/photos/7257398/pexels-photo-7257398.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  // Pizza
  {
    id: 9,
    name: "Margherita Pizza",
    description: "Classic Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, and fragrant basil",
    price: 399,
    rating: 4.5,
    category: "Pizza",
    veg: true,
    image: "https://images.pexels.com/photos/2762942/pexels-photo-2762942.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 10,
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce base with grilled chicken, red onions, and mozzarella cheese",
    price: 449,
    rating: 4.6,
    category: "Pizza",
    veg: false,
    image: "https://images.pexels.com/photos/2144205/pexels-photo-2144205.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 11,
    name: "Farmhouse Pizza",
    description: "Loaded with mushrooms, bell peppers, olives, and onions on a crispy thin crust",
    price: 429,
    rating: 4.4,
    category: "Pizza",
    veg: true,
    image: "https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 12,
    name: "Pepperoni Pizza",
    description: "Generous layers of spicy pepperoni with stretchy mozzarella on our signature tomato base",
    price: 469,
    rating: 4.7,
    category: "Pizza",
    veg: false,
    image: "https://images.pexels.com/photos/4109111/pexels-photo-4109111.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  // Burgers
  {
    id: 13,
    name: "Classic Veg Burger",
    description: "Crispy veg patty with fresh lettuce, tomato, and our secret sauce in a toasted brioche bun",
    price: 249,
    rating: 4.3,
    category: "Burgers",
    veg: true,
    image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 14,
    name: "Smoky BBQ Burger",
    description: "Juicy chicken patty glazed with smoky BBQ sauce, cheddar cheese, and crispy onion rings",
    price: 299,
    rating: 4.6,
    category: "Burgers",
    veg: false,
    image: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 15,
    name: "Double Cheese Burger",
    description: "Two smashed patties with melted American cheese, pickles, and special house sauce",
    price: 349,
    rating: 4.8,
    category: "Burgers",
    veg: false,
    image: "https://images.pexels.com/photos/1199960/pexels-photo-1199960.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 16,
    name: "Paneer Zinger Burger",
    description: "Crispy paneer fillet with spicy mayo, jalapenos, and crunchy coleslaw",
    price: 279,
    rating: 4.4,
    category: "Burgers",
    veg: true,
    image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  // Drinks
  {
    id: 17,
    name: "Mango Lassi",
    description: "Thick and creamy yogurt smoothie blended with Alphonso mango pulp and a hint of cardamom",
    price: 149,
    rating: 4.7,
    category: "Drinks",
    veg: true,
    image: "https://images.pexels.com/photos/6287529/pexels-photo-6287529.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 18,
    name: "Iced Matcha Latte",
    description: "Premium Japanese matcha whisked with cold milk and sweetened with vanilla syrup",
    price: 199,
    rating: 4.5,
    category: "Drinks",
    veg: true,
    image: "https://images.pexels.com/photos/5946631/pexels-photo-5946631.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 19,
    name: "Fresh Lime Soda",
    description: "Refreshing lime juice with soda, a pinch of black salt, and crushed mint leaves",
    price: 99,
    rating: 4.3,
    category: "Drinks",
    veg: true,
    image: "https://images.pexels.com/photos/6205388/pexels-photo-6205388.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 20,
    name: "Cold Coffee",
    description: "Rich blended coffee with ice cream, chocolate drizzle, and whipped cream on top",
    price: 179,
    rating: 4.6,
    category: "Drinks",
    veg: true,
    image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  // Desserts
  {
    id: 21,
    name: "Gulab Jamun",
    description: "Soft and spongy milk dumplings soaked in rose-cardamom sugar syrup, served warm",
    price: 149,
    rating: 4.7,
    category: "Desserts",
    veg: true,
    image: "https://images.pexels.com/photos/9608636/pexels-photo-9608636.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 22,
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten center, served with vanilla ice cream and berry compote",
    price: 249,
    rating: 4.8,
    category: "Desserts",
    veg: true,
    image: "https://images.pexels.com/photos/2067460/pexels-photo-2067460.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 23,
    name: "Tiramisu",
    description: "Classic Italian dessert with layers of espresso-soaked ladyfingers and mascarpone cream",
    price: 299,
    rating: 4.6,
    category: "Desserts",
    veg: true,
    image: "https://images.pexels.com/photos/5710995/pexels-photo-5710995.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 24,
    name: "Rasmalai",
    description: "Soft cottage cheese patties soaked in saffron-infused sweet milk with pistachio garnish",
    price: 199,
    rating: 4.5,
    category: "Desserts",
    veg: true,
    image: "https://images.pexels.com/photos/7525199/pexels-photo-7525199.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

export const categories = ["All", "Starters", "Main Course", "Pizza", "Burgers", "Drinks", "Desserts"];

export default menuData;
