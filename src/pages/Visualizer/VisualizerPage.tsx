import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Sparkles, SlidersHorizontal, ArrowRight, Trash2, CheckCircle2 } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';
import { COLOR_SWATCHES } from '../../data/catalog';
import type { MaterialCategory } from '../../types';

const STAGES = [
  'Analyzing property photograph...',
  'Identifying roof surfaces...',
  'Applying selected material...',
  'Rendering preview...',
  'Preview ready',
];

export function VisualizerPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    property,
    configuration,
    selectMaterialCategory,
    setConfiguration,
    visualizerImage,
    setVisualizerImage,
  } = useAppStore();

  const [sliderPos, setSliderPos] = useState(50);
  const [rendering, setRendering] = useState(false);
  const [stageIndex, setStageIndex] = useState(4);

  const selectedColor =
    COLOR_SWATCHES.find((c) => c.id === configuration.colorId) || COLOR_SWATCHES[0];

  const triggerSimulatedRender = () => {
    setRendering(true);
    setStageIndex(0);
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setStageIndex(idx);
      if (idx >= STAGES.length - 1) {
        clearInterval(interval);
        setRendering(false);
      }
    }, 320);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVisualizerImage(url);
    triggerSimulatedRender();
  };

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={4} />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Step 4 · AI Roof Visualizer (Illustrative)
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
              Imagine the possibilities. See them on your home.
            </h1>
            <p className="mt-1 text-sm text-[#777A74]">
              Explore different roofing materials and colors using a visual preview of your
              property.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-md border border-[#E6E3DC] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#282B29] hover:bg-[#F0EFE9]"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Photo
            </button>
            {visualizerImage !== property.image && (
              <button
                type="button"
                onClick={() => setVisualizerImage(property.image)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E3DC] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#B65D54]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Reset Photo
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Before/After Comparison Slider */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#EAE8E1] select-none">
              {/* Proposed */}
              <div className="relative h-full w-full">
                <img
                  src={visualizerImage}
                  alt="Proposed roof"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 mix-blend-multiply opacity-30 transition-colors duration-300"
                  style={{ backgroundColor: selectedColor.hex }}
                />
              </div>

              {/* Current */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src={visualizerImage}
                  alt="Current roof"
                  className="h-full w-full max-w-none object-cover"
                  style={{ width: '100%' }}
                />
              </div>

              {/* Handle */}
              <div
                className="absolute inset-y-0 w-0.5 bg-[#FFFFFF] shadow"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6E3DC] bg-[#FFFFFF] text-[#26352F] shadow-md">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
              </div>
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Comparison slider"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />

              <span className="absolute top-3 left-3 rounded bg-[#282B29]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#F7F6F2] uppercase">
                Current Roof
              </span>
              <span className="absolute top-3 right-3 rounded bg-[#26352F]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#F7F6F2] uppercase">
                Proposed · {selectedColor.name}
              </span>

              {rendering && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#26352F]/75 text-[#F7F6F2] backdrop-blur-xs">
                  <Sparkles className="h-6 w-6 animate-pulse text-[#A77C55]" />
                  <p className="mt-3 text-sm font-semibold">{STAGES[stageIndex]}</p>
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">Material</h2>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {(['asphalt', 'metal', 'tile'] as MaterialCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      selectMaterialCategory(cat);
                      triggerSimulatedRender();
                    }}
                    className={`rounded-md border px-3 py-2 text-xs font-semibold uppercase ${
                      configuration.materialCategory === cat
                        ? 'border-[#26352F] bg-[#26352F] text-[#F7F6F2]'
                        : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#282B29]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <h2 className="mt-6 font-heading text-base font-bold text-[#282B29]">Color</h2>
              <div className="mt-3 grid grid-cols-4 gap-3">
                {COLOR_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => {
                      setConfiguration({ colorId: swatch.id });
                      triggerSimulatedRender();
                    }}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`h-9 w-9 rounded-full border-2 ${
                        configuration.colorId === swatch.id
                          ? 'border-[#A77C55] ring-2 ring-[#A77C55]/30'
                          : 'border-[#E6E3DC]'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <span className="text-[10px] font-medium text-[#282B29]">{swatch.name}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-md bg-[#F0EFE9] p-3 text-xs text-[#777A74]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#637D69]" />
                <span>{STAGES[stageIndex]} (Illustrative preview)</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-6 py-4 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
            >
              Apply This Design &amp; Review Cart
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
