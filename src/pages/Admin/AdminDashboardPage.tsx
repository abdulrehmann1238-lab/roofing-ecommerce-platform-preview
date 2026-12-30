import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';
import { REVENUE_CHART_DATA, MATERIAL_DISTRIBUTION_DATA } from '../../data/adminData';
import { formatCurrency } from '../../services/pricingEngine';

export function AdminDashboardPage() {
  const { orders, leads } = useAppStore();

  const pipelineValue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const avgValue = orders.length ? Math.round(pipelineValue / orders.length) : 0;

  const stats = [
    { label: 'Total Leads', value: leads.length.toString(), sub: '+12% vs last month' },
    { label: 'Active Orders', value: orders.length.toString(), sub: 'Austin & Regional' },
    { label: 'Revenue Pipeline', value: formatCurrency(pipelineValue), sub: 'Illustrative demo' },
    { label: 'Avg. Project Value', value: formatCurrency(avgValue), sub: '2,450 sq ft avg' },
  ];

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">Operations Overview</h1>
        <p className="text-sm text-[#777A74]">
          Real-time demonstration of homeowner pipeline, orders, and material mix.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-5">
            <p className="text-xs font-medium text-[#777A74]">{s.label}</p>
            <p className="tabular-nums mt-2 text-2xl font-bold text-[#26352F]">{s.value}</p>
            <p className="mt-1 text-xs text-[#718476]">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 lg:col-span-8">
          <h2 className="font-heading text-base font-bold text-[#282B29]">
            Revenue Over Time (Illustrative)
          </h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA}>
                <XAxis dataKey="month" stroke="#777A74" fontSize={12} />
                <YAxis stroke="#777A74" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#26352F"
                  fill="#718476"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 lg:col-span-4">
          <h2 className="font-heading text-base font-bold text-[#282B29]">
            Material Selection Mix
          </h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MATERIAL_DISTRIBUTION_DATA} layout="vertical">
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" width={110} fontSize={12} stroke="#282B29" />
                <Tooltip />
                <Bar dataKey="value" fill="#26352F" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-6 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
        <h2 className="font-heading text-base font-bold text-[#282B29]">Recent Orders</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6E3DC] text-xs text-[#777A74]">
                <th className="pb-3 font-medium">Reference</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Property</th>
                <th className="pb-3 font-medium">Material</th>
                <th className="pb-3 font-medium">Value</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E3DC]">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="tabular-nums py-3 font-medium">{o.reference}</td>
                  <td className="py-3">{o.customerName}</td>
                  <td className="py-3 text-[#777A74]">{o.propertyAddress}</td>
                  <td className="py-3">{o.materialName}</td>
                  <td className="tabular-nums py-3 font-semibold">
                    {formatCurrency(o.totalAmount)}
                  </td>
                  <td className="py-3">
                    <span className="rounded-full bg-[#F0EFE9] px-2.5 py-1 text-xs font-medium text-[#26352F]">
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
