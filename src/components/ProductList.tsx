import type { Product } from "../products";
import ProductItem from "./ProductItem";

type Props = {
  products: Product[];
  addToCart: (p: Product, q: number) => void;
};

const ProductList = ({ products, addToCart }: Props) => {
  return (
    <div style={{ border: "1px solid #ccc", width: "300px", padding: "10px" }}>
      <h3>List Products</h3>
      {products.map((p) => (
        <ProductItem key={p.id} product={p} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default ProductList;
