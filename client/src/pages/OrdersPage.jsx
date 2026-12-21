import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Package, CheckCircle2, ArrowRight } from 'lucide-react';
import api from '../api/axios';
import Spinner from '../components/Spinner';

const ORDER_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Processing: 'bg-blue-50 text-blue-700 border-blue-200',
  Shipped: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function OrdersPage() {
  const location = useLocation();
  const justPlacedOrderId = location.state?.justPlacedOrderId;
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders/my');
        setOrders(data.orders || []);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load your order history.'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          My Orders
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track the status of your recent purchases
        </p>
      </div>

      {justPlacedOrderId && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold">Order placed successfully!</p>
            <p className="text-xs opacity-90">Order ID: {justPlacedOrderId}</p>
          </div>
        </div>
      )}

      {loading ? (
        <Spinner label="Loading your orders..." />
      ) : error ? (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      ) : orders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Package className="mx-auto h-10 w-10 text-slate-400" />
          <h3 className="mt-3 text-lg font-semibold text-slate-900">
            No orders yet
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Once you complete checkout, your orders will appear here.
          </p>
          <Link
            to="/products"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Start Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {orders.map((order) => {
            const currentStepIdx = Math.max(0, ORDER_STEPS.indexOf(order.status));
            return (
              <div
                key={order._id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Order #{order._id.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-xs text-slate-400">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                        STATUS_STYLES[order.status] || STATUS_STYLES.Pending
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="text-base font-bold text-slate-900">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* 4-Step Order Status Tracker */}
                <div className="my-5 grid grid-cols-4 gap-2">
                  {ORDER_STEPS.map((step, idx) => {
                    const reached = idx <= currentStepIdx;
                    return (
                      <div key={step} className="flex flex-col items-center">
                        <div
                          className={`h-1.5 w-full rounded-full transition-colors ${
                            reached ? 'bg-brand-600' : 'bg-slate-200'
                          }`}
                        />
                        <span
                          className={`mt-1.5 text-[11px] font-medium ${
                            reached ? 'text-brand-700' : 'text-slate-400'
                          }`}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2.5 border-t border-slate-100 pt-4">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${order._id}-${idx}`}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-10 w-10 rounded-lg object-cover bg-slate-100"
                        />
                        <span className="font-medium text-slate-800">
                          {item.name}
                        </span>
                        <span className="text-slate-400">
                          &times; {item.quantity}
                        </span>
                      </div>
                      <span className="font-medium text-slate-700">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
