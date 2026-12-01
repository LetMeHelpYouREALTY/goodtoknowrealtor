import Image from 'next/image';

export const AGENT_HEADSHOT_SRC = '/images/dr-jan-duffy-headshot.png';
export const AGENT_BRAND_SEAL_SRC = '/images/dr-jan-duffy-brand-seal.png';
export const AGENT_HEADSHOT_ALT =
  'Dr. Jan Duffy, Las Vegas REALTOR®, Berkshire Hathaway HomeServices Nevada Properties';

type AgentPortraitProps = {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** round: circular brand seal. plate: bordered seal for homepage desk. */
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
 * Canonical Dr. Jan Duffy brand seal / portrait for trust placements.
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
        <div className="relative aspect-square w-full max-w-[240px] overflow-hidden border border-[#1c1612] bg-[#1c1612]">
          <Image
            src={AGENT_BRAND_SEAL_SRC}
            alt={AGENT_HEADSHOT_ALT}
            fill
            priority={priority}
            sizes="240px"
            className="object-cover"
          />
        </div>
      ) : (
        <Image
          src={AGENT_BRAND_SEAL_SRC}
          alt={AGENT_HEADSHOT_ALT}
          width={px}
          height={px}
          priority={priority}
          className="rounded-full object-cover"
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
