import React, { useContext, useRef, useEffect } from 'react';
import { AiOutlineLeft, AiOutlineMinus, AiOutlinePlus, AiOutlineShopping } from 'react-icons/ai';
import { TiDeleteOutline } from 'react-icons/ti';
import { CartContext } from '../context/CartContext';
import Image from 'next/image';
import { urlForImage } from '@/sanity/lib/image';
import Link from 'next/link';
import PayHereCheckout from './PayHereCheckout';

const Cart = () => {
  const cartRef = useRef<HTMLDivElement>(null);
  const { onRemove, toggleCartItemQty, totalPrice, totalQuantity, cartItems, showCart, setShowCart }: any = useContext(CartContext);

  const handleClose = () => {
    setShowCart(false);
  };

  // Close cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setShowCart(false);
      }
    };

    if (showCart) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCart, setShowCart]);

  return (
    <div className={`fixed inset-0 w-full h-screen bg-black/50 backdrop-blur-sm z-[100] transition-opacity duration-300 ${showCart ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
      <div
        ref={cartRef}
        className={`fixed right-0 top-0 h-full w-full sm:w-[450px] bg-white shadow-2xl transform transition-transform duration-500 ease-in-out ${showCart ? 'translate-x-0' : 'translate-x-full'
          } flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <button
            type="button"
            className="flex items-center gap-2 text-lg font-medium hover:text-gray-600 transition-colors"
            onClick={handleClose}
          >
            <AiOutlineLeft />
            <span className="text-sm uppercase tracking-wider">Your Cart</span>
            <span className="text-red-500 text-sm">({totalQuantity} items)</span>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {cartItems.length < 1 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <AiOutlineShopping size={100} className="text-gray-300" />
              <h3 className="text-xl font-semibold text-gray-800">Your shopping bag is empty</h3>
              <Link href="/">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-8 py-3 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
                >
                  Continue Shopping
                </button>
              </Link>
            </div>
          )}

          {cartItems.length >= 1 &&
            cartItems.map((product: any) => (
              <div className="flex gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors" key={product._id}>
                <div className="relative w-24 h-24 flex-shrink-0 bg-white rounded-xl overflow-hidden border border-gray-200">
                  {product.images && product.images[0] ? (
                    <Image
                      loader={() => urlForImage(product.images[0]).url()}
                      src={urlForImage(product.images[0]).url()}
                      alt={product.name}
                      fill
                      className="object-contain p-2"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                      <AiOutlineShopping size={24} />
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-between flex-1">
                  <div className="flex justify-between items-start">
                    <h5 className="text-base font-semibold text-gray-800 line-clamp-2">{product.name}</h5>
                    <h4 className="text-base font-bold text-gray-900">${product.price}</h4>
                  </div>
                  <div className="flex justify-between items-end mt-2">
                    <div className="flex items-center border border-gray-300 rounded-lg bg-white">
                      <span
                        className="p-2 cursor-pointer hover:bg-gray-50 text-red-500 transition-colors rounded-l-lg"
                        onClick={() => toggleCartItemQty(product._id, 'minus')}
                      >
                        <AiOutlineMinus size={14} />
                      </span>
                      <span className="px-3 py-1 text-sm font-medium border-x border-gray-300 min-w-[30px] text-center">
                        {product.quantity}
                      </span>
                      <span
                        className="p-2 cursor-pointer hover:bg-gray-50 text-green-600 transition-colors rounded-r-lg"
                        onClick={() => toggleCartItemQty(product._id, 'plus')}
                      >
                        <AiOutlinePlus size={14} />
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(product)}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <TiDeleteOutline size={24} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Footer */}
        {cartItems.length >= 1 && (
          <div className="border-t border-gray-100 px-6 py-6 bg-white space-y-4">
            <div className="flex justify-between items-center text-lg font-bold text-gray-900">
              <h3>Subtotal</h3>
              <h3>${totalPrice}</h3>
            </div>
            <div className="space-y-3">
              <PayHereCheckout
                items={cartItems.map((item: any) => ({
                  productId: item._id,
                  quantity: item.quantity,
                }))}
                user={{
                  name: 'Guest User', // TODO: Get from Auth Context
                  email: 'guest@example.com', // TODO: Get from Auth Context
                  address: 'No.1, Galle Road', // TODO: Get from User Profile
                  city: 'Colombo',
                  country: 'Sri Lanka',
                }}
              />
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 bg-transparent text-gray-500 text-sm font-medium hover:text-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;