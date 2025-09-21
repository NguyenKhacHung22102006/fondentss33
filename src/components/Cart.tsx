import CartItem from "./CartItem";

type CartItemType = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  cart: CartItemType[];
  updateCart: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
};

const Cart = ({ cart, updateCart, removeFromCart }: Props) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div  style={{ border: "1px solid #f00", width: "400px", padding: "10px" }}>
      <h3 className="text-[red] ">Your Cart</h3>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <table border={1} width="100%">
          <thead>
            <tr>
              <th>STT</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <CartItem
                key={item.id}
                index={index}
                item={item}
                updateCart={updateCart}
                removeFromCart={removeFromCart}
              />
            ))}
          </tbody>
        </table>
      )}
      <h4 style={{ textAlign: "right", color: "red" }}>{total} USD</h4>
    </div>
  );
};

export default Cart;
