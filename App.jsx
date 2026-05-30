import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useState } from "react";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Cart from "./pages/Cart";

function App() {

  // LOGIN USER DATA
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>

      <Header user={user} setUser={setUser} />

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={
            <Login setUser={setUser} />
          }
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <Products user={user} />
          }
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/add-product"
          element={
            <ProtectedRoute
              user={user}
              role="admin"
            >
              <AddProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-product/:id"
          element={
            <ProtectedRoute
              user={user}
              role="admin"
            >
              <EditProduct />
            </ProtectedRoute>
          }
        />

        {/* USER ROUTE */}
        <Route
          path="/cart"
          element={
            <ProtectedRoute
              user={user}
              role="user"
            >
              <Cart />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;