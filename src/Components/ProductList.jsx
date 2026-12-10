import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { useDebounce } from "../hooks/useDebounce";

const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: "Essence Mascara Lash Princess",
    category: "beauty",
    price: 9.99,
    description:
      "The Essence Mascara Lash Princess is a popular mascara known for giving volume and length to eyelashes.",
    rating: 2.56,
    stock: 99,
    thumbnail: "/images/mascara.jpg",
  },
  {
    id: 2,
    title: "Eyeshadow Palette with Mirror",
    category: "beauty",
    price: 19.99,
    description:
      "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating different eye looks.",
    rating: 2.86,
    stock: 34,
    thumbnail: "/images/eyeshadow.jpg",
  },
  {
    id: 3,
    title: "Powder Canister",
    category: "beauty",
    price: 14.99,
    description:
      "The Powder Canister is a finely milled setting powder designed to set makeup and control shine.",
    rating: 4.64,
    stock: 89,
    thumbnail: "/images/powder.jpg",
  },
  {
    id: 4,
    title: "Red Lipstick",
    category: "beauty",
    price: 12.99,
    description:
      "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips.",
    rating: 4.36,
    stock: 91,
    thumbnail: "/images/lipstick.jpg",
  },
  {
    id: 5,
    title: "Red Nail Polish",
    category: "beauty",
    price: 8.99,
    description:
      "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails.",
    rating: 4.32,
    stock: 79,
    thumbnail: "/images/red nail .jpg",
  },
];

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    let active = true;

    fetch("/api/products?limit=20")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Something went wrong");
        }
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        } else {
          setProducts(FALLBACK_PRODUCTS);
        }
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setProducts(FALLBACK_PRODUCTS);
        setError("Failed to load live API products; showing fallback list.");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(
      products
        .map((product) => (product.category || "").toLowerCase().trim())
        .filter(Boolean)
    );
    return ["all", ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return products.filter((product) => {
      const productCategory = (product.category || "").toLowerCase().trim();
      const productTitle = (product.title || "").toLowerCase();

      const matchesCategory =
        selectedCategory === "all" || productCategory === selectedCategory;

      const matchesSearch =
        !query ||
        productTitle.includes(query) ||
        productCategory.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [products, debouncedSearch, selectedCategory]);

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Explorer</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 capitalize"
        >
          {categories.map((category) => (
            <option key={category} value={category} className="capitalize">
              {category === "all" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="text-sm text-red-600 mb-4">{error}</p>
      )}

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;