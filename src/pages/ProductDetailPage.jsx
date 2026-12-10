import { Link, useLocation, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function getDetailImage(product) {
  const title = (product?.title || "").toLowerCase();
  const category = (product?.category || "").toLowerCase();

  if (title.includes("red nail")) return "/images/red nail .jpg";
  if (title.includes("lipstick")) return "/images/lipstick.jpg";
  if (title.includes("eyeshadow")) return "/images/eyeshadow.jpg";
  if (title.includes("mascara")) return "/images/mascara.jpg";
  if (title.includes("powder")) return "/images/powder.jpg";
  if (title.includes("dior")) return "/images/diors.jpg";
  if (title.includes("jaf")) return "/images/jaf.jpg";
  if (title.includes("gucci")) return "/images/gucci.jpg";
  if (category.includes("fragrance")) return "/images/perfumes.jpg";
  if (category.includes("groceries")) return "/images/oil.jpg";
  if (category.includes("furniture")) return "/images/woodens.jpg";

  return product?.thumbnail || "/images/mascara.jpg";
}

function ProductDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const { addToCart } = useCart();

  const product = location.state?.product || {
    id,
    title: `Product #${id}`,
    category: "general",
    price: 0,
    description: "Product details are currently shown in offline mode.",
    rating: 4.5,
    stock: 10,
  };

  const imageSrc = getDetailImage(product);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link to="/" className="text-blue-600 underline text-sm">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 bg-white p-6 rounded-xl shadow-md">
        <img
          src={imageSrc}
          alt={product.title}
          className="w-full h-72 object-cover rounded-lg bg-gray-100"
        />

        <div>
          <span className="text-xs uppercase text-gray-500">{product.category}</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-1">{product.title}</h1>
          <p className="text-xl font-semibold text-blue-600 mt-2">${product.price}</p>
          <p className="text-gray-600 mt-4">{product.description}</p>
          <p className="text-sm text-gray-500 mt-3">
            Rating: {product.rating} | Stock: {product.stock}
          </p>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="mt-6 bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;