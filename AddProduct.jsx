import { useState } from "react";
export default function AddProduct() {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  function addProduct(e) {
    e.preventDefault();
    fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        price,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        alert("Product Added");
      });
  }

  return (
    <div className="container">
      <h1>Add Product</h1>
      <form onSubmit={addProduct}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />
        <br /><br />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />
        <br /><br />
        <button type="submit">
          Add
        </button>
      </form>
    </div>
  );
}