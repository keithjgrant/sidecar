/**
 * Month-keyed featured bottle schedule:
 * consumed by features/featured-bottle/featuredBottles.ts and offline
 * precache (gatsby-config.js).
 *
 * `image` is the filename under src/images/bottles/, including extension
 * (e.g. 'campari.webp').
 *
 * Future candidates (once more recipes exist):
 * - suze (~4 drinks)
 * - aperol (~3)
 * - ancho-reyes (~2)
 * - averna
 * - dry curacao
 * - sweet vermouth?
 *
 * @typedef {{ tag: string, label: string, image?: string }} FeaturedBottle
 * @type {Record<string, FeaturedBottle>}
 */
const featuredBottles = {
  '2026-11': { tag: 'cynar', label: 'Cynar', image: 'cynar.jpg' },
  '2026-12': {
    tag: 'green-chartreuse',
    label: 'Green Chartreuse (and substitutes)',
  },
  '2027-01': {
    tag: 'sparkling-wine',
    label: 'Champagne',
    image: 'champagne.jpg',
  },
  '2027-02': {
    tag: 'benedictine',
    label: 'Bénédictine',
    image: 'benedictine.jpg',
  },
  '2027-03': { tag: 'maraschino', label: 'Maraschino' },
  '2027-04': { tag: 'campari', label: 'Campari', image: 'campari.webp' },
};

module.exports = { featuredBottles };
