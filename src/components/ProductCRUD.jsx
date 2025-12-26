import { useState } from "react";
import api from "../api/axios";

function ProductCRUD() {
  const [name, setName] = useState("");
  const [products, setProducts] = useState([]);

  const addProduct = async () => {
    const res = await api.post("/posts", { title: name });
    setProducts([...products, res.data]);
    setName("");
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="product-container">
      <h2>Product CRUD</h2>

      <div className="product-form">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Product Name"
        />
        <button className="add-btn" onClick={addProduct}>Add</button>
      </div>

      {products.map(p => (
        <div className="product-item" key={p.id}>
          <span>{p.title}</span>
          <button className="delete-btn" onClick={() => deleteProduct(p.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductCRUD;
