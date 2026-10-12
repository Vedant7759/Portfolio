import React from 'react';

const MagneticButton = ({ href, className, children, download, target, rel, onClick }) => {
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [active, setActive] = React.useState(false);

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setOffset({
      x: (x / rect.width - 0.5) * 6,
      y: (y / rect.height - 0.5) * 6,
    });
    setActive(true);
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0 });
    setActive(false);
  };

  return (
    <a
      href={href}
      className={className}
      download={download}
      target={target}
      rel={rel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px) scale(${active ? 1.01 : 1})`,
      }}
    >
      {children}
    </a>
  );
};

export default MagneticButton;
