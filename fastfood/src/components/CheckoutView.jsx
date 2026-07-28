import React from "react";
import { ArrowLeft } from "lucide-react";
import CartLineItem from "./CartLineItem";
import DrinkUpsell from "./DrinkUpsell";
import OrderConfirmation from "./OrderConfirmation";

export default function CheckoutView({
  cartItems,
  cartCount,
  cartTotal,
  orderPlaced,
  onBack,
  onChangeQty,
  onRemove,
  onAddDrink,
  onPlaceOrder,
  onBackToMenu,
}) {
  return (
    <div className="max-w-2xl mx-auto px-5 py-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-stone-400 hover:text-white mb-4 text-sm font-semibold"
      >
        <ArrowLeft size={16} /> Back to Menu
      </button>

      <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Checkout</h2>

      {orderPlaced ? (
        <OrderConfirmation onBackToMenu={onBackToMenu} />
      ) : (
        <>
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5">
            {cartItems.length === 0 ? (
              <p className="text-stone-500 text-sm text-center py-8">
                Your cart is empty. Go add something tasty!
              </p>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <CartLineItem key={item.id} item={item} onChangeQty={onChangeQty} onRemove={onRemove} />
                ))}
              </div>
            )}
          </div>

          <DrinkUpsell onAddDrink={onAddDrink} />

          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 mt-5">
            <div className="flex justify-between text-sm text-stone-400 mb-1">
              <span>Items</span>
              <span>{cartCount}</span>
            </div>
            <div className="flex justify-between text-lg font-black mb-4">
              <span>Total</span>
              <span className="text-amber-400">Rs. {cartTotal}</span>
            </div>
            <button
              disabled={cartItems.length === 0}
              onClick={onPlaceOrder}
              className="w-full bg-red-600 disabled:bg-stone-800 disabled:text-stone-600 hover:bg-red-500 text-white font-bold py-3 rounded-full transition-colors"
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
