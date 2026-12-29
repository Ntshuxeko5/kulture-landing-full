"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import StoreNavigation from '../../../components/StoreNavigation';
import { STORE_CONFIG } from '../store-config';

export default function ProductDetailPage({ params }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [addingToCart, setAddingToCart] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const router = useRouter();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await fetch('/api/admin/products');
        if (response.ok) {
          const data = await response.json();
          const foundProduct = data.find(p => String(p.id) === String(params.id));
          if (foundProduct && foundProduct.status === 'published') {
            setProduct(foundProduct);
          } else {
            router.push('/shop');
          }
        }
      } catch (error) {
        console.error('Error loading product:', error);
        router.push('/shop');
      } finally {
        setLoading(false);
      }
    };

    const loadCart = async () => {
      try {
        const response = await fetch('/api/cart');
        if (response.ok) {
          const result = await response.json();
          setCartItems(result.data);
        }
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    };

    loadProduct();
    loadCart();
  }, [params.id, router]);

  const handleAddToCart = async () => {
    if (!product.available && !product.preorder) return;
    
    setAddingToCart(true);
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          productId: product.id, 
          quantity,
          size: selectedSize 
        })
      });

      if (response.ok) {
        const result = await response.json();
        setCartItems(result.data);
        alert('Item added to cart!');
      } else {
        alert('Failed to add item to cart');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding item to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const getCartItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const formatPrice = (price) => {
    return `R${price}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <StoreNavigation 
          categories={STORE_CONFIG.categories}
          activeCategory="All"
          onCategoryChange={() => {}}
          cartItemCount={getCartItemCount()}
        />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white">
        <StoreNavigation 
          categories={STORE_CONFIG.categories}
          activeCategory="All"
          onCategoryChange={() => {}}
          cartItemCount={getCartItemCount()}
        />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <Link href="/shop" className="text-blue-400 hover:text-blue-300">
              ← Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <StoreNavigation 
        categories={STORE_CONFIG.categories}
        activeCategory="All"
        onCategoryChange={() => {}}
        cartItemCount={getCartItemCount()}
      />

      <main className="px-4 sm:px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <Link href="/shop" className="text-gray-400 hover:text-white transition-colors">
              Shop
            </Link>
            <span className="mx-2 text-gray-600">/</span>
            <span className="text-white">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-400 mb-2">{product.category}</p>
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                <p className="text-2xl font-bold text-white mb-6">{formatPrice(product.price)}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Description</h3>
                <p className="text-gray-300 leading-relaxed">{product.description}</p>
              </div>

              {/* Size Selection */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border rounded transition-colors ${
                        selectedSize === size
                          ? 'border-white bg-white text-black'
                          : 'border-gray-600 text-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-gray-600 rounded flex items-center justify-center hover:border-gray-400 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border border-gray-600 rounded flex items-center justify-center hover:border-gray-400 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <div className="space-y-4">
                {product.available ? (
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || !selectedSize}
                    className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                  </button>
                ) : product.preorder ? (
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || !selectedSize}
                    className="w-full py-4 border border-white text-white font-bold rounded-lg hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {addingToCart ? 'Adding to Cart...' : 'Pre-order Now'}
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-4 bg-gray-700 text-gray-400 font-bold rounded-lg cursor-not-allowed"
                  >
                    Coming Soon
                  </button>
                )}
                
                {!selectedSize && (product.available || product.preorder) && (
                  <p className="text-sm text-gray-400">Please select a size</p>
                )}
              </div>

              {/* Product Details */}
              <div className="border-t border-gray-800 pt-6">
                <h3 className="text-lg font-semibold mb-3">Product Details</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>• Premium quality materials</li>
                  <li>• Comfortable fit</li>
                  <li>• Machine washable</li>
                  <li>• Designed for stance culture</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
