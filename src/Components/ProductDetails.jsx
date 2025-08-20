import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../CartContext"; // adjust path if needed

export default function ProductDetails() {
  const { id } = useParams(); // grabs the product id from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { dispatch } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading product...</p>;
  if (!product) return <p className="text-center mt-10">Product not found</p>;
  

  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // hide after 2s
  };
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row gap-6">
        {/* Image */}
        <img
          src={product.image}
          alt={product.title}
          className="h-64 w-auto object-contain mx-auto"
        />

        {/* Details */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-sm text-gray-500 mb-2">Category: {product.category}</p>
          <p className="text-xl font-bold text-orange-500 mb-4">${product.price}</p>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Add to Cart
          </button>
          {added && (
            <p className="mt-2 text-green-600 font-semibold">
              ✅ Added to cart!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
