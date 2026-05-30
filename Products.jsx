import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products({ user }) {

  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState([]);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));

  }, []);

  // DELETE
  function deleteProduct(id) {

    fetch(`https://fakestoreapi.com/products/${id}`, {

      method: "DELETE",

    })
      .then((res) => res.json())
      .then(() => {

        const updated = products.filter(
          (product) => product.id !== id
        );

        setProducts(updated);
      });
  }

  // ADD TO CART
  function addToCart(product) {

    setCart([...cart, product]);

    alert("Added To Cart");
  }

  // BUY
  function buyNow(product) {

    alert(`Purchased ${product.title}`);
  }

  return (
    <div className="container">

      <h1>Products</h1>

      {/* ADMIN */}
      {user?.role === "admin" && (

        <Link to="/add-product">
          <button>Add Product</button>
        </Link>

      )}

      <div className="products">

        {products.map((product) => (

          <div className="card" key={product.id}>

            <img
              src={product.image}
              alt={product.title}
            />

            <h3>{product.title}</h3>

            <p>₹{product.price}</p>

            {/* USER */}
            {user?.role === "user" && (
              <>
                <button
                  onClick={() =>
                    addToCart(product)
                  }
                >
                  Add To Cart
                </button>

                <button
                  onClick={() =>
                    buyNow(product)
                  }
                >
                  Buy Now
                </button>
              </>
            )}

            {/* ADMIN */}
            {user?.role === "admin" && (
              <>
                <Link
                  to={`/edit-product/${product.id}`}
                >
                  <button>Edit</button>
                </Link>

                <button
                  onClick={() =>
                    deleteProduct(product.id)
                  }
                >
                  Delete
                </button>
              </>
            )}

          </div>

        ))}

      </div>

    </div>
  );
}