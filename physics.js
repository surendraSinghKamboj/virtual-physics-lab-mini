// Pure functions, SI units. Air resistance is ignored everywhere.
const G = 9.8;
const freeFall = (h, g = G) => ({ time: Math.sqrt((2 * h) / g), speed: Math.sqrt(2 * g * h) });
const projectile = (u, deg, g = G) => {
  const a = (deg * Math.PI) / 180;
  return { time: (2 * u * Math.sin(a)) / g, range: (u * u * Math.sin(2 * a)) / g, height: (u * u * Math.sin(a) ** 2) / (2 * g) };
};
// small-angle period, good to about 0.5% below 15 degrees of swing
const pendulum = (length, g = G) => ({ period: 2 * Math.PI * Math.sqrt(length / g) });
if (typeof module !== 'undefined') module.exports = { freeFall, projectile, pendulum };
