import React from 'react';

const ConfettiPiece = ({ id }: { id: number }) => {
  const style = {
    left: `${Math.random() * 100}%`,
    animationDuration: `${Math.random() * 3 + 2}s`,
    animationDelay: `${Math.random() * 2}s`,
    backgroundColor: ['hsl(var(--primary))', 'hsl(var(--accent))', '#4CAF50', '#F44336'][Math.floor(Math.random() * 4)],
  };
  return <div key={id} className="confetti-piece" style={style}></div>;
};

const ConfettiExplosion = () => {
  return (
    <div className="confetti-container" aria-hidden="true">
      {[...Array(100)].map((_, i) => (
        <ConfettiPiece key={i} id={i} />
      ))}
    </div>
  );
};

export default ConfettiExplosion;
