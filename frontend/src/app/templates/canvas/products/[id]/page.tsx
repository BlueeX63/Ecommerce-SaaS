"use client";

import { useParams } from "next/navigation";
import { ALL_PRODUCTS, useCart } from "../../CartContext";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

import { DeliveryEstimate } from "@/components/storefront/DeliveryEstimate";
import { useProductReviews } from "@/lib/storefront/reviews";
export default function CanvasProductDetailPage({ initialProduct }: { initialProduct?: any } = {}) {
  const params = useParams();
  const id = params?.id as string;
  const product = initialProduct || ALL_PRODUCTS.find((p) => p.id === id);
  const { addToCart, toggleWishlist, isInWishlist, basePath, currencySymbol } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const { reviews: productReviews } = useProductReviews(product?.id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">
        <h1 className="font-serif text-6xl italic tracking-tighter mb-8">Not Found.</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-12">The object you seek is unavailable.</p>
        <Link
          href={`${basePath}/products`}
          className="border border-white/20 px-8 py-4 text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
        >
          Return to Archive
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    setIsAdding(true);
    addToCart(product, 1);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-black text-white relative pt-24 lg:pt-0">
      
      {/* Left: Cinematic Image Viewer */}
      <div className="w-full lg:w-1/2 lg:h-screen lg:sticky top-0 border-b lg:border-b-0 lg:border-r border-white/10 relative overflow-hidden group">
        <Link
          href={`${basePath}/products`}
          className="absolute top-8 left-8 z-20 text-[10px] uppercase tracking-[0.2em] text-white/70 hover:text-white transition-colors mix-blend-difference"
        >
          [ Back ]
        </Link>
        
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src={product.image}
          alt={product.name}
          className="w-full h-[60vh] lg:h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s] ease-out"
        />
      </div>

      {/* Right: Product Details */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 min-h-screen">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl w-full mx-auto lg:mx-0"
        >
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-12 flex justify-between items-center border-b border-white/10 pb-4">
            <span>{product.category}</span>
            <span>ID: {product.id}</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl tracking-tighter uppercase leading-[0.8] mb-12">
            {product.name}
          </h1>
          
          <div className="font-mono text-sm tracking-[0.1em] text-white/80 mb-16">
            {currencySymbol}{product.price.toFixed(2)}
          </div>

          <div className="flex gap-8 mb-12 border-b border-white/10 pb-4">
            <button 
              onClick={() => setActiveTab("details")}
              className={`text-[10px] uppercase tracking-[0.2em] pb-4 relative transition-colors ${activeTab === "details" ? "text-white" : "text-white/30 hover:text-white/60"}`}
            >
              Details
              {activeTab === "details" && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[1px] bg-white" />
              )}
            </button>
            <button 
              onClick={() => setActiveTab("shipping")}
              className={`text-[10px] uppercase tracking-[0.2em] pb-4 relative transition-colors ${activeTab === "shipping" ? "text-white" : "text-white/30 hover:text-white/60"}`}
            >
              Logistics
              {activeTab === "shipping" && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-[1px] bg-white" />
              )}
            </button>
          </div>
          
          <div className="text-[10px] uppercase tracking-[0.2em] leading-loose text-white/50 min-h-[120px] mb-16">
            <AnimatePresence mode="wait">
              {activeTab === "details" ? (
                <motion.div
                  key="details"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>
                    A rigorous study in form and utility. Manufactured without compromise. The presence of this object commands the space it occupies. 
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>
                    Global dispatch within 48 hours. Returns accepted within a 14-day window, provided the artifact remains untouched.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-4 w-full">
            <button 
              onClick={handleAdd}
              disabled={isAdding}
              className={`flex-1 border py-6 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 ${
                isAdding 
                  ? "bg-white text-black border-white" 
                  : "border-white/30 hover:border-white hover:bg-white hover:text-black"
              }`}
            >
              {isAdding ? "Acquired" : "Acquire Object"}
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className="border border-white/30 w-[72px] flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-500"
            >
              <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </button>
          </div>

          <DeliveryEstimate productId={product.id} currencySymbol={currencySymbol} tone="dark" className="mt-10 max-w-md" />

          {/* Brutalist Reviews Section */}
          <div className="mt-32 border-t border-white/20 pt-16">
            <h2 className="font-serif text-4xl uppercase tracking-tighter mb-12">Critique & Discourse</h2>
            
            <div className="mb-16">
              {productReviews.length === 0 ? (
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-mono">No data submitted. Await input.</p>
              ) : (
                <div className="space-y-8">
                  {productReviews.map((review: any) => (
                    <div key={review.id} className="border border-white/10 p-6 bg-white/5">
                      <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-4">
                        <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-white/80">USR_{review.authorName}</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-white/40">{new Date(review.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                      </div>
                      <div className="flex gap-2 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className={`w-3 h-3 border border-white ${i < review.rating ? 'bg-white' : 'bg-transparent'}`} />
                        ))}
                      </div>
                      <p className="text-xs uppercase tracking-[0.1em] font-mono text-white/70 leading-relaxed">
                         {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border border-white/20 p-8">
              <h3 className="font-serif text-2xl uppercase tracking-tighter mb-4">Submit Data</h3>
              <p className="text-xs font-mono uppercase tracking-[0.1em] text-white/50 mb-8">
                Access restricted. Only verified, delivered acquisitions may log critique.
              </p>
              <Link
                href={`${basePath}/orders`}
                className="inline-block bg-white text-black py-4 px-8 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white border border-white transition-colors"
              >
                Go to Orders
              </Link>
            </div>
          </div>

        </motion.div>
      </div>
      
    </div>
  );
}
