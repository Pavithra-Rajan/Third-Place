import { useEffect, type CSSProperties } from 'react';
import { CheckCircle2, PartyPopper, X } from 'lucide-react';
import type { EventItem } from '../types/thirdPlace';

export const RSVP_MODAL_DURATION_MS = 10000;

interface RsvpSuccessModalProps {
  event: EventItem | null;
  onClose: () => void;
}

interface StreamerRibbon {
  id: string;
  left: string;
  color: string;
  delay: string;
  duration: string;
  driftX: string;
  rotateStart: string;
  rotateMid: string;
  rotateEnd: string;
  height: number;
  width: number;
  path: string;
}

const STREAMER_RIBBONS: StreamerRibbon[] = [
  {
    id: 's1',
    left: '5%',
    color: '#339989',
    delay: '0s',
    duration: '2.4s',
    driftX: '16px',
    rotateStart: '-22deg',
    rotateMid: '18deg',
    rotateEnd: '-12deg',
    width: 20,
    height: 68,
    path: 'M10 2 C2 18, 18 32, 9 48 C4 56, 14 62, 10 66',
  },
  {
    id: 's2',
    left: '16%',
    color: '#F59E0B',
    delay: '0.07s',
    duration: '2.25s',
    driftX: '-14px',
    rotateStart: '16deg',
    rotateMid: '-24deg',
    rotateEnd: '14deg',
    width: 18,
    height: 60,
    path: 'M9 2 C16 15, 2 28, 10 42 C15 50, 4 55, 8 58',
  },
  {
    id: 's3',
    left: '28%',
    color: '#F43F5E',
    delay: '0.03s',
    duration: '2.5s',
    driftX: '14px',
    rotateStart: '-14deg',
    rotateMid: '24deg',
    rotateEnd: '-16deg',
    width: 20,
    height: 70,
    path: 'M10 2 C2 19, 18 34, 8 50 C3 58, 15 64, 10 68',
  },
  {
    id: 's4',
    left: '43%',
    color: '#7DE2D1',
    delay: '0.11s',
    duration: '2.35s',
    driftX: '-12px',
    rotateStart: '12deg',
    rotateMid: '-20deg',
    rotateEnd: '10deg',
    width: 18,
    height: 62,
    path: 'M9 2 C15 16, 2 30, 10 44 C14 52, 4 56, 9 60',
  },
  {
    id: 's5',
    left: '57%',
    color: '#6366F1',
    delay: '0.05s',
    duration: '2.45s',
    driftX: '13px',
    rotateStart: '-18deg',
    rotateMid: '20deg',
    rotateEnd: '-10deg',
    width: 20,
    height: 66,
    path: 'M10 2 C3 18, 17 31, 9 48 C4 56, 15 60, 10 64',
  },
  {
    id: 's6',
    left: '70%',
    color: '#F59E0B',
    delay: '0.09s',
    duration: '2.3s',
    driftX: '-15px',
    rotateStart: '20deg',
    rotateMid: '-18deg',
    rotateEnd: '16deg',
    width: 18,
    height: 58,
    path: 'M9 2 C16 14, 2 27, 10 41 C14 49, 4 53, 9 56',
  },
  {
    id: 's7',
    left: '82%',
    color: '#F43F5E',
    delay: '0.02s',
    duration: '2.4s',
    driftX: '-14px',
    rotateStart: '-14deg',
    rotateMid: '22deg',
    rotateEnd: '-12deg',
    width: 20,
    height: 64,
    path: 'M10 2 C2 17, 17 30, 9 45 C4 53, 14 58, 10 62',
  },
  {
    id: 's8',
    left: '91%',
    color: '#339989',
    delay: '0.13s',
    duration: '2.5s',
    driftX: '-18px',
    rotateStart: '16deg',
    rotateMid: '-22deg',
    rotateEnd: '12deg',
    width: 18,
    height: 56,
    path: 'M9 2 C15 14, 2 26, 10 39 C14 47, 4 51, 9 54',
  },
];

interface ConfettiBurstPiece {
  id: string;
  color: string;
  tx: string;
  ty: string;
  rot: string;
  delay: string;
  shape: 'rect' | 'dot';
}

const CONFETTI_BURST: ConfettiBurstPiece[] = [
  { id: 'c1', color: '#339989', tx: '-96px', ty: '-62px', rot: '-140deg', delay: '0.02s', shape: 'rect' },
  { id: 'c2', color: '#F59E0B', tx: '-72px', ty: '-86px', rot: '110deg', delay: '0.05s', shape: 'dot' },
  { id: 'c3', color: '#F43F5E', tx: '-38px', ty: '-94px', rot: '-95deg', delay: '0.03s', shape: 'rect' },
  { id: 'c4', color: '#6366F1', tx: '40px', ty: '-92px', rot: '125deg', delay: '0.04s', shape: 'rect' },
  { id: 'c5', color: '#7DE2D1', tx: '78px', ty: '-80px', rot: '-120deg', delay: '0.06s', shape: 'dot' },
  { id: 'c6', color: '#F59E0B', tx: '98px', ty: '-54px', rot: '155deg', delay: '0.02s', shape: 'rect' },
  { id: 'c7', color: '#F43F5E', tx: '-108px', ty: '-16px', rot: '-170deg', delay: '0.07s', shape: 'dot' },
  { id: 'c8', color: '#339989', tx: '110px', ty: '-14px', rot: '165deg', delay: '0.07s', shape: 'rect' },
  { id: 'c9', color: '#7DE2D1', tx: '-84px', ty: '28px', rot: '90deg', delay: '0.09s', shape: 'rect' },
  { id: 'c10', color: '#6366F1', tx: '88px', ty: '26px', rot: '-110deg', delay: '0.09s', shape: 'dot' },
];

