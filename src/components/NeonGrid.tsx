const NeonGrid = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0 animate-grid-move"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-20 w-32 h-32 border-2 border-primary animate-float" 
           style={{ boxShadow: "var(--shadow-neon-cyan)" }} />
      <div className="absolute bottom-20 right-20 w-40 h-40 border-2 border-secondary rotate-45 animate-float" 
           style={{ boxShadow: "var(--shadow-neon-magenta)", animationDelay: "1s" }} />
      <div className="absolute top-1/2 right-40 w-24 h-24 border-2 border-accent animate-float" 
           style={{ boxShadow: "var(--shadow-neon-purple)", animationDelay: "2s" }} />
    </div>
  );
};

export default NeonGrid;
