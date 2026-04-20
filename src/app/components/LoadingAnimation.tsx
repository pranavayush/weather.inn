export function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center h-screen font-sans">
      <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        
        {/* Outer Ring */}
        <div className="absolute inset-0 border-4 border-muted rounded-full opacity-20"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-primary border-r-primary/50 rounded-full animate-spin" style={{ animationDuration: '2s' }}></div>
        
        {/* Inner Ring */}
        <div className="absolute inset-4 border-4 border-transparent border-b-secondary border-l-secondary/50 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}></div>
        
        {/* Center Icon/Orb */}
        <div className="w-16 h-16 bg-gradient-to-tr from-primary to-secondary rounded-full animate-bounce shadow-[0_0_40px_rgba(56,189,248,0.6)] flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
        </div>
      </div>
      <p className="mt-12 text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-pulse">Loading weather data...</p>
    </div>
  );
}
