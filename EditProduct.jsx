import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function EditProduct() {

  const { id } = useParams();

  const [title, setTitle] = useState("");

  const [price, setPrice] = useState("");

  useEffect(() => {

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {

        setTitle(data.title);

        setPrice(data.price);
      });

  }, [id]);

  function updateProduct(e) {

    e.preventDefault();

    fetch(`https://fakestoreapi.com/products/${id}`, {

      method: "PUT",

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

        alert("Product Updated");
      });
  }

  return (
    <div className="container">
      <h1>Edit Product</h1>
      <form onSubmit={updateProduct}>
        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />
        <br /><br />
        <input
          type="number"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />
        <br /><br />
        <button type="submit">
          Update
        </button>
      </form>
    </div>
  );
}