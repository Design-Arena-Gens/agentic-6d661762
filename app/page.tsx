export default function Page() {
  return (
    <main>
      <div className="logo" aria-label="Creative logo for the word Plus">
        <svg viewBox="0 0 640 220" role="img">
          <title>Plus logo</title>
          <defs>
            <linearGradient id="plus-glow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6fff" />
              <stop offset="50%" stopColor="#8f5bff" />
              <stop offset="100%" stopColor="#44d9ff" />
            </linearGradient>
            <linearGradient id="plus-ink" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#fff" />
              <stop offset="100%" stopColor="#aebdff" />
            </linearGradient>
            <filter id="plus-neon" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="18" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#plus-neon)">
            <path
              d="M64 36h58v148H64z"
              fill="url(#plus-glow)"
              transform="skewX(-6)"
            />
            <path
              d="M128 100h112v44H128z"
              fill="url(#plus-glow)"
              transform="skewX(-6)"
            />
            <path
              d="M276 66c24-26 65-34 99-20 40 16 48 52 49 83 .33 25-5.9 50-26 68-26 23-70 26-102 14-27-9.7-44-32-44-71 0-47 16-67 24-74Zm51 108c14 12 43 15 58 2 12-10 14-25 14-39-.29-17-2.2-35-17-44-11-6.6-26-7.7-38-2-16 7.3-22 23-22 46 0 19 2.9 28 5.7 37Z"
              fill="url(#plus-ink)"
            />
            <path
              d="M454 66c16-26 48-36 74-30 33 7.4 52 36 52 74v114h-60v-94c0-14-5.2-30-25-30-15 0-27 9.5-27 28v96h-60V70h60z"
              fill="url(#plus-ink)"
            />
            <path
              d="M588 70h52v26h-52zm0 44h52v104h-52z"
              fill="url(#plus-glow)"
            />
          </g>
        </svg>
      </div>
      <p className="usage">
        A luminous emblem built on balance: the glowing vertical and horizontal
        beams fuse the notion of <strong>addition</strong> with a sleek wordmark,
        ready for digital products, event branding, or modern packaging.
      </p>
    </main>
  );
}
