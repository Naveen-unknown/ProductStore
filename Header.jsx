import { Link, useNavigate } from "react-router-dom";

export default function Header({
  user,
  setUser,
}) {

  const navigate = useNavigate();

  function logout() {

    setUser(null);

    navigate("/");
  }

  return (
    <div className="header">

      <h2>Fake Store</h2>

      <div>

        {user && (
          <>
            <Link to="/products">
              Products
            </Link>

            {user.role === "user" && (
              <Link to="/cart">
                Cart
              </Link>
            )}

            <button onClick={logout}>
              Logout
            </button>
          </>
        )}

      </div>

    </div>
  );
}