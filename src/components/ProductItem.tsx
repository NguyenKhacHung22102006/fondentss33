import { useState } from "react";
import type { Product } from "../products";

type Props = {
  product: Product;
  addToCart: (p: Product, q: number) => void;
};

const ProductItem = ({ product, addToCart }: Props) => {
  const [quantity, setQuantity] = useState<number>(1);

  return (
    <div style={{ borderBottom: "1px solid #ddd", marginBottom: "10px" }}>
      <img src={product.img} alt={product.name} width="80" />
      <h4>{product.name}</h4>
      <p>{product.price} USD</p>
      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />
      <button onClick={() => addToCart(product, quantity)}>Add</button>
    </div>
  );
};

export default ProductItem;
