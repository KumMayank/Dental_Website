import React, { useState, useRef, useCallback } from 'react';

export default function BeforeAfterSlider({ 
  beforeImage, 
  afterImage, 
  title = "Smile Transformation", 
  beforeLabel = "Before Treatment", 
  afterLabel = "After SmileCare" 
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  }, []);

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-100 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-heading font-bold text-lg text-navy">{title}</h4>
          <p className="text-xs text-slate-500">Drag or slide the center divider horizontally to compare results</p>
        </div>
        <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-primary">
          Interactive Case
        </span>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchMove={handleTouchMove}
        className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[460px] overflow-hidden rounded-2xl select-none cursor-ew-resize bg-slate-900"
      >
        {/* After Image (Background) */}
        <img
          src={afterImage}
          alt="After procedure"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute top-4 right-4 bg-navy/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
          {afterLabel}
        </div>

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt="Before procedure"
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
          />
          <div className="absolute top-4 left-4 bg-navy/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
            {beforeLabel}
          </div>
        </div>

        {/* Divider Bar */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize pointer-events-auto"
          style={{ left: `${sliderPosition}%` }}
          onMouseDown={handleMouseDown}
          onTouchStart={() => setIsDragging(true)}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-primary text-primary font-bold text-xs">
            ⇄
          </div>
        </div>
      </div>
    </div>
  );
}
