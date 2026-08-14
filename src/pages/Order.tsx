import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { menuItems, categories } from '../data/menu';
import type { MenuItem, OrderItem } from '../types';
import { useOrders } from '../store/orderStore';
import { Search, ShoppingBag, Plus, Minus, X, CheckCircle } from 'lucide-react';

export default function Order() {
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get('table');

  const { addOrder, orders } = useOrders();
  
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);

  const currentOrder = useMemo(() => {
    if (!currentOrderId) return null;
    return orders.find(o => o.id === currentOrderId);
  }, [orders, currentOrderId]);

  const filteredMenu = useMemo(() => {
    return menuItems.filter(item => {
      const matchesCategory = item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (searchQuery) return matchesSearch;
      return matchesCategory;
    });
  }, [activeCategory, searchQuery]);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (menuItem: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(item => item.menuItemId === menuItem.id && !item.specialInstructions);
      if (existing) {
        return prev.map(item => item.id === existing.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, {
        id: Math.random().toString(36).substr(2, 9),
        menuItemId: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: 1,
      }];
    });
  };

  const updateCartItem = (id: string, updates: Partial<OrderItem>) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const placeOrder = () => {
    if (!tableNumber || cart.length === 0) return;
    
    const newOrderId = Math.random().toString(36).substr(2, 9);
    
    addOrder({
      id: newOrderId,
      tableNumber,
      items: cart,
      totalAmount: cartTotal,
      status: 'Received',
      timestamp: Date.now()
    });
    
    setCart([]);
    setIsCartOpen(false);
    setCurrentOrderId(newOrderId);
  };

  if (!tableNumber) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 max-w-md w-full">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Welcome!</h2>
          <p className="text-slate-500 mb-6">Please select or enter your Table Number to start ordering.</p>
          <p className="text-sm text-slate-400">Scan the QR code on your table to continue.</p>
        </div>
      </div>
    );
  }

  if (currentOrder) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center justify-center">
        <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-sm border border-slate-200 text-center">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Order Received!</h2>
          <p className="text-slate-500 mb-8">The kitchen is working its magic.</p>
          
          <div className="relative">
            <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200"></div>
            
            <div className="space-y-6 relative">
              {[
                { status: 'Received', label: 'Order Received' },
                { status: 'Preparing', label: 'Preparing Food' },
                { status: 'Served', label: 'Served to Table' }
              ].map((step, idx) => {
                const statuses = ['Received', 'Preparing', 'Served'];
                const currentIdx = statuses.indexOf(currentOrder.status);
                const isCompleted = idx <= currentIdx;
                const isCurrent = idx === currentIdx;
                
                return (
                  <div key={step.status} className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 ${
                      isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'
                    } ${isCurrent ? 'ring-4 ring-emerald-100' : ''}`}>
                      {idx + 1}
                    </div>
                    <div className="text-left">
                      <p className={`font-bold ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {currentOrder.status === 'Served' && (
            <button 
              onClick={() => setCurrentOrderId(null)}
              className="mt-10 w-full bg-slate-900 text-white py-3 rounded-xl font-bold"
            >
              Order More Items
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-32">
      {/* Header */}
      <div className="bg-white px-4 py-3 sticky top-0 z-20 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-xl font-bold text-slate-900">Menu</h1>
          <div className="bg-slate-100 px-3 py-1 rounded-full text-sm font-medium text-slate-700">
            Table {tableNumber}
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border-none rounded-xl py-2 pl-10 pr-4 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-slate-900 outline-none"
          />
        </div>
      </div>

      {/* Categories */}
      {!searchQuery && (
        <div className="overflow-x-auto px-4 py-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="flex gap-2 w-max">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-medium transition-colors ${
                  activeCategory === cat 
                  ? 'bg-slate-900 text-white' 
                  : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className="px-4 py-2 space-y-4">
        {filteredMenu.map(item => (
          <div key={item.id} className="bg-white rounded-2xl p-3 flex gap-4 shadow-sm border border-slate-100">
            <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-grow flex flex-col justify-between py-1">
              <div>
                <h3 className="font-bold text-slate-900 leading-tight">{item.name}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {item.tags.map(tag => (
                    <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-sm font-semibold ${
                      tag === 'Veg' ? 'bg-green-100 text-green-700' :
                      tag === 'Spicy' ? 'bg-red-100 text-red-700' :
                      tag === "Chef's Pick" ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="font-bold text-slate-900">${item.price.toFixed(2)}</span>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-800 transition"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {filteredMenu.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No items found.
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && !isCartOpen && (
        <div className="fixed bottom-6 left-4 right-4 z-30">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-emerald-600 text-white rounded-2xl p-4 flex items-center justify-between shadow-lg shadow-emerald-600/30 font-bold"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center">
                {cartItemCount}
              </div>
              <span>View Order</span>
            </div>
            <span>${cartTotal.toFixed(2)}</span>
          </button>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-50">
          <div className="bg-white px-4 py-4 flex items-center justify-between border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900">Your Order</h2>
            <button onClick={() => setIsCartOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-600">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="text-slate-500 font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-100 rounded-full px-2 py-1">
                    <button 
                      onClick={() => item.quantity > 1 ? updateCartItem(item.id, { quantity: item.quantity - 1 }) : removeFromCart(item.id)}
                      className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-slate-700 shadow-sm"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-bold w-4 text-center text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartItem(item.id, { quantity: item.quantity + 1 })}
                      className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-slate-700 shadow-sm"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <input 
                  type="text" 
                  placeholder="Special instructions (e.g., No onions)"
                  value={item.specialInstructions || ''}
                  onChange={(e) => updateCartItem(item.id, { specialInstructions: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-slate-400"
                />
              </div>
            ))}
          </div>

          <div className="bg-white p-4 border-t border-slate-200 pb-8">
            <div className="flex justify-between mb-4 text-lg font-bold text-slate-900">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button 
              onClick={placeOrder}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
            >
              <ShoppingBag size={20} />
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
