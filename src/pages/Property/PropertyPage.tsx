import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Home, Edit3, Check } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';
import { DEMO_ADDRESS_SUGGESTIONS } from '../../data/catalog';

export function PropertyPage() {
  const navigate = useNavigate();
  const { property, setProperty } = useAppStore();
  const [editing, setEditing] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={1} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
            Step 1 · Property Discovery
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29] sm:text-4xl">
            Confirm your property details
          </h1>
          <p className="mt-2 text-sm text-[#777A74]">
            We use public parcel records and aerial intelligence to pre-populate your home&apos;s
            profile.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Address & Details */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <h2 className="font-heading text-base font-bold text-[#282B29]">Property Address</h2>
              <div className="relative mt-4">
                <MapPin className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A77C55]" />
                <input
                  type="text"
                  value={property.address}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setProperty({ address: e.target.value });
                    setShowSuggestions(true);
                  }}
                  className="w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] py-2.5 pr-3 pl-10 text-sm text-[#282B29] focus:border-[#26352F] focus:outline-none"
                />
                {showSuggestions && (
                  <div className="absolute right-0 left-0 z-10 mt-1 rounded-md border border-[#E6E3DC] bg-[#FFFFFF] py-1 shadow-lg">
                    {DEMO_ADDRESS_SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => {
                          setProperty({ address: s });
                          setShowSuggestions(false);
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-[#282B29] hover:bg-[#F0EFE9]"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#718476]" />
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">City</label>
                  <input
                    type="text"
                    value={property.city}
                    onChange={(e) => setProperty({ city: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">State</label>
                  <input
                    type="text"
                    value={property.state}
                    onChange={(e) => setProperty({ state: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#777A74]">ZIP Code</label>
                  <input
                    type="text"
                    value={property.zip}
                    onChange={(e) => setProperty({ zip: e.target.value })}
                    className="mt-1 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Property Specifications */}
            <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-base font-bold text-[#282B29]">
                  Property Specifications
                </h2>
                <button
                  type="button"
                  onClick={() => setEditing(!editing)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#26352F] hover:text-[#A77C55]"
                >
                  {editing ? <Check className="h-3.5 w-3.5" /> : <Edit3 className="h-3.5 w-3.5" />}
                  {editing ? 'Done Editing' : 'Edit Details'}
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                  <span className="text-xs text-[#777A74]">Property Type</span>
                  <p className="mt-1 text-sm font-semibold text-[#282B29]">{property.propertyType}</p>
                </div>
                <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                  <span className="text-xs text-[#777A74]">Living Area</span>
                  {editing ? (
                    <input
                      type="number"
                      value={property.livingAreaSqFt}
                      onChange={(e) => setProperty({ livingAreaSqFt: Number(e.target.value) })}
                      className="mt-1 w-full rounded border border-[#E6E3DC] bg-[#FFFFFF] px-2 py-1 text-sm font-semibold"
                    />
                  ) : (
                    <p className="tabular-nums mt-1 text-sm font-semibold text-[#282B29]">
                      {property.livingAreaSqFt.toLocaleString()} sq. ft.
                    </p>
                  )}
                </div>
                <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                  <span className="text-xs text-[#777A74]">Estimated Roof Area</span>
                  {editing ? (
                    <input
                      type="number"
                      value={property.roofAreaSqFt}
                      onChange={(e) => setProperty({ roofAreaSqFt: Number(e.target.value) })}
                      className="mt-1 w-full rounded border border-[#E6E3DC] bg-[#FFFFFF] px-2 py-1 text-sm font-semibold"
                    />
                  ) : (
                    <p className="tabular-nums mt-1 text-sm font-semibold text-[#282B29]">
                      {property.roofAreaSqFt.toLocaleString()} sq. ft.
                    </p>
                  )}
                </div>
                <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                  <span className="text-xs text-[#777A74]">Roof Pitch & Complexity</span>
                  <p className="mt-1 text-sm font-semibold text-[#282B29]">
                    {property.roofPitch} · {property.roofComplexity}
                  </p>
                </div>
                <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                  <span className="text-xs text-[#777A74]">Stories</span>
                  <p className="tabular-nums mt-1 text-sm font-semibold text-[#282B29]">
                    {property.stories} Stories
                  </p>
                </div>
                <div className="rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                  <span className="text-xs text-[#777A74]">Existing Material & Year Built</span>
                  <p className="mt-1 text-sm font-semibold text-[#282B29]">
                    {property.existingMaterial} ({property.constructionYear})
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/questionnaire')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#26352F] px-6 py-4 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#1d2924] sm:w-auto"
            >
              Continue to Property Questionnaire
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right: Property Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#FFFFFF]">
              <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E1]">
                <img
                  src={property.image}
                  alt={property.address}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#637D69] uppercase">
                  <Home className="h-4 w-4" />
                  Parcel Match Verified (Demo)
                </div>
                <p className="mt-2 text-sm font-semibold text-[#282B29]">{property.address}</p>
                <p className="mt-1 text-xs text-[#777A74]">
                  Illustrative residential profile for Austin, TX demonstration market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
