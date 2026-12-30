import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Info, Layers, Ruler } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';

export function AssessmentPage() {
  const navigate = useNavigate();
  const { property, assessment } = useAppStore();

  const metrics = [
    { label: 'Total Roof Area', value: `${assessment.totalAreaSqFt.toLocaleString()} sq. ft.` },
    { label: 'Roof Facets', value: `${assessment.facets}` },
    { label: 'Primary Pitch', value: assessment.pitch },
    { label: 'Ridge Length', value: `${assessment.ridgeLengthFt} ft` },
    { label: 'Valley Length', value: `${assessment.valleyLengthFt} ft` },
    { label: 'Eave Length', value: `${assessment.eaveLengthFt} ft` },
    { label: 'Waste Allowance', value: `${assessment.wasteAllowancePct}%` },
  ];

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={2} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Step 2 · Automated Roof Assessment
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
              Aerial roof geometry &amp; measurements
            </h1>
            <p className="mt-1 text-sm text-[#777A74]">{property.address}</p>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#A77C55]/40 bg-[#A77C55]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#26352F] uppercase">
            Simulated Property Assessment
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Aerial SVG Overlay */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#26352F]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
                alt="Aerial roof view"
                className="h-full w-full object-cover opacity-75"
              />
              <svg
                viewBox="0 0 800 550"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                {/* Roof Perimeter */}
                <motion.polygon
                  points="140,180 400,90 660,180 660,410 140,410"
                  stroke="#A77C55"
                  strokeWidth="3"
                  fill="#26352F"
                  fillOpacity="0.22"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                />
                {/* Ridge Line */}
                <motion.line
                  x1="240"
                  y1="210"
                  x2="560"
                  y2="210"
                  stroke="#F7F6F2"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.3 }}
                />
                {/* Valleys */}
                <motion.line
                  x1="140"
                  y1="180"
                  x2="240"
                  y2="210"
                  stroke="#718476"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                />
                <motion.line
                  x1="660"
                  y1="180"
                  x2="560"
                  y2="210"
                  stroke="#718476"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                />
                {/* Dimension Badges */}
                <g>
                  <rect x="345" y="182" width="110" height="24" rx="4" fill="#26352F" />
                  <text x="400" y="198" textAnchor="middle" fill="#F7F6F2" fontSize="12" fontWeight="600">
                    Ridge: {assessment.ridgeLengthFt} ft
                  </text>
                </g>
                <g>
                  <rect x="345" y="420" width="110" height="24" rx="4" fill="#26352F" />
                  <text x="400" y="436" textAnchor="middle" fill="#F7F6F2" fontSize="12" fontWeight="600">
                    Eave: {assessment.eaveLengthFt} ft
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-4 text-xs text-[#777A74]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A77C55]" />
              <p>{assessment.providerNote}</p>
            </div>
          </div>

          {/* Measurement Metrics */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <div className="flex items-center gap-2 border-b border-[#E6E3DC] pb-4">
                <Ruler className="h-4 w-4 text-[#A77C55]" />
                <h2 className="font-heading text-base font-bold text-[#282B29]">
                  Measured Roof Specifications
                </h2>
              </div>

              <div className="mt-4 divide-y divide-[#E6E3DC]">
                {metrics.map((m) => (
                  <div key={m.label} className="flex items-center justify-between py-3 text-sm">
                    <span className="text-[#777A74]">{m.label}</span>
                    <span className="tabular-nums font-semibold text-[#282B29]">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/configure')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-6 py-4 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#1d2924]"
            >
              <Layers className="h-4 w-4" />
              Configure My Roof
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
