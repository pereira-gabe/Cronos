export const MIN_PASSWORD = 8;

export const normalizeEmail = (v: string) => v.trim().toLowerCase();


export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
