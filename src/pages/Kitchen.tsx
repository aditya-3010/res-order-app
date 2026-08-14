import { useOrders } from '../store/orderStore';
import { CheckCircle2, ChefHat } from 'lucide-react';

export default function Kitchen() {
  const { orders, updateOrderStatus } = useOrders();

  const sortedOrders = [...orders].sort((a, b) => b.timestamp - a.timestamp);

  const activeOrders = sortedOrders.filter(o => o.status !== 'Served');
  const servedOrders = sortedOrders.filter(o => o.status === 'Served');

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <header className="mb-8 flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
            <ChefHat size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Kitchen Display System</h1>
            <p className="text-slate-500">{activeOrders.length} Active Orders</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-slate-800 px-2">Active Queue</h2>
          {activeOrders.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
              <p className="text-slate-500 text-lg">No active orders right now.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-sm">
                        Table {order.tableNumber}
                      </span>
                      <p className="text-slate-400 text-xs mt-2">
                        {new Date(order.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === 'Received' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex-grow">
                    <ul className="space-y-3 mb-6 divide-y divide-slate-100">
                      {order.items.map(item => (
                        <li key={item.id} className="pt-3 first:pt-0">
                          <div className="flex justify-between font-medium text-slate-900">
                            <span><span className="text-slate-400 mr-2">{item.quantity}x</span>{item.name}</span>
                          </div>
                          {item.specialInstructions && (
                            <p className="text-red-500 text-sm mt-1 flex items-start gap-1">
                              <span className="font-bold shrink-0">Note:</span> {item.specialInstructions}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-4 border-t border-slate-100 flex gap-3">
                    {order.status === 'Received' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'Preparing')}
                        className="flex-1 bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
                      >
                        <ChefHat size={18} />
                        Start Preparing
                      </button>
                    )}
                    {order.status === 'Preparing' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'Served')}
                        className="flex-1 bg-emerald-600 text-white py-2 rounded-xl font-medium hover:bg-emerald-700 transition flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 size={18} />
                        Mark as Served
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-800 px-2 mb-6">Recently Served</h2>
          <div className="space-y-4">
            {servedOrders.slice(0, 5).map(order => (
              <div key={order.id} className="bg-slate-50 rounded-2xl p-4 border border-slate-200 opacity-75">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-slate-700">Table {order.tableNumber}</span>
                  <span className="text-xs text-slate-500">{new Date(order.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-sm text-slate-600 truncate">
                  {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
