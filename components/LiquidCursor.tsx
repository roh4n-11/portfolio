'use client';

import React from 'react';
import { useLiquidCursor } from '@/hooks/useLiquidCursor';

/**
 * Liquid Cursor Component
 * Creates a canvas-based liquid distortion effect that follows the cursor
 */
const LiquidCursor: React.FC = () => {
  const canvasRef = useLiquidCursor();

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default LiquidCursor;

