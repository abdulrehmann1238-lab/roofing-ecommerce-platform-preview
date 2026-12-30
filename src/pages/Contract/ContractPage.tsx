import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileCheck, Eraser, ArrowRight, ShieldAlert } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';
import {
  MATERIAL_OPTIONS,
  COLOR_SWATCHES,
  UNDERLAYMENT_OPTIONS,
  ACCESSORY_OPTIONS,
  WARRANTY_OPTIONS,
} from '../../data/catalog';
import { calculateProjectPricing, formatCurrency } from '../../services/pricingEngine';

export function ContractPage() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    property,
    customer,
    configuration,
    products,
    pricingConfig,
    markets,
    setContractSignature,
    submitDemoOrder,
  } = useAppStore();

  const [typedName, setTypedName] = useState(`${customer.firstName} ${customer.lastName}`);
  const [agreed, setAgreed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  const activeMarket = markets.find((m) => m.stateCode === property.state && m.active);
  const breakdown = calculateProjectPricing({
    roofAreaSqFt: property.roofAreaSqFt,
    config: configuration,
    pricingConfig,
    materials: MATERIAL_OPTIONS,
    products,
    underlayments: UNDERLAYMENT_OPTIONS,
    accessories: ACCESSORY_OPTIONS,
    warranties: WARRANTY_OPTIONS,
    market: activeMarket,
  });

  const material = MATERIAL_OPTIONS.find((m) => m.id === configuration.materialId);
  const product = products.find((p) => p.id === configuration.productId);
  const color = COLOR_SWATCHES.find((c) => c.id === configuration.colorId);
  const warranty = WARRANTY_OPTIONS.find((w) => w.id === configuration.warrantyId);

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#26352F';
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDraw = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleSign = () => {
    if (!agreed || !typedName.trim()) return;
    const dataUrl = canvasRef.current?.toDataURL() || '';
    setContractSignature(typedName, dataUrl);
    submitDemoOrder(
      breakdown.total,
      breakdown.depositAmount,
      material?.name || 'Architectural Shingles',
      product?.name || 'GAF Timberline HDZ',
      color?.name || 'Charcoal'
    );
    navigate('/confirmation');
  };

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={6} />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Digital Contract Preview
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29]">
              Residential Roofing Agreement
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#B58A53]/40 bg-[#B58A53]/10 px-3 py-1.5 text-xs font-semibold text-[#282B29]">
            <ShieldAlert className="h-4 w-4 text-[#B58A53]" />
            Non-Binding Demonstration Document
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Document Viewer */}
          <div className="space-y-6 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-start justify-between border-b border-[#E6E3DC] pb-4">
              <div>
                <p className="font-heading text-lg font-bold tracking-[0.15em] text-[#26352F]">
                  ROOFING
                </p>
                <p className="text-xs text-[#777A74]">Austin Residential Operations · Demo License #TX-90421</p>
              </div>
              <span className="text-xs font-medium text-[#777A74]">
                Date: {new Date().toISOString().split('T')[0]}
              </span>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-[#777A74] uppercase">Homeowner</p>
                <p className="mt-1 font-medium text-[#282B29]">
                  {customer.firstName} {customer.lastName}
                </p>
                <p className="text-xs text-[#777A74]">{customer.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#777A74] uppercase">Project Property</p>
                <p className="mt-1 font-medium text-[#282B29]">{property.address}</p>
                <p className="text-xs text-[#777A74]">
                  Est. Area: {property.roofAreaSqFt.toLocaleString()} sq. ft.
                </p>
              </div>
            </div>

            <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-4 text-sm">
              <p className="font-semibold text-[#282B29]">Scope of Work &amp; Materials</p>
              <ul className="mt-2 space-y-1 text-xs text-[#777A74]">
                <li>• Complete tear-off and disposal of existing {property.existingMaterial}</li>
                <li>• Installation of {product?.name} ({color?.name})</li>
                <li>• Warranty: {warranty?.name} ({warranty?.duration})</li>
                <li>• Estimated Installation: {customer.preferredMonth}</li>
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-4 text-sm">
              <div>
                <p className="text-[#777A74]">Total Contract Price</p>
                <p className="tabular-nums text-xl font-bold text-[#26352F]">
                  {formatCurrency(breakdown.total)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#777A74]">Deposit Due ({pricingConfig.depositPct}%)</p>
                <p className="tabular-nums text-xl font-bold text-[#A77C55]">
                  {formatCurrency(breakdown.depositAmount)}
                </p>
              </div>
            </div>

            {/* Notice of Commencement */}
            <div className="rounded-md border border-[#E6E3DC] bg-[#F0EFE9] p-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#282B29]">Notice of Commencement</span>
                <span className="rounded bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-semibold text-[#777A74]">
                  Notarization: Simulated Future Integration
                </span>
              </div>
              <p className="mt-1 text-[#777A74]">
                Auto-generated for {property.address}. In production, remote online notarization
                (RON) is triggered upon contract execution.
              </p>
            </div>
          </div>

          {/* Signature Panel */}
          <div className="space-y-5 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 lg:col-span-5">
            <h2 className="font-heading text-base font-bold text-[#282B29]">
              Electronic Signature (Demo)
            </h2>
            <div>
              <label className="block text-xs font-medium text-[#777A74]">
                Type Full Legal Name
              </label>
              <input
                type="text"
                value={typedName}
                onChange={(e) => setTypedName(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-[#777A74]">
                  Draw Signature Below
                </label>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="inline-flex items-center gap-1 text-xs text-[#777A74] hover:text-[#282B29]"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Clear
                </button>
              </div>
              <canvas
                ref={canvasRef}
                width={340}
                height={120}
                onPointerDown={startDraw}
                onPointerMove={draw}
                onPointerUp={stopDraw}
                onPointerLeave={stopDraw}
                className="mt-1.5 w-full cursor-crosshair touch-none rounded-md border border-[#E6E3DC] bg-[#F7F6F2]"
              />
              {!hasDrawn && (
                <p className="mt-1 text-[11px] text-[#777A74]">
                  Optional: sign with mouse or touch above.
                </p>
              )}
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#777A74]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#26352F]"
              />
              <span>
                I understand this is a non-binding demonstration contract and no real payment or
                legal obligation is created.
              </span>
            </label>

            <button
              type="button"
              disabled={!agreed || !typedName.trim()}
              onClick={handleSign}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-5 py-3.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#1d2924] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FileCheck className="h-4 w-4" />
              Sign Demo Contract
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
