import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { HomeownerLayout } from '../../layouts/HomeownerLayout';
import { JourneyProgress } from '../../components/JourneyProgress';
import { useAppStore } from '../../store/useAppStore';

export function QuestionnairePage() {
  const navigate = useNavigate();
  const { questionnaire, setQuestionnaire } = useAppStore();
  const [step, setStep] = useState(1);

  return (
    <HomeownerLayout>
      <JourneyProgress currentStep={1} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#A77C55] uppercase">
            Property Questionnaire · Part {step} of 3
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-[#282B29]">
            Tell us about your current roof
          </h1>
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E3DC]">
            <div
              className="h-full bg-[#26352F] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-lg border border-[#E6E3DC] bg-[#FFFFFF] p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#282B29]">
                  Is this your primary residence?
                </label>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {[true, false].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setQuestionnaire({ isPrimaryResidence: val })}
                      className={`rounded-md border px-4 py-3 text-sm font-medium transition-colors ${
                        questionnaire.isPrimaryResidence === val
                          ? 'border-[#26352F] bg-[#26352F] text-[#F7F6F2]'
                          : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#282B29] hover:border-[#718476]'
                      }`}
                    >
                      {val ? 'Yes, Primary Residence' : 'No, Secondary / Investment'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#282B29]">
                  How old is your current roof?
                </label>
                <select
                  value={questionnaire.roofAge}
                  onChange={(e) => setQuestionnaire({ roofAge: e.target.value })}
                  className="mt-2 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#282B29]"
                >
                  <option>Under 10 years</option>
                  <option>10–15 years</option>
                  <option>15–20 years</option>
                  <option>20+ years</option>
                  <option>Not sure</option>
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-between rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-4">
                  <span className="text-sm font-medium text-[#282B29]">Experienced leaks?</span>
                  <input
                    type="checkbox"
                    checked={questionnaire.hasLeaks}
                    onChange={(e) => setQuestionnaire({ hasLeaks: e.target.checked })}
                    className="h-4 w-4 accent-[#26352F]"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-4">
                  <span className="text-sm font-medium text-[#282B29]">Visible roof damage?</span>
                  <input
                    type="checkbox"
                    checked={questionnaire.visibleDamage}
                    onChange={(e) => setQuestionnaire({ visibleDamage: e.target.checked })}
                    className="h-4 w-4 accent-[#26352F]"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#282B29]">
                  Do you have solar panels installed?
                </label>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {[false, true].map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setQuestionnaire({ hasSolarPanels: val })}
                      className={`rounded-md border px-4 py-3 text-sm font-medium transition-colors ${
                        questionnaire.hasSolarPanels === val
                          ? 'border-[#26352F] bg-[#26352F] text-[#F7F6F2]'
                          : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#282B29]'
                      }`}
                    >
                      {val ? 'Yes, Solar Installed' : 'No Solar Panels'}
                    </button>
                  ))}
                </div>
              </div>

              {questionnaire.hasSolarPanels && (
                <div>
                  <label className="block text-sm font-semibold text-[#282B29]">
                    How many solar panels are installed?
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={questionnaire.solarPanelCount || 16}
                    onChange={(e) => setQuestionnaire({ solarPanelCount: Number(e.target.value) })}
                    className="mt-2 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 py-2.5 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="flex cursor-pointer items-center justify-between rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-4">
                  <span className="text-sm font-medium text-[#282B29]">
                    Do you have skylights on the roof?
                  </span>
                  <input
                    type="checkbox"
                    checked={questionnaire.hasSkylights}
                    onChange={(e) => setQuestionnaire({ hasSkylights: e.target.checked })}
                    className="h-4 w-4 accent-[#26352F]"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#282B29]">
                  Preferred installation timeframe
                </label>
                <select
                  value={questionnaire.timeframe}
                  onChange={(e) => setQuestionnaire({ timeframe: e.target.value })}
                  className="mt-2 w-full rounded-md border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 py-2.5 text-sm"
                >
                  <option>As soon as possible</option>
                  <option>Within 1–2 months</option>
                  <option>Within 3–6 months</option>
                  <option>Just exploring options</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-md border border-[#E6E3DC] bg-[#F7F6F2] p-4">
                <span className="text-sm font-medium text-[#282B29]">
                  Are you interested in exploring monthly financing?
                </span>
                <input
                  type="checkbox"
                  checked={questionnaire.interestedInFinancing}
                  onChange={(e) => setQuestionnaire({ interestedInFinancing: e.target.checked })}
                  className="h-4 w-4 accent-[#26352F]"
                />
              </label>

              <div className="rounded-md border border-[#637D69]/30 bg-[#637D69]/10 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#26352F]">
                  <CheckCircle2 className="h-4 w-4 text-[#637D69]" />
                  Assessment Summary Ready
                </div>
                <p className="mt-1 text-xs text-[#777A74]">
                  Roof age: {questionnaire.roofAge} · Timeframe: {questionnaire.timeframe} ·{' '}
                  {questionnaire.hasSolarPanels
                    ? `${questionnaire.solarPanelCount || 16} solar panels noted`
                    : 'No solar panels'}
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#E6E3DC] pt-6">
            <button
              type="button"
              onClick={() => (step > 1 ? setStep(step - 1) : navigate('/property'))}
              className="inline-flex items-center gap-2 rounded-md border border-[#E6E3DC] px-4 py-2.5 text-sm font-medium text-[#282B29] hover:bg-[#F0EFE9]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="inline-flex items-center gap-2 rounded-md bg-[#26352F] px-6 py-2.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/assessment')}
                className="inline-flex items-center gap-2 rounded-md bg-[#26352F] px-6 py-2.5 text-sm font-semibold text-[#F7F6F2] hover:bg-[#1d2924]"
              >
                View Roof Assessment
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </HomeownerLayout>
  );
}
