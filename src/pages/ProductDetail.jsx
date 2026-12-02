import React, { useEffect, useState } from "react";
import { initialProducts } from "../data/products";
import { Link, useParams } from "react-router-dom";
import { ChevronLeft, ShoppingCart, Tag, Zap } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const {addToCart} = useCart()

  useEffect(() => {
    const foundProduct = initialProducts.find(
      (data) => data.id === Number(id)
    );

    setProduct(foundProduct);
  }, [id]);

  console.log("my product", product);

  // Product milne tak wait karo
  if (!product) {
    return (
      <div className="container mx-auto p-10 text-white">
        Product not found
      </div>
    );
  }

  return (
    <div className="container bg-gray-900 mx-auto px-4 md:px-8 shadow-2xl p-6 md:p-12 border-gray-800 min-h-screen rounded-2xl">

      <Link to="/">
        <button className="text-gray-400 flex items-center hover:text-orange-400 transition duration-150 mb-12 font-semibold text-lg cursor-pointer">
          <ChevronLeft />
          <span>Back to All Products</span>
        </button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="w-full">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover rounded-2xl shadow-2xl border-4 border-gray-800"
          />
        </div>

        <div className="flex flex-col">
            <div>
                <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight tracking-tighter">{product.name}</h1>
            </div>

            <p className="text-3xl font-extrabold text-orange-400 mb-4">
                ₹{product.price.toFixed(2)}
            </p>

            <h2 className="text-xl font-bold text-gray-200 mb-2 border-b border-e-orange-900/50 pb-2 flex items-center space-x-2"><Tag className="text-orange-500 w-5 h-5"/><span>Product Overview</span></h2>

            <p className="text-lg leading-relaxed text-gray-500 mb-3">
                {product.description}
            </p>
            <ul className="space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border-gray-700">
                <li className="flex items-center space-x-3 text-lg"><Zap className="w-5 h-5 text-orange-500"/><span>High-Quality, Professional Grade Materials.</span></li>
                <li className="flex items-center space-x-3 text-lg"><Zap className="w-5 h-5 text-orange-500"/><span>Comprehensive 1-year Manufacturer Warranty.</span></li>
                <li className="flex items-center space-x-3 text-lg"><Zap className="w-5 h-5 text-orange-500"/><span>Immediate Shipping for In-stock Items.</span></li>
            </ul>

            <div className="mt-5 space-y-4 flex justify-center items-center flex-col">
                <button onClick={()=>addToCart(product)} className='w-full bg-orange-600 py-3 text-white rounded-full uppercase tracking-wider font-bold cursor-pointer shadow-lg shadow-orange-800/50 hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-pink-600/50'>
                        <ShoppingCart className='w-6 h-6'/> <span>Add to Cart</span>
                </button>

                <Link to={'/'} className='w-full border border-orange-600 text-orange-400 py-3 rounded-full uppercase tracking-wider font-bold cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-orange-600'>Keep Shopping</Link>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;