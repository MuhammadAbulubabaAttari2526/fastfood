import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import MenuView from "./components/MenuView";
import DetailView from "./components/DetailView";
import CheckoutView from "./components/CheckoutView";
import { MENU } from "./data/menu";

export default function App() {
  const [category, setCategory] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [cart, setCart] = useState({});
  const [view, setView] = useState("menu"); // menu | detail | checkout
  const [selectedItem, setSelectedItem] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = useMemo(() => {
    return MENU.filter((item) => {
      if (category !== "All" && item.cat !== category) return false;
      if (item.rating < minRating) return false;
      if (item.price < minPrice || item.price > maxPrice) return false;
      return true;
    });
  }, [category, minRating, minPrice, maxPrice]);

  const setQty = (id, qty, item) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = { ...(item || prev[id]), qty };
      }
      return next;
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const current = prev[id];
      if (!current) return prev;
      const newQty = current.qty + delta;
      const next = { ...prev };
      if (newQty <= 0) delete next[id];
      else next[id] = { ...current, qty: newQty };
      return next;
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const openDetail = (item) => {
    setSelectedItem(item);
    setView("detail");
  };

  const addFromDetail = (item, qty) => {
    setQty(item.id, (cart[item.id]?.qty || 0) + qty, item);
    setOrderPlaced(false);
    setView("checkout");
  };

  const addDrink = (drink) => {
    setQty(drink.id, (cart[drink.id]?.qty || 0) + 1, drink);
  };

  const resetFilters = () => {
    setCategory("All");
    setMinRating(0);
    setMinPrice(0);
    setMaxPrice(1000);
  };

  const goCheckout = () => {
    setOrderPlaced(false);
    setView("checkout");
  };

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans">
      <Header cartCount={cartCount} onLogoClick={() => setView("menu")} onCartClick={goCheckout} />

      {view === "menu" && (
        <MenuView
          filtered={filtered}
          category={category}
          setCategory={setCategory}
          minRating={minRating}
          setMinRating={setMinRating}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          onReset={resetFilters}
          onSelectItem={openDetail}
        />
      )}

      {view === "detail" && selectedItem && (
        <DetailView item={selectedItem} onBack={() => setView("menu")} onAddToCart={addFromDetail} />
      )}

      {view === "checkout" && (
        <CheckoutView
          cartItems={cartItems}
          cartCount={cartCount}
          cartTotal={cartTotal}
          orderPlaced={orderPlaced}
          onBack={() => setView("menu")}
          onChangeQty={changeQty}
          onRemove={removeItem}
          onAddDrink={addDrink}
          onPlaceOrder={() => setOrderPlaced(true)}
          onBackToMenu={() => {
            setCart({});
            setOrderPlaced(false);
            setView("menu");
          }}
        />
      )}
    </div>
  );
}
