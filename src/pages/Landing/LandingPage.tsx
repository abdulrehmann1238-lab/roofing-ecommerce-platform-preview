import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  Search,
  Layers,
  Sparkles,
  Lock,
  ChevronDown,
  CheckCircle2,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { DEMO_ADDRESS_SUGGESTIONS } from '../../data/catalog';
import { useAppStore } from '../../store/useAppStore';

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Enter your property address and explore its automated roof assessment.',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    to: '/start',
  },
  {
    num: '02',
    title: 'Customize',
    desc: 'Choose roofing materials, manufacturers, colors, and architectural upgrades.',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    to: '/configure',
  },
  {
    num: '03',
    title: 'Visualize',
    desc: 'Preview how your home could look with a new roof before committing.',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    to: '/visualizer',
  },
  {
    num: '04',
    title: 'Purchase',
    desc: 'Review transparent pricing, explore financing, and complete your project online.',
    img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
    to: '/checkout',
  },
];

const FAQS = [
  {
    q: 'How are roof measurements calculated?',
    a: 'In a production deployment, aerial measurements are retrieved via commercial property intelligence providers such as EagleView. In this demonstration, measurements are simulated for the sample Austin property.',
  },
  {
    q: 'Can I choose my roofing manufacturer?',
    a: 'Yes. You can compare architectural lines from leading US manufacturers including GAF, CertainTeed, Owens Corning, Atlas, and TAMKO directly inside the configurator.',
  },
  {
    q: 'How accurate is the property estimate?',
    a: 'Our dynamic pricing engine calculates material, underlayment, accessories, warranty, and regional labor rates based on your roof square footage. Final pricing is confirmed after an on-site or aerial verification.',
  },
  {
    q: 'Can I finance my roof replacement?',
    a: 'Yes. We offer illustrative 36-, 60-, and 120-month payment scenarios with an interactive amortization calculator so you can evaluate monthly options.',
  },
  {
    q: 'How does AI roof visualization work?',
    a: 'You can upload a photo of your home or use our preloaded Austin residence to compare roofing materials and colors side-by-side with an interactive before-and-after slider.',
  },
  {
    q: 'Can I complete the process online?',
    a: 'Yes. From property discovery and configuration to financing, digital contract signature, and deposit reservation, the entire workflow is designed to be completed online.',
  },
  {
    q: 'Is my deposit refundable?',
    a: 'In our standard residential agreement, project deposits are 100% refundable prior to material ordering and final pre-installation inspection.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();
  const setProperty = useAppStore((s) => s.setProperty);
  const selectMaterialCategory = useAppStore((s) => s.selectMaterialCategory);

  const [addressInput, setAddressInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredSuggestions = DEMO_ADDRESS_SUGGESTIONS.filter((a) =>
    a.toLowerCase().includes(addressInput.toLowerCase())
  );

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = addressInput.trim() || DEMO_ADDRESS_SUGGESTIONS[0];
    setVerifying(true);
    setShowSuggestions(false);
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
      setProperty({ address: target });
      setTimeout(() => {
        navigate('/property');
      }, 450);
    }, 650);
  };

  return (
    <HomeownerLayout transparentHeader>
      {/* 6.2 Cinematic Hero Section */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#26352F] pt-20 pb-16 text-[#F7F6F2]">
        {/* Architectural Background Image with subtle zoom */}
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#26352F]/75 via-[#26352F]/60 to-[#26352F]/88" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold tracking-[0.22em] text-[#A77C55] uppercase"
            >
              The Future of Roof Replacement
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 font-heading text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Your new roof. Designed around your home.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#F7F6F2]/85 sm:text-lg"
            >
              Explore premium roofing options, visualize your home&apos;s transformation, and get a
              property-specific estimate — all from the comfort of home.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/start"
                className="inline-flex items-center gap-2 rounded-md bg-[#F7F6F2] px-6 py-3.5 text-sm font-semibold text-[#26352F] transition-colors hover:bg-[#EAE8E1]"
              >
                Design Your Roof
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-md border border-[#F7F6F2]/30 px-6 py-3.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#F7F6F2]/10"
              >
                Explore How It Works
              </a>
            </motion.div>

            {/* 6.3 Floating Interactive Address Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative mt-10 max-w-2xl rounded-lg border border-[#E6E3DC]/30 bg-[#FFFFFF] p-2 text-[#282B29] shadow-xl"
            >
              <form onSubmit={handleAddressSubmit} className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <MapPin className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A77C55]" />
                  <input
                    type="text"
                    value={addressInput}
                    onFocus={() => setShowSuggestions(true)}
                    onChange={(e) => {
                      setAddressInput(e.target.value);
                      setShowSuggestions(true);
                    }}
                    placeholder="Enter your home address (e.g. 1258 Oakwood Drive, Austin, TX 78704)"
                    className="w-full rounded-md bg-transparent py-3 pr-3 pl-10 text-sm text-[#282B29] placeholder-[#777A74] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={verifying}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#26352F] px-5 py-3 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#1d2924] disabled:opacity-70"
                >
                  {verifying ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : verified ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[#637D69]" />
                      Verified
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      Explore My Roof
                    </>
                  )}
                </button>
              </form>

              {showSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute right-0 left-0 z-20 mt-2 rounded-md border border-[#E6E3DC] bg-[#FFFFFF] py-1.5 shadow-lg">
                  {filteredSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setAddressInput(item);
                        setShowSuggestions(false);
                      }}
                      className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-[#282B29] hover:bg-[#F0EFE9]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#718476]" />
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Hero Value Props */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#F7F6F2]/80">
              <span>Property-specific estimates</span>
              <span>•</span>
              <span>Premium materials</span>
              <span>•</span>
              <span>Transparent pricing</span>
              <span>•</span>
              <span>Secure digital contracts</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6.4 Trust Strip */}
      <section className="border-b border-[#E6E3DC] bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#E6E3DC] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { icon: MapPin, label: 'Property Intelligence' },
            { icon: Layers, label: 'Premium Roofing Materials' },
            { icon: Sparkles, label: 'AI Visualization' },
            { icon: Lock, label: 'Secure Digital Checkout' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center justify-center gap-3 px-4 py-5">
                <Icon className="h-4 w-4 text-[#A77C55]" />
                <span className="text-xs font-semibold tracking-wide text-[#282B29] uppercase">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6.5 How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
            The Process
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
            A complete roof replacement, reimagined.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <Link
              key={step.num}
              to={step.to}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F0EFE9]">
                <img
                  src={step.img}
                  alt={step.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="font-heading text-xs font-bold tracking-widest text-[#A77C55]">
                  {step.num} —
                </span>
                <h3 className="mt-1 font-heading text-xl font-bold text-[#282B29]">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#777A74]">{step.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#26352F] group-hover:text-[#A77C55]">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6.6 Roofing Materials Showcase */}
      <section className="border-y border-[#E6E3DC] bg-[#F0EFE9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Architectural Systems
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
              Find the right roof for your home.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                cat: 'asphalt' as const,
                title: 'ASPHALT SHINGLES',
                sub: 'Versatile. Timeless. Durable.',
                img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
              },
              {
                cat: 'metal' as const,
                title: 'METAL ROOFING',
                sub: 'Modern. Refined. Long-lasting.',
                img: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80',
              },
              {
                cat: 'tile' as const,
                title: 'TILE ROOFING',
                sub: 'Distinctive. Architectural. Elegant.',
                img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80',
              },
            ].map((item) => (
              <button
                key={item.cat}
                type="button"
                onClick={() => {
                  selectMaterialCategory(item.cat);
                  navigate('/configure');
                }}
                className="group relative overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] text-left transition-all hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-sm font-bold tracking-[0.14em] text-[#26352F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-[#282B29]">{item.sub}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A77C55]">
                    Configure {item.cat} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6.7 AI Visualizer Showcase with Draggable Slider */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Visual Preview
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
              See your home in a whole new light.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#777A74]">
              Explore how different roofing materials and colors could transform your property before
              making a decision. Drag the comparison slider to preview an illustrative before-and-after
              transformation.
            </p>
            <Link
              to="/visualizer"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#26352F] px-6 py-3.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#1d2924]"
            >
              Try Roof Visualizer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#EAE8E1] select-none">
              {/* After Image */}
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
                alt="Proposed Roof"
                className="h-full w-full object-cover"
              />
              {/* Before Image clipped */}
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80"
                  alt="Current Roof"
                  className="h-full w-full max-w-none object-cover"
                  style={{ width: '100%' }}
                />
              </div>
              {/* Slider Handle */}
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
                aria-label="Before and after roof comparison"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
              <span className="absolute top-3 left-3 rounded bg-[#282B29]/75 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#F7F6F2] uppercase">
                Current Roof
              </span>
              <span className="absolute top-3 right-3 rounded bg-[#26352F]/85 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#F7F6F2] uppercase">
                Proposed Roof (Illustrative)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6.8 Pricing Transparency & 6.9 Financing Showcase */}
      <section className="border-y border-[#E6E3DC] bg-[#FFFFFF] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Pricing Transparency
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#282B29] sm:text-3xl">
              Know what your roof costs. Before you commit.
            </h2>
            <div className="mt-6 space-y-3 rounded-md border border-[#E6E3DC] bg-[#FFFFFF] p-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#777A74]">Sample Property</span>
                <span className="font-medium text-[#282B29]">1258 Oakwood Drive, Austin</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777A74]">Roof Area</span>
                <span className="tabular-nums font-medium text-[#282B29]">2,450 sq. ft.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777A74]">Material</span>
                <span className="font-medium text-[#282B29]">Architectural Shingles</span>
              </div>
              <div className="flex justify-between border-t border-[#E6E3DC] pt-3">
                <span className="font-semibold text-[#282B29]">Illustrative Project Price</span>
                <span className="tabular-nums text-lg font-bold text-[#26352F]">$14,850</span>
              </div>
            </div>
            <Link
              to="/configure"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#26352F] px-5 py-3 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
            >
              Build My Estimate <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Flexible Financing
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#282B29] sm:text-3xl">
              A better roof, with payment options that work for you.
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { term: '36 Months', rate: '4.99% APR', monthly: '$445/mo' },
                { term: '60 Months', rate: '6.99% APR', monthly: '$294/mo' },
                { term: '120 Months', rate: '7.99% APR', monthly: '$180/mo' },
              ].map((opt) => (
                <div
                  key={opt.term}
                  className="rounded-md border border-[#E6E3DC] bg-[#FFFFFF] p-4"
                >
                  <p className="text-xs font-medium text-[#777A74]">{opt.term}</p>
                  <p className="tabular-nums mt-1 text-xl font-bold text-[#26352F]">{opt.monthly}</p>
                  <p className="mt-1 text-xs text-[#718476]">{opt.rate} (Illustrative)</p>
                </div>
              ))}
            </div>
            <Link
              to="/financing"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#26352F] px-5 py-3 text-sm font-semibold text-[#26352F] hover:bg-[#26352F] hover:text-[#F7F6F2]"
            >
              Explore Financing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6.10 Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
              Homeowner Stories (Sample Content)
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-[#282B29]">
              Built on clarity and craftsmanship.
            </h2>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              quote:
                'Seeing the exact breakdown for our Austin home before scheduling a single call made the entire replacement effortless.',
              name: 'Eleanor V.',
              loc: 'Austin, TX · Architectural Shingles',
            },
            {
              quote:
                'The visualizer helped us choose Slate Gray standing seam metal with total confidence. Everything matched the digital contract.',
              name: 'Marcus S.',
              loc: 'Westlake, TX · Standing Seam Metal',
            },
            {
              quote:
                'Transparent pricing, clear warranty tiers, and zero high-pressure sales tactics. This is how home improvement should work.',
              name: 'Claire L.',
              loc: 'Atlanta, GA · Designer Shingles',
            },
          ].map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6"
            >
              <p className="text-sm leading-relaxed text-[#282B29]">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 border-t border-[#E6E3DC] pt-4">
                <p className="text-sm font-semibold text-[#282B29]">{t.name}</p>
                <p className="text-xs text-[#777A74]">{t.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6.11 FAQ */}
      <section id="faq" className="border-t border-[#E6E3DC] bg-[#F0EFE9] py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-[#282B29]">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-[#282B29]"
                  >
                    {item.q}
                    <ChevronDown
                      className={`h-4 w-4 text-[#777A74] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E6E3DC] px-6 py-4 text-sm leading-relaxed text-[#777A74]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </HomeownerLayout>
  );
}