export function RsvpSuccessModal({ event, onClose }: RsvpSuccessModalProps) {
  useEffect(() => {
    if (!event) return;
    const timer = window.setTimeout(() => {
      onClose();
    }, RSVP_MODAL_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      key={event.id}
      onClick={onClose}
      className="tp-animate-fade-in absolute inset-0 z-50 bg-[#131515]/60 backdrop-blur-[2px] flex items-center justify-center p-5 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-confirm-title"
      data-testid="rsvp-success-modal"
    >
      {/* Animated Party Streamers cascading from top */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
        data-testid="rsvp-party-streamers"
      >
        {STREAMER_RIBBONS.map((ribbon) => (
          <svg
            key={ribbon.id}
            width={ribbon.width}
            height={ribbon.height}
            viewBox={`0 0 ${ribbon.width} ${ribbon.height}`}
            fill="none"
            style={
              {
                left: ribbon.left,
                '--dur': ribbon.duration,
                '--delay': ribbon.delay,
                '--drift-x': ribbon.driftX,
                '--r-start': ribbon.rotateStart,
                '--r-mid': ribbon.rotateMid,
                '--r-end': ribbon.rotateEnd,
              } as CSSProperties
            }
            className="tp-animate-streamer absolute -top-10"
          >
            <path
              d={ribbon.path}
              stroke={ribbon.color}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>

      {/* Celebration Modal Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="tp-animate-modal-pop relative w-full max-w-[324px] rounded-2xl bg-[#FFFAFB] border border-[#2B2C28]/15 px-5 pt-6 pb-5 shadow-2xl text-center overflow-hidden"
      >
        {/* Festive curling streamers framed along top corners of the card */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 w-full h-16 opacity-95"
          viewBox="0 0 324 64"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-6 12 C24 32, 44 2, 74 20"
            stroke="#339989"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M12 -4 C28 20, 48 22, 60 44"
            stroke="#F59E0B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M330 14 C298 32, 278 4, 248 22"
            stroke="#F43F5E"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M310 -4 C294 20, 276 22, 264 44"
            stroke="#6366F1"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="94" cy="15" r="3" fill="#7DE2D1" />
          <circle cx="232" cy="15" r="3" fill="#F59E0B" />
          <rect
            x="116"
            y="8"
            width="7"
            height="3.5"
            rx="1.5"
            transform="rotate(-24 116 8)"
            fill="#F43F5E"
          />
          <rect
            x="202"
            y="10"
            width="7"
            height="3.5"
            rx="1.5"
            transform="rotate(22 202 10)"
            fill="#339989"
          />
        </svg>

        {/* Optional early dismiss button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration confirmation"
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full text-[#2B2C28]/55 hover:text-[#131515] hover:bg-[#2B2C28]/8 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Celebratory Icon + Radial Confetti Burst */}
        <div className="relative mx-auto w-16 h-16 flex items-center justify-center mb-3.5">
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            aria-hidden="true"
          >
            {CONFETTI_BURST.map((piece) => (
              <span
                key={piece.id}
                style={
                  {
                    backgroundColor: piece.color,
                    '--tx': piece.tx,
                    '--ty': piece.ty,
                    '--rot': piece.rot,
                    '--delay': piece.delay,
                  } as CSSProperties
                }
                className={
                  piece.shape === 'dot'
                    ? 'tp-animate-confetti absolute w-2.5 h-2.5 rounded-full'
                    : 'tp-animate-confetti absolute w-3 h-1.5 rounded-[2px]'
                }
              />
            ))}
          </div>

          <div className="tp-animate-badge relative w-14 h-14 rounded-2xl bg-[#7DE2D1]/45 border border-[#339989]/35 text-[#131515] flex items-center justify-center shadow-xs">
            <PartyPopper className="w-7 h-7 text-[#339989]" strokeWidth={2.2} />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#339989] text-[#FFFAFB] flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </div>
        </div>

        {/* Confirmation Heading & Event Name */}
        <div className="space-y-1.5">
          <h2
            id="rsvp-confirm-title"
            className="text-[19px] font-bold text-[#131515] tracking-tight"
          >
            You&apos;re registered!
          </h2>
          <p className="text-[13.5px] font-semibold text-[#339989] leading-snug">
            {event.name}
          </p>
          <p className="text-[12.5px] text-[#2B2C28]/75 leading-relaxed">
            {event.date} · {event.time.split('–')[0].trim()} · Added to your Upcoming events.
          </p>
        </div>

        {/* Cancel-later reassurance note */}
        <div className="mt-4 rounded-xl bg-[#7DE2D1]/20 border border-[#339989]/30 px-3.5 py-2.5">
          <p className="text-[12.5px] font-medium text-[#131515]/90 leading-snug">
            Need to change plans? You can cancel your RSVP anytime from this event page.
          </p>
        </div>

        {/* Auto-dismiss countdown progress bar */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 bg-[#2B2C28]/10"
          aria-hidden="true"
        >
          <div
            style={{ '--progress-dur': `${RSVP_MODAL_DURATION_MS}ms` } as CSSProperties}
            className="tp-animate-progress h-full bg-[#339989]"
          />
        </div>
      </div>
    </div>
  );
}
