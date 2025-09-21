import { useState } from "react";

type CartItemType = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  item: CartItemType;
  index: number;
  updateCart: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
};

const CartItem = ({ item, index, updateCart, removeFromCart }: Props) => {
  const [qty, setQty] = useState<number>(item.quantity);

  return (
    <tr>
      <td>{index + 1}</td>
      <td>{item.name}</td>
      <td>{item.price} USD</td>
      <td>
        <input
          type="number"
          min={1}
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
        />
      </td>
      <td>
        <button onClick={() => updateCart(item.id, qty)}>Update</button>
        <button onClick={() => removeFromCart(item.id)}>Delete</button>
      </td>
    </tr>
  );
};

export default CartItem;
