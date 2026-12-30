import { RotateCcw } from 'lucide-react';
import { AdminLayout } from '../../layouts/AdminLayout';
import { useAppStore } from '../../store/useAppStore';

export function AdminSettingsPage() {
  const resetDemoData = useAppStore((s) => s.resetDemoData);

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-[#282B29]">Platform Settings</h1>
        <p className="text-sm text-[#777A74]">
          Manage demonstration environment configuration and local state.
        </p>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
          <h2 className="font-heading text-base font-bold text-[#282B29]">Brand &amp; Market</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <span className="text-xs text-[#777A74]">Demo Brand</span>
              <p className="font-semibold">ROOFING</p>
            </div>
            <div>
              <span className="text-xs text-[#777A74]">Primary Market</span>
              <p className="font-semibold">Austin, Texas</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
          <h2 className="font-heading text-base font-bold text-[#282B29]">Reset Demo Data</h2>
          <p className="mt-1 text-xs text-[#777A74]">
            Restore all products, pricing, orders, leads, and homeowner configurations to their
            original demonstration defaults.
          </p>
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              window.location.reload();
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#B65D54] px-4 py-2 text-xs font-semibold text-[#B65D54] hover:bg-[#B65D54]/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All Demo Data
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
