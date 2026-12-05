import { ApiError } from '../middleware/errorHandler.js';

const HEX = /^#[0-9A-Fa-f]{6}$/;

export function normalizeDesignName(name, { required = true } = {}) {
  if (name === undefined) {
    if (required) throw new ApiError(400, 'Design name is required');
    return undefined;
  }
  if (typeof name !== 'string') throw new ApiError(400, 'Design name must be a string');
  const trimmed = name.trim();
  if (!trimmed) throw new ApiError(400, 'Design name is required');
  if (trimmed.length > 60) throw new ApiError(400, 'Design name cannot exceed 60 characters');
  return trimmed;
}

/**
 * Accepts a semantic part -> hex colour map and validates it against the
 * parts the selected sneaker actually supports.
 */
export function normalizeColors(colors, sneaker, { required = true } = {}) {
  if (colors === undefined) {
    if (required) throw new ApiError(400, 'Colours are required');
    return undefined;
  }
  if (!colors || typeof colors !== 'object' || Array.isArray(colors)) {
    throw new ApiError(400, 'Colours must be an object of part names to hex values');
  }

  const allowed = sneaker.customizableParts;
  const keys = Object.keys(colors);
  if (!keys.length) throw new ApiError(400, 'At least one colour is required');

  const unknown = keys.filter((key) => !allowed.includes(key));
  if (unknown.length) {
    throw new ApiError(
      400,
      `Unsupported part${unknown.length > 1 ? 's' : ''} for ${sneaker.name}: ${unknown.join(', ')}`
    );
  }

  const normalized = {};
  for (const part of allowed) {
    const supplied = colors[part];
    const value = supplied ?? sneaker.defaultColors?.[part];
    if (typeof value !== 'string' || !HEX.test(value)) {
      throw new ApiError(400, `Colour for "${part}" must be a six-digit hex value`);
    }
    normalized[part] = value.toUpperCase();
  }
  return normalized;
}
