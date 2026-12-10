import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function getProductImage(product) {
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
  if (title.includes("calvin klein") || title.includes("ck one")) return "/images/perfumes.jpg";
  if (title.includes("chanel")) return "/images/perfumes.jpg";

  if (title.includes("apple")) return "/images/apple.jpg";
  if (title.includes("beef")) return "/images/beef.jpg";
  if (title.includes("meat") || title.includes("chicken")) return "/images/meat.jpg";
  if (title.includes("cat")) return "/images/cats.jpg";
  if (title.includes("oil")) return "/images/oil.jpg";

  if (title.includes("bed")) return "/images/bed.jpg";
  if (title.includes("sofa")) return "/images/sofa.jpg";
  if (title.includes("chair")) return "/images/chair.jpg";
  if (title.includes("table")) return "/images/table.jpg";
  if (title.includes("wooden")) return "/images/woodens.jpg";
  if (title.includes("dance")) return "/images/dance.jpg";

  if (category.includes("fragrance")) return "/images/perfumes.jpg";
  if (category.includes("groceries")) return "/images/oil.jpg";
  if (category.includes("furniture")) return "/images/woodens.jpg";

  return product?.thumbnail || "/images/perfumes.jpg";
}

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const imageSrc = getProductImage(product);

  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between">
      <div className="w-full h-52 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={imageSrc}
          alt={product.title}
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="mt-3">
        <h2 className="text-lg font-bold text-gray-800">{product.title}</h2>
        {product.price !== undefined && (
          <p className="text-sm text-gray-600 mt-1">${product.price}</p>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="flex-1 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm hover:bg-gray-800"
        >
          Add to Cart
        </button>

        <Link
          to={`/product/${product.id}`}
          state={{product}}
          className="flex-1 text-center bg-blue-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-600"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;