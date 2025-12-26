import React from 'react';

interface MyOrdersProps {
  filter?: string;
}

const MyOrders: React.FC<MyOrdersProps> = ({ filter = 'all' }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">My Orders</h2>
      <div className="mb-4">
        <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-600 capitalize">
          Filter: {filter}
        </span>
      </div>
      <p className="text-gray-600">You haven't placed any orders yet.</p>
      {/* Future: Order list implementation with filter logic */}
    </div>
  );
};

export default MyOrders;
