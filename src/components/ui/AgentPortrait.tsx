import Image from 'next/image';

export const AGENT_HEADSHOT_SRC = '/images/dr-jan-duffy-headshot.png';
export const AGENT_HEADSHOT_ALT =
  'Dr. Jan Duffy, Las Vegas luxury REALTOR®, Berkshire Hathaway HomeServices Nevada Properties';

type AgentPortraitProps = {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** round: circular seal. plate: editorial crop for the homepage desk. */
  variant?: 'round' | 'plate';
  className?: string;
  priority?: boolean;
  showCaption?: boolean;
};

const SIZE_PX = {
  sm: 64,
  md: 96,
  lg: 144,
  xl: 220,
} as const;

/**
 * Canonical Dr. Jan Duffy headshot for trust/authority placements.
 * Prefer section intros and CTA bands—not every subsection.
 */
export function AgentPortrait({
  size = 'md',
  variant = 'round',
  className = '',
  priority = false,
  showCaption = false,
}: AgentPortraitProps) {
  const px = SIZE_PX[size];
  const isPlate = variant === 'plate';

  return (
    <figure className={`inline-flex flex-col ${isPlate ? 'items-start' : 'items-center'} ${className}`}>
      {isPlate ? (
        <div className="relative aspect-[4/5] w-full max-w-[280px] overflow-hidden border border-[#1c1612] bg-[#e7e3d4]">
          <Image
            src={AGENT_HEADSHOT_SRC}
            alt={AGENT_HEADSHOT_ALT}
            fill
            priority={priority}
            sizes="280px"
            className="scale-[1.7] object-cover object-[center_46%]"
          />
        </div>
      ) : (
      <Image
        src={AGENT_HEADSHOT_SRC}
        alt={AGENT_HEADSHOT_ALT}
        width={px}
        height={px}
        priority={priority}
        className="rounded-full object-cover ring-2 ring-[#c9a962]/70 shadow-[0_0_0_4px_rgba(15,20,25,0.08)]"
      />
      )}
      {showCaption ? (
        <figcaption className={`mt-3 ${isPlate ? 'text-left' : 'text-center'}`}>
          <p className="font-display text-lg font-semibold text-[#1c1612]">
            Dr. Jan Duffy
          </p>
          <p className="text-sm text-[#3f3832]">
            Good To Know REALTOR® · BHHS Nevada Properties
          </p>
          <p className="text-xs text-[#3f3832]">License S.0197614.LLC</p>
        </figcaption>
      ) : null}
    </figure>
  );
}
