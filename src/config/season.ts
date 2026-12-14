/**
 * Christmas + New Year theme switch.
 * Set NEXT_PUBLIC_FESTIVE_THEME=off (and rebuild) to return to the normal theme.
 */
export const isFestive = process.env.NEXT_PUBLIC_FESTIVE_THEME !== "off";

export const festiveYear = 2027;

export const festiveGreeting = `Merry Christmas & Happy New Year ${festiveYear}`;
