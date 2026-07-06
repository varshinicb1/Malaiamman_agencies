/** Pure CSS animated lotus — shown when WebGL is unavailable */
export function CSSLotus() {
  return (
    <div
      className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative w-64 h-64 opacity-30" style={{ animation: "spin 20s linear infinite" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 origin-bottom"
            style={{
              width: "20px",
              height: "80px",
              marginLeft: "-10px",
              marginTop: "-80px",
              transform: `rotate(${(i / 12) * 360}deg)`,
              background:
                i % 2 === 0
                  ? "linear-gradient(to top, #FF6B00, #FFB800)"
                  : "linear-gradient(to top, #DC2626, #FF6B00)",
              borderRadius: "50% 50% 30% 30%",
              opacity: 0.8,
            }}
          />
        ))}
        {/* center glow */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: 40,
            height: 40,
            background: "radial-gradient(circle, #FFB800, #FF6B00)",
            boxShadow: "0 0 30px 10px rgba(255,184,0,0.4)",
            animation: "pulse 2s ease-in-out infinite",
          }}
        />
      </div>
    </div>
  );
}
