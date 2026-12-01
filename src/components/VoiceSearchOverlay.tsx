import { useState } from 'react';
import { ArrowLeft, ArrowRight, Mic, X } from 'lucide-react';

interface VoiceSearchOverlayProps {
  onClose: () => void;
  onCompleteVoiceSearch: (query: string, tab: 'events' | 'places') => void;
}

interface VoiceScenario {
  utterance: string;
  reply: string;
  searchQuery: string;
  resultTab: 'events' | 'places';
}

const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    utterance: 'Find chess events near me',
    reply:
      'Found 3 chess events near you: Open Chess, NYPL Friday Night, and Chess Game Night.',
    searchQuery: 'chess',
    resultTab: 'events',
  },
  {
    utterance: 'Show WFH cafes open late',
    reply: 'Here are laptop-friendly NYC cafes with WiFi open into the evening.',
    searchQuery: 'WFH friendly cafe',
    resultTab: 'places',
  },
  {
    utterance: 'Find gardening workshops this weekend',
    reply: 'Showing nearby NYC gardening and bonsai events for you.',
    searchQuery: 'gardening',
    resultTab: 'events',
  },
];

export function VoiceSearchOverlay({
  onClose,
  onCompleteVoiceSearch,
}: VoiceSearchOverlayProps) {
  const [selectedScenario, setSelectedScenario] = useState<VoiceScenario | null>(
    null
  );
  const [isListening, setIsListening] = useState(true);

  const handleSelectScenario = (next: VoiceScenario) => {
    setSelectedScenario(next);
  };

  return (
    <div
      className="absolute inset-0 z-50 bg-[#131515] text-[#FFFAFB] flex flex-col justify-between p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Voice Search"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onClose}
          aria-label="Go back"
          className="w-10 h-10 -ml-2 rounded-full bg-[#2B2C28] text-[#FFFAFB] flex items-center justify-center hover:bg-[#339989] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[13px] font-semibold tracking-wider text-[#7DE2D1]">
          VOICE SEARCH
        </span>
        <div className="w-10 h-10 -mr-2" aria-hidden="true" />
      </div>

      {/* Prompt, Conversation Bubbles & Options */}
      <div className="flex-1 flex flex-col justify-center gap-5 py-4">
        {!selectedScenario ? (
          <p className="text-center text-[18px] font-semibold leading-snug text-[#FFFAFB] px-2">
            What kind of spot are you in the mood for today?
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex justify-end" data-testid="voice-user-bubble">
              <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-[#339989] text-[#FFFAFB] px-4 py-3 text-[14.5px] font-semibold shadow-sm">
                &ldquo;{selectedScenario.utterance}&rdquo;
              </div>
            </div>

            <div className="flex justify-start" data-testid="voice-assistant-bubble">
              <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#2B2C28] border border-[#7DE2D1]/30 text-[#FFFAFB] px-4 py-3 text-[13.5px] leading-relaxed">
                {selectedScenario.reply}
              </div>
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  onCompleteVoiceSearch(
                    selectedScenario.searchQuery,
                    selectedScenario.resultTab
                  )
                }
                className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#7DE2D1] text-[#131515] text-[14px] font-bold hover:bg-[#FFFAFB] transition-colors"
              >
                <span>View Matching Results</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Voice Options (appear after the prompt) */}
        <div className="space-y-2">
          <p className="text-[11px] font-semibold text-[#FFFAFB]/55 text-center">
            Try saying
          </p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {VOICE_SCENARIOS.map((item) => {
              const isSelected = item.utterance === selectedScenario?.utterance;
              return (
                <button
                  key={item.utterance}
                  type="button"
                  onClick={() => handleSelectScenario(item)}
                  className={`px-3 py-1.5 rounded-full text-[11.5px] font-medium border transition-colors ${
                    isSelected
                      ? 'border-[#7DE2D1] bg-[#7DE2D1]/20 text-[#7DE2D1]'
                      : 'border-[#FFFAFB]/20 bg-[#2B2C28] text-[#FFFAFB]/80 hover:border-[#7DE2D1]/60'
                  }`}
                >
                  {item.utterance}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Center Mic Indicator with Moving Halo & Stop Talking Cross */}
      <div className="flex flex-col items-center gap-2 pt-2 pb-2">
        <div className="relative flex items-center justify-center w-28 h-28">
          {isListening && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full border border-[#7DE2D1]/55 tp-mic-halo-pulse"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full border border-[#339989]/60 tp-mic-halo-pulse-delayed"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full bg-[conic-gradient(from_0deg,rgba(125,226,209,0.55),rgba(51,153,137,0.12),rgba(125,226,209,0.55))] blur-[6px] tp-mic-halo-orbit"
              />
            </>
          )}
          <div
            aria-hidden="true"
            className={`pointer-events-none relative z-10 w-20 h-20 rounded-full bg-[#339989] text-[#FFFAFB] flex items-center justify-center transition-shadow ${
              isListening
                ? 'shadow-[0_0_24px_rgba(125,226,209,0.35)]'
                : ''
            }`}
          >
            <Mic className="w-9 h-9" strokeWidth={2} />
          </div>
        </div>

        <div className="h-8 flex items-center justify-center">
          {isListening && (
            <button
              type="button"
              onClick={() => setIsListening(false)}
              aria-label="Stop talking"
              className="w-8 h-8 rounded-full bg-[#2B2C28] border border-[#FFFAFB]/20 text-[#FFFAFB]/80 flex items-center justify-center hover:bg-[#FFFAFB]/15 hover:text-[#FFFAFB] transition-colors"
            >
              <X className="w-4 h-4" strokeWidth={2.2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
