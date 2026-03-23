"use client";
import { useShop } from '@/context/ShopContext';

export default function AdminOrdersPage() {
  const { orders } = useShop();

  return (
    <div className="space-y-10">
      <div className="bg-surface-container-lowest border-2 border-zinc-900 rounded-xl neo-shadow-purple overflow-hidden">
        <div className="px-6 py-4 border-b-2 border-zinc-900 bg-surface-container flex justify-between items-center">
          <h2 className="text-lg font-black tracking-tight text-zinc-900 uppercase">Order Log</h2>
          <span className="text-xs font-bold uppercase tracking-widest text-primary">{orders.length} Transactions</span>
        </div>
        
        {orders.length === 0 ? (
          <div className="p-20 text-center">
            <p className="font-bold text-zinc-400 uppercase tracking-widest">No transactions recorded yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b-2 border-zinc-900">
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Order ID</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Items</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Date</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-zinc-100">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-6 py-4 font-bold text-zinc-900">
                      #GV-{order.id.toString().slice(-4)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        {order.items.map(item => (
                          <span key={item.id} className="text-sm font-medium">
                            {item.quantity}× {item.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold px-2 py-0.5 rounded border border-zinc-900">
                        <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
                        COMPLETED
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-on-surface-variant">
                      {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4 text-right font-black">€{order.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
