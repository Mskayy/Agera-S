export interface ScrollPose {
  themeProgress: number;
  carX: number;
  carY: number;
  carZ: number;
  carRotY: number;
  carScale: number;
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
}

export interface DetailCameraOffset {
  active: boolean;
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
}

export interface ViewportStages {
  hero: Omit<ScrollPose, 'themeProgress'>;
  early: Omit<ScrollPose, 'themeProgress'>;
  design: Omit<ScrollPose, 'themeProgress'>;
  performance: Omit<ScrollPose, 'themeProgress'>;
  engineering: Omit<ScrollPose, 'themeProgress'>;
  contact: Omit<ScrollPose, 'themeProgress'>;
}

export function getViewportStages(width: number): ViewportStages {
  // Mobile (< 768px): keep car centered horizontally, framed cleanly away from text blocks
  if (width < 768) {
    return {
      hero: {
        carX: 0,
        carY: -0.78,
        carZ: 0,
        carRotY: -0.58,
        carScale: 0.72,
        camX: 0,
        camY: 1.45,
        camZ: 7.5,
        lookX: 0,
        lookY: -0.15,
        lookZ: 0,
      },
      early: {
        carX: 0,
        carY: -0.72,
        carZ: 0,
        carRotY: 0.1,
        carScale: 0.74,
        camX: 0,
        camY: 1.4,
        camZ: 7.2,
        lookX: 0,
        lookY: -0.15,
        lookZ: 0,
      },
      design: {
        carX: 0,
        carY: -0.8,
        carZ: 0,
        carRotY: 0.74,
        carScale: 0.74,
        camX: 0,
        camY: 1.38,
        camZ: 7.1,
        lookX: 0,
        lookY: -0.18,
        lookZ: 0,
      },
      performance: {
        carX: 0,
        carY: -0.85,
        carZ: 0,
        carRotY: 1.82,
        carScale: 0.72,
        camX: 0,
        camY: 1.45,
        camZ: 7.4,
        lookX: 0,
        lookY: -0.2,
        lookZ: 0,
      },
      engineering: {
        carX: 0,
        carY: -0.78,
        carZ: 0.25,
        carRotY: 2.48,
        carScale: 0.78,
        camX: 0,
        camY: 1.22,
        camZ: 6.4,
        lookX: 0,
        lookY: -0.18,
        lookZ: 0.1,
      },
      contact: {
        carX: 0,
        carY: -0.82,
        carZ: -1.4,
        carRotY: 2.95,
        carScale: 0.68,
        camX: 0,
        camY: 1.55,
        camZ: 7.6,
        lookX: 0,
        lookY: -0.2,
        lookZ: -0.8,
      },
    };
  }

  // Tablet (768px - 1023px)
  if (width < 1024) {
    return {
      hero: {
        carX: 0.98,
        carY: -0.58,
        carZ: 0,
        carRotY: -0.62,
        carScale: 0.88,
        camX: 0,
        camY: 1.38,
        camZ: 6.8,
        lookX: 0.12,
        lookY: -0.05,
        lookZ: 0,
      },
      early: {
        carX: 0.18,
        carY: -0.56,
        carZ: 0,
        carRotY: 0.05,
        carScale: 0.9,
        camX: 0,
        camY: 1.34,
        camZ: 6.5,
        lookX: 0,
        lookY: -0.04,
        lookZ: 0,
      },
      design: {
        carX: -1.02,
        carY: -0.56,
        carZ: 0,
        carRotY: 0.72,
        carScale: 0.9,
        camX: 0,
        camY: 1.32,
        camZ: 6.45,
        lookX: -0.12,
        lookY: -0.04,
        lookZ: 0,
      },
      performance: {
        carX: 0.98,
        carY: -0.6,
        carZ: 0,
        carRotY: 1.9,
        carScale: 0.88,
        camX: 0,
        camY: 1.36,
        camZ: 6.65,
        lookX: 0.12,
        lookY: -0.06,
        lookZ: 0,
      },
      engineering: {
        carX: -0.75,
        carY: -0.55,
        carZ: 0.35,
        carRotY: 2.5,
        carScale: 0.96,
        camX: -0.1,
        camY: 1.1,
        camZ: 5.55,
        lookX: -0.25,
        lookY: -0.08,
        lookZ: 0.15,
      },
      contact: {
        carX: 0,
        carY: -0.62,
        carZ: -1.5,
        carRotY: 3.02,
        carScale: 0.78,
        camX: 0,
        camY: 1.55,
        camZ: 7.1,
        lookX: 0,
        lookY: -0.08,
        lookZ: -0.9,
      },
    };
  }

  // Desktop (>= 1024px)
  return {
    hero: {
      carX: 1.32,
      carY: -0.52,
      carZ: 0,
      carRotY: -0.62,
      carScale: 1.0,
      camX: 0,
      camY: 1.32,
      camZ: 6.35,
      lookX: 0.16,
      lookY: -0.04,
      lookZ: 0,
    },
    early: {
      carX: 0.2,
      carY: -0.5,
      carZ: 0.1,
      carRotY: 0.04,
      carScale: 1.02,
      camX: 0,
      camY: 1.26,
      camZ: 6.0,
      lookX: 0,
      lookY: -0.04,
      lookZ: 0,
    },
    design: {
      carX: -1.34,
      carY: -0.52,
      carZ: 0,
      carRotY: 0.72,
      carScale: 1.0,
      camX: 0,
      camY: 1.28,
      camZ: 6.15,
      lookX: -0.16,
      lookY: -0.04,
      lookZ: 0,
    },
    performance: {
      carX: 1.28,
      carY: -0.54,
      carZ: 0,
      carRotY: 1.92,
      carScale: 1.0,
      camX: 0,
      camY: 1.32,
      camZ: 6.35,
      lookX: 0.18,
      lookY: -0.05,
      lookZ: 0,
    },
    engineering: {
      carX: -0.92,
      carY: -0.5,
      carZ: 0.4,
      carRotY: 2.52,
      carScale: 1.08,
      camX: -0.12,
      camY: 1.04,
      camZ: 5.05,
      lookX: -0.35,
      lookY: -0.05,
      lookZ: 0.15,
    },
    contact: {
      carX: 0,
      carY: -0.58,
      carZ: -1.55,
      carRotY: 3.02,
      carScale: 0.85,
      camX: 0,
      camY: 1.56,
      camZ: 6.95,
      lookX: 0,
      lookY: -0.06,
      lookZ: -0.95,
    },
  };
}

const initialStages =
  typeof window !== 'undefined'
    ? getViewportStages(window.innerWidth)
    : getViewportStages(1440);

export const scrollState: ScrollPose = {
  themeProgress: 0,
  ...initialStages.hero,
};

export const detailOffset: DetailCameraOffset = {
  active: false,
  camX: 0,
  camY: 0,
  camZ: 0,
  lookX: 0,
  lookY: 0,
  lookZ: 0,
};

export function setDetailCameraTarget(
  offset: Omit<DetailCameraOffset, 'active'> | null
) {
  if (!offset) {
    detailOffset.active = false;
    detailOffset.camX = 0;
    detailOffset.camY = 0;
    detailOffset.camZ = 0;
    detailOffset.lookX = 0;
    detailOffset.lookY = 0;
    detailOffset.lookZ = 0;
    return;
  }
  detailOffset.active = true;
  detailOffset.camX = offset.camX;
  detailOffset.camY = offset.camY;
  detailOffset.camZ = offset.camZ;
  detailOffset.lookX = offset.lookX;
  detailOffset.lookY = offset.lookY;
  detailOffset.lookZ = offset.lookZ;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
