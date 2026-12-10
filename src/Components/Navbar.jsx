import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="bg-white shadow-sm border-b px-4 py-3 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-gray-800">
          Product Explorer
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="text-gray-700 hover:text-blue-600">
            Products
          </Link>
          <Link to="/cart" className="text-gray-700 hover:text-blue-600">
            Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;