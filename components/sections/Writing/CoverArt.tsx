// line art for the essay covers; stroke colour comes from currentColor
export default function CoverArt({ profile }: { profile: boolean }) {
  return (
    <svg viewBox="0 0 360 340" className="wr-art" fill="none" stroke="currentColor" aria-hidden="true">
      {profile ? (
        <>
          <defs>
            <g id="reflection">
              <path id="silhouette" d="M-24 16C53 -8 142 22 143 89C143 108 138 115 144 127L169 166Q174 174 166 177L148 182L149 195Q151 201 142 205Q151 209 147 215L141 222C135 232 150 253 125 256L91 255Q83 256 80 280C76 311 101 320 135 352" />
              {Array.from({ length: 48 }, (_, i) => (
                <use key={i} href="#silhouette" transform={`translate(${-(i + 1) * 4} ${(i + 1) * 2.5})`} />
              ))}
            </g>
          </defs>
          <use href="#reflection" strokeWidth="1.4" />
          <use href="#reflection" transform="translate(360 0) scale(-1 1)" strokeWidth="1.8" strokeDasharray="1.3 1.8" />
        </>
      ) : (
        <>
          {Array.from({ length: 92 }, (_, i) => {
            const t = i / 91;
            const y = 112 + 300 * t;
            return (
              <path
                key={i}
                d={`M-20 ${y} C55 ${y - 4 - 170*t} 90 ${y + 66*t} 166 ${y - 60 + 60*t}
                    S260 ${y - 116 + 10*t} 382 ${y - 35 - 68*t}`}
                strokeWidth={0.9 + t * 0.65}
                strokeDasharray={i < 14 ? '1.3 1.9' : 'none'}
              />
            );
          })}
        </>
      )}
    </svg>
  );
}

export function LoadingArt() {
  return (
    <svg viewBox="0 0 360 340" className="wr-loading-art" fill="currentColor" aria-hidden="true">
      <g className="wr-loading-dots">
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 52;
          return (
            <circle
              key={i}
              cx={180 + Math.sin(angle) * radius}
              cy={170 - Math.cos(angle) * radius}
              r={i % 3 === 0 ? 3.5 : 2.8}
              opacity={0.22 + (i / 11) * 0.78}
            />
          );
        })}
      </g>
    </svg>
  );
}
