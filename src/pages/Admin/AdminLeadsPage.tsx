import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';
import { formatCurrency } from '../../services/pricingEngine';
import type { DemoLead } from '../../types';

export function AdminLeadsPage() {
  const { leads, updateLeadStatus } = useAppStore();

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">Lead Management</h1>
        <p className="text-sm text-[#777A74]">Track homeowner inquiries and property estimates.</p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E6E3DC] bg-[#F7F6F2] text-xs text-[#777A74]">
              <th className="px-4 py-3 font-medium">Homeowner</th>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Interest</th>
              <th className="px-4 py-3 font-medium">Est. Value</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E3DC]">
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold text-[#282B29]">{lead.name}</p>
                  <p className="text-xs text-[#777A74]">{lead.email}</p>
                </td>
                <td className="px-4 py-3 text-[#777A74]">{lead.address}</td>
                <td className="px-4 py-3">{lead.materialInterest}</td>
                <td className="tabular-nums px-4 py-3 font-semibold">
                  {formatCurrency(lead.estimatedValue)}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      updateLeadStatus(lead.id, e.target.value as DemoLead['status'])
                    }
                    className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-1 text-xs font-medium"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Proposal Sent">Proposal Sent</option>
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
