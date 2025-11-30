import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, increase, decrease, removeFromCart, total } = useCart();

  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      {cart.length === 0 && <p>Your cart is empty 😕</p>}

      {cart.map((item) => (
        <div className="flex justify-between items-center py-4 border-b" key={item.id}>
          <img src={item.img} alt="" className="w-20 rounded" />
          <p className="font-semibold">{item.name}</p>
          <div className="flex items-center gap-2">
            <button onClick={() => decrease(item.id)}>-</button>
            <span>{item.qty}</span>
            <button onClick={() => increase(item.id)}>+</button>
          </div>
          <p>₹{item.price * item.qty}</p>
          <button onClick={() => removeFromCart(item.id)}>❌</button>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-6">Total: ₹{total}</h2>
    </div>
  );
}
