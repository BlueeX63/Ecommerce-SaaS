"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HORIZON_PRODUCTS, useHorizon } from "../../HorizonContext";
import { ArrowLeft, ChevronLeft, ChevronRight, Heart, Maximize2, Star } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { DeliveryEstimate } from "@/components/storefront/DeliveryEstimate";
import { useProductReviews } from "@/lib/storefront/reviews";
export default function HorizonProductDetail({ initialProduct }: { initialProduct?: any } = {}) {
  const params = useParams();
  const { addToCart, toggleWishlist, wishlist, basePath, currencySymbol } = useHorizon();
  const id = params?.id as string;
  const product = initialProduct || HORIZON_PRODUCTS.find((p: any) => p.id === id);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const gallery = product?.gallery || (product ? [product.image] : []);

  const { reviews } = useProductReviews(product?.id);

  const isWishlisted = product ? wishlist.some(item => item.id === product.id) : false;

  const handleNextImage = () => {
    setDirection(1);
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const handlePrevImage = () => {
    setDirection(-1);
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  if (!product) {
    return (
      <div className="bg-[#FAFAFA] min-h-screen text-[#111] flex flex-col items-center justify-center px-6">
        <p className="font-cormorant text-5xl italic mb-6">Not found.</p>
        <Link href={`${basePath}/products`} className="font-outfit text-[10px] uppercase tracking-[0.3em] text-black/50 hover:text-black transition-colors">
          Return to Archive
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-[#111] pt-32 pb-40">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">

        <Link href={`${basePath}/products`} className="group inline-flex items-center gap-4 pointer-events-auto mb-20" style={{ cursor: "none" }}>
          <ArrowLeft className="w-4 h-4 text-black/40 group-hover:text-black transition-all group-hover:-translate-x-2" strokeWidth={1.5} />
          <span className="font-outfit text-[10px] uppercase tracking-[0.3em] text-black/50 group-hover:text-black transition-colors duration-500 font-medium">
            Return to Archive
          </span>
        </Link>

        <div className="flex flex-col lg:flex-row gap-16 xl:gap-32 items-start">
          
          {/* Product Info - Sticky */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-5/12 flex flex-col justify-center lg:sticky lg:top-40 order-2 lg:order-1"
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="font-outfit text-[10px] uppercase tracking-[0.4em] text-black/60 font-medium">
                {product.category}
              </span>
              <span className="w-1 h-1 rounded-full bg-black/20"></span>
              <span className="font-outfit text-[10px] text-black/40 tracking-[0.2em] font-medium uppercase">
                {product.format}
              </span>
            </div>

            <h1 className="font-cormorant text-6xl md:text-8xl font-light leading-[1.1] text-[#111] mb-10 tracking-tight">
              {product.name}
            </h1>

            <p className="font-outfit text-sm font-light leading-loose text-black/60 mb-16 max-w-md">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-12 mb-20 border-y border-black/5 py-10 max-w-md">
               <div>
                  <h4 className="font-outfit text-[9px] uppercase tracking-[0.3em] text-black/40 mb-4 font-medium">Specification</h4>
                  <p className="font-outfit font-light text-sm text-[#111]">{product.format}</p>
               </div>
               <div>
                  <h4 className="font-outfit text-[9px] uppercase tracking-[0.3em] text-black/40 mb-4 font-medium">Archive Size</h4>
                  <p className="font-outfit font-light text-sm text-[#111]">{product.fileSize}</p>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-8 max-w-md pointer-events-auto">
              <div className="font-outfit text-4xl font-light text-[#111]">
                {currencySymbol}{product.price.toFixed(2)}
              </div>
              <div className="flex gap-4 w-full sm:w-auto flex-1">
                <button 
                  onClick={() => addToCart(product)}
                  style={{ cursor: "none" }}
                  className="flex-1 bg-black text-white py-5 px-8 font-outfit text-[10px] uppercase tracking-[0.3em] hover:bg-black/80 transition-colors duration-500 font-medium pointer-events-auto"
                >
                  Acquire Asset
                </button>
                <button 
                  onClick={() => toggleWishlist(product)}
                  style={{ cursor: "none" }}
                  className="w-16 flex-shrink-0 bg-black/5 text-black flex items-center justify-center hover:bg-black/10 transition-colors duration-500 group pointer-events-auto"
                >
                  <Heart className={`w-4 h-4 stroke-[1.5] ${isWishlisted ? 'fill-black text-black' : 'group-hover:text-black'}`} />
                </button>
              </div>
            </div>
          <DeliveryEstimate productId={product.id} currencySymbol={currencySymbol} tone="light" className="mt-10 max-w-md pointer-events-auto" />
          </motion.div>

          {/* Image Gallery & Reviews - Scrolls */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-7/12 relative flex flex-col gap-24 order-1 lg:order-2 w-full"
          >
            {/* Sliding Image Gallery */}
            <div className="relative aspect-[4/3] md:aspect-video lg:aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5] group">
              {product.isNew && (
                <div className="absolute top-8 left-8 z-30 text-white bg-black/90 backdrop-blur px-5 py-3 text-[9px] uppercase tracking-[0.3em] font-outfit font-medium">
                  New Release
                </div>
              )}
              
              <AnimatePresence initial={false} custom={direction}>
                <motion.img
                  key={activeImageIndex}
                  src={gallery[activeImageIndex]}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.2 }
                  }}
                  className="absolute inset-0 w-full h-full object-cover opacity-95"
                />
              </AnimatePresence>
              
              {gallery.length > 1 && (
                <>
                  <button 
                    onClick={handlePrevImage}
                    className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/80 backdrop-blur flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto hover:bg-white hover:scale-105"
                    style={{ cursor: "none" }}
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                  </button>
                  <button 
                    onClick={handleNextImage}
                    className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/80 backdrop-blur flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-auto hover:bg-white hover:scale-105"
                    style={{ cursor: "none" }}
                  >
                    <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                  </button>
                  
                  {/* Indicators */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
                    {gallery.map((_: string, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setDirection(idx > activeImageIndex ? 1 : -1);
                          setActiveImageIndex(idx);
                        }}
                        className={`h-1 transition-all duration-300 pointer-events-auto ${idx === activeImageIndex ? 'w-8 bg-black' : 'w-2 bg-black/30'}`}
                        style={{ cursor: "none" }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Reviews Section */}
            <div className="border-t border-black/5 pt-16 pointer-events-auto">
              <h2 className="font-cormorant text-4xl font-light text-[#111] mb-12">Client Feedback</h2>
              
              <div className="space-y-8 mb-16">
                {reviews.length === 0 ? (
                  <p className="font-outfit text-sm font-light text-black/50 italic">No feedback available for this asset yet.</p>
                ) : (
                  reviews.map((review) => (
                    <div key={review.id} className="bg-white p-8 border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-outfit font-medium text-sm text-[#111]">{review.authorName}</h4>
                          <p className="font-outfit text-[10px] text-black/40 tracking-widest uppercase mt-1">{new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-[#F5D061] text-[#F5D061]' : 'text-black/10'}`} strokeWidth={1} />
                          ))}
                        </div>
                      </div>
                      {review.comment && (
                        <p className="font-outfit text-sm font-light leading-relaxed text-black/70">
                          "{review.comment}"
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Leave Feedback */}
              <div className="bg-[#F5F5F5] p-10">
                <h3 className="font-cormorant text-3xl font-light text-[#111] mb-4">Leave Feedback</h3>
                <p className="font-outfit text-sm font-light text-black/60 mb-8">
                  To keep feedback genuine, only delivered purchases can be reviewed. Write yours from your orders page.
                </p>
                <Link
                  href={`${basePath}/orders`}
                  className="py-4 px-8 bg-black text-white text-[10px] uppercase tracking-[0.3em] font-outfit font-medium transition-all duration-300 hover:bg-black/80 inline-block"
                >
                  GO TO ORDERS
                </Link>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
