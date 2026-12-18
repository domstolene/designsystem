import { type LogoDefSingle } from './Logo.types';

export const getDimensions = (
  variant: Pick<LogoDefSingle, 'width' | 'height'>,
  height?: number | string,
  width?: number | string,
): { width: number; height: number } => {
  height = typeof height === 'string' ? parseInt(height) : height;
  width = typeof width === 'string' ? parseInt(width) : width;
  const aspectRatio = variant.width / variant.height;
  if (height && width) {
    return { width, height };
  }

  if (width) {
    return {
      width,
      height: Math.round(width / aspectRatio),
    };
  }
  const targetHeight = height ?? variant.height;
  return {
    width: Math.round(targetHeight * aspectRatio),
    height: targetHeight,
  };
};
