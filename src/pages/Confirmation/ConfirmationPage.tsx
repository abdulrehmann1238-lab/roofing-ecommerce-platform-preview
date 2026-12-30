import { Link } from 'react-router-dom';
import { CheckCircle2, Download, Home, ArrowRight } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { useAppStore } from '../../store/useAppStore';
import { formatCurrency } from '../../services/pricingEngine';

export function ConfirmationPage() {
  const { currentOrder, property } = useAppStore();

  const handleDownloadSummary = () => {
    const text = `ROOFING DEMO PROJECT SUMMARY\nReference: ${
      currentOrder?.reference || 'RF-2026-DEMO'
    }\nProperty: ${currentOrder?.propertyAddress || property.address}\nTotal: ${formatCurrency(
      currentOrder?.totalAmount || 14850
    )}\nStatus: Demo Contract Signed`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentOrder?.reference || 'roofing-summary'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <HomeownerLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-8 text-center sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#637D69]/15 text-[#637D69]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
            Order Confirmation (Demo)
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29]">
            Your roofing project is taking shape.
          </h1>
          <p className="mt-2 text-sm text-[#777A74]">
            Reference:{' '}
            <span className="tabular-nums font-semibold text-[#282B29]">
              {currentOrder?.reference || 'RF-2026-8415'}
            </span>{' '}
            · {currentOrder?.propertyAddress || property.address}
          </p>

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
            {[
              { label: 'Configuration saved', status: 'Complete' },
              { label: 'Contract signed — demo', status: 'Complete' },
              { label: 'Deposit recorded — demo', status: 'Complete' },
              { label: 'Contractor review pending', status: 'Next Step' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-4 py-3 text-xs"
              >
                <span className="font-medium text-[#282B29]">{item.label}</span>
                <span className="font-semibold text-[#637D69]">{item.status}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center gap-2 rounded-md border border-[#E6E3DC] px-5 py-2.5 text-sm font-semibold text-[#282B29] hover:bg-[#F0EFE9]"
            >
              <Download className="h-4 w-4" />
              Download Sample Summary
            </button>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-2 rounded-md bg-[#26352F] px-5 py-2.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
            >
              View in Admin Portal
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#777A74] hover:text-[#282B29]"
            >
              <Home className="h-4 w-4" />
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
