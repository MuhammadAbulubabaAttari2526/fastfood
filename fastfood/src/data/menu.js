export const IMG = {
  burger1: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  burger2: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80",
  burger3: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80",
  fries1: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=80",
  fries2: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=80",
  fries3: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=900&q=80",
  pizza1: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80",
  pizza2: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  pizza3: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  wings: "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=900&q=80",
  mozz: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIXHjXGWvj9nwc6PZlsB5uE7hzvBL4AAD7sl1v1YijGg&s=10",
  cola: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=900&q=80",
  Sprite: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0e3gI6TY2_1fgCIRGP7Y4xjp9wGpHCtxHYimIzrFyXw&s=10",
  Pepsi: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5uWFEmJKRXLQcwi7A0wgG7MzacMuiOKlIqxrW3fnJNg&s=10",
  Mirinda: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7dyoee3vj-43AoyfrxRUd7pbH7bcat5q0MW5ZP9xLQw&s=10",
  mango: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=80",
  cake: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
};

export const MENU = [
  { id: 1, name: "Zinger Blast Burger", cat: "Burgers", price: 450, rating: 5.0, img: IMG.burger1, desc: "Crispy fried chicken fillet, spicy mayo, pickles, sesame bun.", spicy: true },
  { id: 2, name: "Smoky BBQ Beef Burger", cat: "Burgers", price: 520, rating: 4.5, img: IMG.burger2, desc: "Grilled beef patty, smoked BBQ sauce, melted cheddar.", spicy: false },
  { id: 3, name: "Classic Cheese Burger", cat: "Burgers", price: 350, rating: 4.2, img: IMG.burger3, desc: "Beef patty, double cheese, lettuce, tomato, house sauce.", spicy: false },
  { id: 4, name: "Peri Peri Loaded Fries", cat: "Fries", price: 280, rating: 3.7, img: IMG.fries1, desc: "Crispy fries tossed in peri peri spice with cheese sauce.", spicy: true },
  { id: 5, name: "Classic Salted Fries", cat: "Fries", price: 180, rating: 4.0, img: IMG.fries2, desc: "Golden crispy fries, lightly salted, served hot.", spicy: false },
  { id: 6, name: "Cheesy Garlic Fries", cat: "Fries", price: 240, rating: 4.3, img: IMG.fries3, desc: "Fries with garlic butter drizzle and melted cheese.", spicy: false },
  { id: 7, name: "Pepperoni Fire Pizza", cat: "Pizza", price: 890, rating: 4.8, img: IMG.pizza1, desc: "Loaded pepperoni, chili flakes, mozzarella, tomato base.", spicy: true },
  { id: 8, name: "Chicken Tikka Pizza", cat: "Pizza", price: 780, rating: 4.4, img: IMG.pizza2, desc: "Desi tikka chicken, onions, capsicum, mozzarella.", spicy: true },
  { id: 9, name: "Margherita Pizza", cat: "Pizza", price: 650, rating: 3.9, img: IMG.pizza3, desc: "Fresh basil, tomato, classic mozzarella cheese.", spicy: false },
  { id: 10, name: "Crispy Chicken Wings", cat: "Sides", price: 400, rating: 4.5, img: IMG.wings, desc: "6 pcs crispy wings glazed in hot sauce.", spicy: true },
  { id: 11, name: "Mozzarella Sticks", cat: "Sides", price: 320, rating: 2.5, img: IMG.mozz, desc: "6 pcs golden fried sticks with marinara dip.", spicy: false },
  { id: 12, name: "Coka Cola", cat: "Drinks", price: 150, rating: 4.0, img: IMG.cola, desc: "Chilled cola served over ice.", spicy: false },
  { id: 13, name: "Sprite", cat: "Drinks", price: 150, rating: 4.0, img: IMG.Sprite, desc: "Chilled cola served over ice.", spicy: false },
  { id: 14, name: "Pepsi", cat: "Drinks", price: 150, rating: 4.0, img: IMG.Pepsi, desc: "Chilled cola served over ice.", spicy: false },
  { id: 15, name: "Mirinda", cat: "Drinks", price: 150, rating: 4.0, img: IMG. Mirinda, desc: "Chilled cola served over ice.", spicy: false },
  { id: 16, name: "Mango Shake", cat: "Drinks", price: 220, rating: 1, img: IMG.mango, desc: "Fresh mango blended with milk and ice cream.", spicy: false },
  { id: 17, name: "Choco Lava Cake", cat: "Desserts", price: 260, rating: 4.9, img: IMG.cake, desc: "Warm chocolate cake with a molten center.", spicy: false },
];

export const CATS = ["All", "Burgers", "Pizza", "Fries", "Sides", "Drinks", "Desserts"];
export const DRINKS = MENU.filter((m) => m.cat === "Drinks");
