import { useState } from 'react';
import { RefreshCw, CheckCircle2, Plug } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';

export function AdminIntegrationsPage() {
  const { integrations, updateIntegration } = useAppStore();
  const [testingId, setTestingId] = useState<string | null>(null);

  const handleTest = (id: string) => {
    setTestingId(id);
    setTimeout(() => {
      updateIntegration(id, {
        status: 'Simulated',
        lastSync: new Date().toLocaleString(),
      });
      setTestingId(null);
    }, 600);
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">
          Third-Party Integrations
        </h1>
        <p className="text-sm text-[#777A74]">
          Simulated API connections demonstrating future production integrations.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-5"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F0EFE9] text-[#26352F]">
                    <Plug className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="font-heading text-base font-bold text-[#282B29]">{item.name}</h2>
                    <p className="text-[11px] text-[#777A74]">{item.category}</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    item.status === 'Disconnected'
                      ? 'bg-[#F0EFE9] text-[#777A74]'
                      : 'bg-[#637D69]/15 text-[#637D69]'
                  }`}
                >
                  <CheckCircle2 className="h-3 w-3" />
                  {item.status}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#777A74]">{item.description}</p>
            </div>

            <div className="mt-5 border-t border-[#E6E3DC] pt-4">
              <p className="text-[11px] text-[#777A74]">Last sync: {item.lastSync}</p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleTest(item.id)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#E6E3DC] px-3 py-1.5 text-xs font-semibold text-[#282B29] hover:bg-[#F0EFE9]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${testingId === item.id ? 'animate-spin' : ''}`} />
                  {testingId === item.id ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
