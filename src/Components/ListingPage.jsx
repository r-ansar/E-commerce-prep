import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []); // run once when component mounts

  if (loading) return <p className="text-center mt-10">Loading products...</p>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-40 w-auto object-contain mx-auto"
          />
          <h2 className="text-lg font-semibold mt-4 line-clamp-2">
            {product.title}
          </h2>
          <p className="text-orange-500 font-bold mt-2">${product.price}</p>
          <Link
            to={`/Product/${product.id}`}
            className="mt-4 inline-block text-center bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
