"use client";

export default function BlurEdges() {
  return (
    <>
      {/* Top — content fade using bg color */}
      <div
        className="fixed top-0 left-0 right-0 h-36 z-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, var(--bg) 0%, var(--bg) 20%, transparent 100%)" }}
      />
      {/* Bottom — blur + fade */}
      <div
        className="fixed bottom-0 left-0 right-0 h-32 z-40 pointer-events-none"
        style={{
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          WebkitMaskImage: "linear-gradient(to top, black 30%, transparent 100%)",
          maskImage: "linear-gradient(to top, black 30%, transparent 100%)",
        }}
      />
      {/* Bottom color overlay to blend */}
      <div
        className="fixed bottom-0 left-0 right-0 h-16 z-39 pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--bg) 0%, transparent 100%)" }}
      />
    </>
  );
}