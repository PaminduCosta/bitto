"use client";

import React, { useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/image";
import { useTranslation } from "react-i18next";
import { FaPlus, FaHourglassHalf } from "react-icons/fa6";
import { CartContext } from "../context/CartContext";
import { toast } from "react-hot-toast";

export interface SanityImage {
  _type?: string;
  asset: {
    _ref: string;
    _type?: string;
  };
}

export interface Product {
  _id: string;
  name: string;
  price: number;
  slug: {
    current: string;
  };
  images?: SanityImage[];
  badge?: string; // Added badge support from dummy data
}

interface CardProps {
  product: Product;
}

const Card = ({ product }: CardProps) => {
  const { t } = useTranslation();
  const { addProduct }: any = useContext(CartContext);
  // first image from product (may be undefined)
  const firstImage = product.images?.[0];

  // Build a full Sanity image object expected by urlForImage()
  // Ensures asset._type === "reference" (required by Sanity types)
  const sanityImage = firstImage
    ? {
      _type: "image",
      asset: {
        _type: "reference",
        _ref: firstImage.asset._ref,
      },
    }
    : undefined;

  // final image URL (or fallback)
  const imageUrl = sanityImage ? urlForImage(sanityImage).url() : "/placeholder.png";

  return (
    <div className="group relative flex flex-col h-full bg-transparent">
      <Link href={`/product/${product.slug.current}`} className="flex-grow flex flex-col">

        {/* Image Section */}
        <div className="relative w-full aspect-square bg-[#F4F4F4] overflow-hidden">
          {/* Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
              {product.badge || "SALE"}
            </span>
          </div>

          {/* Product Image */}
          <div className="w-full h-full flex items-center justify-center p-8">
            <Image
              src={imageUrl}
              alt={product.name || "Product"}
              width={400}
              height={400}
              className="object-contain w-full h-full mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
              priority={false}
            />
          </div>

          {/* Bottom Black Bar */}
          <div className="absolute bottom-0 left-0 w-full bg-black text-white py-2 px-3 flex items-center justify-center gap-2">
            <FaHourglassHalf className="text-white text-xs animate-pulse" />
            <div className="flex flex-col items-center leading-none">
              <span className="text-[10px] font-bold uppercase tracking-wide">DON'T SLEEP!</span>
              <span className="text-[9px] text-gray-300">10 sold in the last few days</span>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="pt-4 pb-2 flex flex-col relative">
          {/* Brand Name */}
          <p className="font-serif text-sm text-gray-600 uppercase tracking-wide mb-1">
            KICK GAME
          </p>

          {/* Product Name */}
          <h3 className="text-base font-bold text-gray-900 leading-tight mb-1 min-h-[2.5em] line-clamp-2">
            {t(`products.names.${product.name}`, product.name)}
          </h3>

          {/* Availability */}
          <p className="text-sm text-gray-500 mb-2">
            Available in 4 sizes
          </p>

          {/* Price & Add Button Container */}
          <div className="flex items-end justify-between mt-auto">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">From</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold text-[#106EBE]">
                  ${product.price}
                </span>
                <span className="text-xs text-gray-400 line-through decoration-gray-400">
                  ${Math.round(product.price * 1.2)}
                </span>
              </div>
            </div>

            {/* Floating Add Button (Visible on Hover) */}
            <button
              className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center 
                         opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 
                         transition-all duration-300 hover:bg-[#0FFCBE] hover:text-black shadow-lg mb-1"
              aria-label="Add to cart"
              onClick={(e) => {
                e.preventDefault();
                addProduct(product, 1);
                toast.success(`${product.name} added to cart`);
              }}
            >
              <FaPlus size={14} />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Card;

