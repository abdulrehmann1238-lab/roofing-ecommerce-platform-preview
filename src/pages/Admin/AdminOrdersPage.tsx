import { useState } from 'react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';
import { formatCurrency } from '../../services/pricingEngine';
import type { DemoOrder } from '../../types';

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAppStore();
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  return (
    <AdminLayout>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-bold text-[#282B29]">Order Management</h1>
          <p className="text-sm text-[#777A74]">
            Review signed demo contracts, deposits, and installation status.
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-md border border-[#E6E3DC] bg-[#FFFFFF] px-3 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          <option value="Pending Review">Pending Review</option>
          <option value="Scheduled">Scheduled</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E6E3DC] bg-[#F7F6F2] text-xs text-[#777A74]">
              <th className="px-4 py-3 font-medium">Reference</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">System</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E3DC]">
            {filtered.map((o) => (
              <tr key={o.id}>
                <td className="tabular-nums px-4 py-3 font-semibold">{o.reference}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-[#282B29]">{o.customerName}</p>
                  <p className="text-xs text-[#777A74]">{o.propertyAddress}</p>
                </td>
                <td className="px-4 py-3">
                  <p>{o.productName}</p>
                  <p className="text-xs text-[#777A74]">{o.colorName}</p>
                </td>
                <td className="tabular-nums px-4 py-3 font-semibold">
                  {formatCurrency(o.totalAmount)}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.id, e.target.value as DemoOrder['status'])
                    }
                    className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium"
                  >
                    <option value="Pending Review">Pending Review</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
