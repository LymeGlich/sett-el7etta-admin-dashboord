import { useEffect, useState } from 'react';
import { supabase, Order } from '../../../lib/supabase';
import AdminLayout from '../components/AdminLayout';

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<any[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadOrderItems = async (orderId: string) => {
    try {
      const { data, error } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', orderId);

      if (error) throw error;
      setOrderItems(data || []);
    } catch (error) {
      console.error('Error loading order items:', error);
    }
  };

  const handleViewOrder = async (order: Order) => {
    setSelectedOrder(order);
    await loadOrderItems(order.id);
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', orderId);

      if (error) throw error;
      loadOrders();
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error: any) {
      alert('Error updating order status: ' + error.message);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <i className="ri-loader-4-line text-4xl text-indigo-600 animate-spin"></i>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1 lg:mb-2">Orders</h1>
        <p className="text-sm lg:text-base text-gray-600">Manage and track customer orders</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                  Customer
                </th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                  Date
                </th>
                <th className="px-3 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-3 lg:px-6 py-8 lg:py-12 text-center text-gray-500">
                    <i className="ri-inbox-line text-3xl lg:text-4xl mb-2"></i>
                    <p className="text-sm lg:text-base">No orders yet</p>
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-3 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-medium text-gray-900">
                      #{order.id.slice(0, 8)}
                    </td>
                    <td className="px-3 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-gray-900 hidden sm:table-cell">
                      <div>
                        <p className="font-medium">{order.customer_name}</p>
                        <p className="text-gray-500 truncate max-w-[200px]">{order.customer_email}</p>
                      </div>
                    </td>
                    <td className="px-3 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm font-medium text-gray-900">
                      ${order.total_amount.toFixed(2)}
                    </td>
                    <td className="px-3 lg:px-6 py-3 lg:py-4">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className={`px-2 lg:px-3 py-1 pr-6 lg:pr-8 rounded-full text-xs font-medium border-0 cursor-pointer ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-3 lg:px-6 py-3 lg:py-4 text-xs lg:text-sm text-gray-500 hidden md:table-cell">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-3 lg:px-6 py-3 lg:py-4">
                      <button
                        onClick={() => handleViewOrder(order)}
                        className="w-8 h-8 flex items-center justify-center text-indigo-600 hover:bg-indigo-50 rounded-lg cursor-pointer"
                      >
                        <i className="ri-eye-line text-sm lg:text-base"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 lg:px-6 py-3 lg:py-4 flex items-center justify-between">
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900">Order Details</h2>
              <button
                onClick={() => {
                  setSelectedOrder(null);
                  setOrderItems([]);
                }}
                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>

            <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs lg:text-sm text-gray-600 mb-1">Order ID</p>
                  <p className="text-sm lg:text-base font-medium text-gray-900">#{selectedOrder.id.slice(0, 8)}</p>
                </div>
                <div>
                  <p className="text-xs lg:text-sm text-gray-600 mb-1">Date</p>
                  <p className="text-sm lg:text-base font-medium text-gray-900">
                    {new Date(selectedOrder.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs lg:text-sm text-gray-600 mb-1">Customer Name</p>
                  <p className="text-sm lg:text-base font-medium text-gray-900">{selectedOrder.customer_name}</p>
                </div>
                <div>
                  <p className="text-xs lg:text-sm text-gray-600 mb-1">Email</p>
                  <p className="text-sm lg:text-base font-medium text-gray-900 break-all">{selectedOrder.customer_email}</p>
                </div>
              </div>

              <div>
                <p className="text-xs lg:text-sm text-gray-600 mb-1">Shipping Address</p>
                <p className="text-sm lg:text-base font-medium text-gray-900">{selectedOrder.shipping_address}</p>
              </div>

              <div>
                <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-3 lg:mb-4">Order Items</h3>
                <div className="space-y-3 lg:space-y-4">
                  {orderItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 lg:gap-4 p-3 lg:p-4 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 lg:w-16 lg:h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <i className="ri-shopping-bag-line text-gray-400 text-lg lg:text-xl"></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm lg:text-base font-medium text-gray-900 truncate">Product #{item.product_id.slice(0, 8)}</p>
                        <p className="text-xs lg:text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                      <p className="text-sm lg:text-base font-bold text-gray-900 whitespace-nowrap">${item.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-base lg:text-lg font-bold text-gray-900">Total Amount</p>
                  <p className="text-xl lg:text-2xl font-bold text-indigo-600">${selectedOrder.total_amount.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
