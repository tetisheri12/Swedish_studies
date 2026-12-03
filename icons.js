/* Ragnars skatt — Watercolour-and-ink SVG icons matching the site's hand-drawn cats.
   Uses warm charcoal ink (#3b3837) + offset watercolour washes for cohesive storybook charm
   with zero heavy SVG filters (60fps on iPad/iPhone). */
(function () {
  'use strict';

  var P = '#3b3837'; // charcoal ink (same PEN as cats)
  var W = '#fffdf8'; // warm paper
  var O = '#ff6f1e'; // vibrant orange
  var G = '#f4b92a'; // Viking gold
  var L = '#6cc070'; // leaf green
  var S = '#5b8def'; // Nordic sky blue
  var V = '#a77bd1'; // soft plum
  var R = '#e86a7a'; // berry rose
  var T = '#d4a373'; // warm wood/parchment

  function wrap(inner, label) {
    return '<svg class="rk-ico" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"' +
      (label ? ' data-ico="' + label + '"' : '') + '>' + inner + '</svg>';
  }

  // Hand-drawn watercolour-and-ink glyphs (32x32 viewBox)
  var ICONS = {
    // 🏠 Swedish red/orange stuga house
    '🏠': wrap(
      '<path d="M7 15v12h18V15z" fill="' + O + '" opacity=".82"/>' +
      '<path d="M5 16L16 6l11 10z" fill="' + G + '" opacity=".85"/>' +
      '<rect x="13.5" y="19" width="5" height="8" rx="1" fill="' + W + '"/>' +
      '<path d="M4.5 16.5L16 6l11.5 10.5M7 15.5V27h18V15.5M13.5 27v-7.5h5V27" fill="none" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
      'home'
    ),

    // 🗺️ Folded treasure map
    '🗺': wrap(
      '<path d="M4 9l8-3 8 3 8-3v17l-8 3-8-3-8 3z" fill="' + T + '" opacity=".55"/>' +
      '<path d="M12 6l8 3v17l-8-3z" fill="' + G + '" opacity=".45"/>' +
      '<path d="M4 9l8-3 8 3 8-3v17l-8 3-8-3-8 3zM12 6v17M20 9v17" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M8 17c3-2 6 1 9-1s4-3 6-2" fill="none" stroke="' + O + '" stroke-width="2" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>',
      'map'
    ),

    // 🎯 Target / Arena
    '🎯': wrap(
      '<circle cx="16.5" cy="16.5" r="11" fill="' + R + '" opacity=".82"/>' +
      '<circle cx="16" cy="16" r="7" fill="' + W + '"/>' +
      '<circle cx="16.3" cy="16.3" r="3.5" fill="' + O + '" opacity=".92"/>' +
      '<circle cx="16" cy="16" r="11" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<circle cx="16" cy="16" r="6.8" fill="none" stroke="' + P + '" stroke-width="1.6"/>' +
      '<path d="M23 9l4-4M23 9l-5 5" fill="none" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round"/>',
      'target'
    ),

    // 📖 Open storybook
    '📖': wrap(
      '<path d="M4 9c4-1.5 9-1 12 2 3-3 8-3.5 12-2v16c-4-1.5-9-1-12 2-3-3-8-3.5-12-2z" fill="' + W + '"/>' +
      '<path d="M5 10c4-1 8-.5 11 2v14c-3-2.5-7-3-11-2z" fill="' + G + '" opacity=".35"/>' +
      '<path d="M4 9c4-1.5 9-1 12 2 3-3 8-3.5 12-2v16c-4-1.5-9-1-12 2-3-3-8-3.5-12-2zM16 11v16" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M8 14.5h4.5M8 18.5h4.5M19.5 14.5H24M19.5 18.5H24" fill="none" stroke="' + P + '" stroke-width="1.6" stroke-linecap="round"/>',
      'book'
    ),

    // 📚 Stack of watercolour books
    '📚': wrap(
      '<rect x="6" y="19" width="20" height="7" rx="2" fill="' + L + '" opacity=".85"/>' +
      '<rect x="5" y="12.5" width="20" height="6.5" rx="2" fill="' + O + '" opacity=".85"/>' +
      '<rect x="7" y="6" width="19" height="6.5" rx="2" fill="' + S + '" opacity=".85"/>' +
      '<rect x="6" y="19" width="20" height="7" rx="2" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<rect x="5" y="12.5" width="20" height="6.5" rx="2" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<rect x="7" y="6" width="19" height="6.5" rx="2" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M10 9.2h6M9 15.7h7M10 22.5h6" stroke="' + W + '" stroke-width="1.6" stroke-linecap="round"/>',
      'books'
    ),

    // 🎧 Headphones
    '🎧': wrap(
      '<rect x="4.5" y="16" width="6" height="10" rx="3" fill="' + S + '" opacity=".88"/>' +
      '<rect x="21.5" y="16" width="6" height="10" rx="3" fill="' + S + '" opacity=".88"/>' +
      '<path d="M6.5 17v-2a9.5 9.5 0 0 1 19 0v2" fill="none" stroke="' + P + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="4.5" y="16" width="6" height="10" rx="3" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<rect x="21.5" y="16" width="6" height="10" rx="3" fill="none" stroke="' + P + '" stroke-width="2"/>',
      'headphones'
    ),

    // 🔁 Repeat loop
    '🔁': wrap(
      '<circle cx="16" cy="16" r="11" fill="' + S + '" opacity=".22"/>' +
      '<path d="M8 13c1.5-4 5-6 9-5.5 3.5.4 6 2.5 7 5.5M24 19c-1.5 4-5 6-9 5.5-3.5-.4-6-2.5-7-5.5" fill="none" stroke="' + P + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M21 10.5l3.2 2.8 1.5-4M11 21.5l-3.2-2.8-1.5 4" fill="none" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      'repeat'
    ),

    // 📺 Cute retro TV
    '📺': wrap(
      '<rect x="4" y="10" width="24" height="16" rx="4" fill="' + T + '" opacity=".8"/>' +
      '<rect x="7" y="13" width="14" height="10" rx="2" fill="' + S + '" opacity=".55"/>' +
      '<path d="M12 10l-3.5-4.5M20 10l3.5-4.5" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="4" y="10" width="24" height="16" rx="4" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<rect x="7" y="13" width="14" height="10" rx="2" fill="none" stroke="' + P + '" stroke-width="1.6"/>' +
      '<circle cx="24.2" cy="15.5" r="1.3" fill="' + O + '"/><circle cx="24.2" cy="19.5" r="1.3" fill="' + P + '"/>',
      'tv'
    ),

    // 🎙 & 🎤 Studio mic
    '🎙': wrap(
      '<rect x="11.5" y="5" width="9" height="13" rx="4.5" fill="' + V + '" opacity=".82"/>' +
      '<rect x="11.5" y="5" width="9" height="13" rx="4.5" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<path d="M8.5 14.5a7.5 7.5 0 0 0 15 0M16 22v5M11.5 27h9" fill="none" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M14 9.5h4M14 13h4" stroke="' + W + '" stroke-width="1.6" stroke-linecap="round"/>',
      'mic'
    ),

    // 🔥 Flame (watercolour)
    '🔥': wrap(
      '<path d="M16.5 4.5c1 4.5-3 6.5-3 10.5 0 2 1.5 3.5 3.2 3.5 2.2 0 3.3-2 3-4.8 2.8 2.2 4.3 5.2 4.3 8.1a8 8 0 0 1-16 0c0-5.2 3.6-8.8 8.5-17.3z" fill="' + G + '" opacity=".95"/>' +
      '<path d="M16 14c-2.5 2.5-3.5 4.5-3.5 6.8a3.8 3.8 0 0 0 7.6 0c0-2-1.2-3.8-4.1-6.8z" fill="' + W + '" opacity=".85"/>' +
      '<path d="M16.5 4.5c1 4.5-3 6.5-3 10.5 0 2 1.5 3.5 3.2 3.5 2.2 0 3.3-2 3-4.8 2.8 2.2 4.3 5.2 4.3 8.1a8 8 0 0 1-16 0c0-5.2 3.6-8.8 8.5-17.3z" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'fire'
    ),

    // ✅ Check circle
    '✅': wrap(
      '<circle cx="16.4" cy="16.4" r="11" fill="' + L + '" opacity=".88"/>' +
      '<circle cx="16" cy="16" r="11" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<path d="M10.5 16.5l3.8 3.8 7.5-8" fill="none" stroke="' + W + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
      'check'
    ),

    // 🎓 Graduation cap
    '🎓': wrap(
      '<path d="M3 13l13-6 13 6-13 6z" fill="' + S + '" opacity=".85"/>' +
      '<path d="M9 16.5v6.5c0 2 3.2 3.5 7 3.5s7-1.5 7-3.5v-6.5" fill="' + S + '" opacity=".5"/>' +
      '<path d="M3 13l13-6 13 6-13 6zM9 16.5v6.5c0 2 3.2 3.5 7 3.5s7-1.5 7-3.5v-6.5M27 14v8" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="27" cy="23.5" r="1.8" fill="' + G + '" stroke="' + P + '" stroke-width="1.4"/>',
      'grad'
    ),

    // 💎 Gem / Skattkista
    '💎': wrap(
      '<path d="M9 7h14l5 7-12 13L4 14z" fill="' + S + '" opacity=".78"/>' +
      '<path d="M12 7h8l2 7-6 13-6-13z" fill="' + W + '" opacity=".38"/>' +
      '<path d="M9 7h14l5 7-12 13L4 14zM4 14h24M12 7l-2 7 6 13 6-13-2-7" fill="none" stroke="' + P + '" stroke-width="1.9" stroke-linejoin="round"/>',
      'gem'
    ),

    // 💡 Lightbulb
    '💡': wrap(
      '<path d="M16 5a8.5 8.5 0 0 0-5 15.4V23h10v-2.6A8.5 8.5 0 0 0 16 5z" fill="' + G + '" opacity=".85"/>' +
      '<path d="M16 5a8.5 8.5 0 0 0-5 15.4V23h10v-2.6A8.5 8.5 0 0 0 16 5zM12 26h8M13.5 29h5" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      'bulb'
    ),

    // 🌱 Sprout (A2)
    '🌱': wrap(
      '<path d="M16 26V14" stroke="' + P + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M16 15c-6 0-9-4-9-8 5 0 9 3 9 8zM16 18c6 0 9-4 9-8-5 0-9 3-9 8z" fill="' + L + '" opacity=".9"/>' +
      '<path d="M16 15c-6 0-9-4-9-8 5 0 9 3 9 8zM16 18c6 0 9-4 9-8-5 0-9 3-9 8z" fill="none" stroke="' + P + '" stroke-width="1.9" stroke-linejoin="round"/>',
      'sprout'
    ),

    // ⚡ Lightning (B1)
    '⚡': wrap(
      '<path d="M18 4L8 18h7l-2 10 11-14h-7z" fill="' + G + '" opacity=".92"/>' +
      '<path d="M18 4L8 18h7l-2 10 11-14h-7z" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'bolt'
    ),

    // 🛡️ Viking Shield (B2)
    '🛡': wrap(
      '<circle cx="16.4" cy="16.4" r="11" fill="' + O + '" opacity=".82"/>' +
      '<path d="M16 5v22M5 16h22" stroke="' + G + '" stroke-width="3.5"/>' +
      '<circle cx="16" cy="16" r="11" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<circle cx="16" cy="16" r="3.5" fill="' + W + '" stroke="' + P + '" stroke-width="2"/>',
      'shield'
    ),

    // 🏆 Trophy (C1)
    '🏆': wrap(
      '<path d="M10 6h12v8a6 6 0 0 1-12 0z" fill="' + G + '" opacity=".92"/>' +
      '<path d="M10 6h12v8a6 6 0 0 1-12 0zM10 9H6c0 4 1.8 6 4 6M22 9h4c0 4-1.8 6-4 6M16 20v5M11 25h10" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      'trophy'
    ),

    // 🔊 Speaker
    '🔊': wrap(
      '<path d="M6 12.5h5l6.5-5v17L11 19.5H6z" fill="' + O + '" opacity=".8"/>' +
      '<path d="M6 12.5h5l6.5-5v17L11 19.5H6z" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M21.5 12a5.5 5.5 0 0 1 0 8M24.5 9a9.5 9.5 0 0 1 0 14" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>',
      'speaker'
    ),

    // 🐢 Cute slow turtle
    '🐢': wrap(
      '<path d="M6 21c0-6.5 4.5-10 10-10s9.5 3.5 9.5 10z" fill="' + L + '" opacity=".88"/>' +
      '<circle cx="26.5" cy="18" r="3" fill="' + L + '" opacity=".75"/>' +
      '<path d="M6 21c0-6.5 4.5-10 10-10s9.5 3.5 9.5 10zM9 21v3M21 21v3" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="26.5" cy="18" r="3" fill="none" stroke="' + P + '" stroke-width="1.9"/><circle cx="27.4" cy="17.4" r=".9" fill="' + P + '"/>',
      'turtle'
    ),

    // 🔒 Padlock
    '🔒': wrap(
      '<rect x="7" y="14" width="18" height="13" rx="3" fill="' + G + '" opacity=".88"/>' +
      '<path d="M11 14v-3.5a5 5 0 0 1 10 0V14" fill="none" stroke="' + P + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="7" y="14" width="18" height="13" rx="3" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<circle cx="16" cy="20.5" r="1.8" fill="' + P + '"/>',
      'lock'
    ),

    // ☁️ Cloud
    '☁': wrap(
      '<path d="M9 24h15a5 5 0 0 0 .5-10 6.5 6.5 0 0 0-12.5-2A4.8 4.8 0 0 0 9 24z" fill="' + S + '" opacity=".45"/>' +
      '<path d="M9 24h15a5 5 0 0 0 .5-10 6.5 6.5 0 0 0-12.5-2A4.8 4.8 0 0 0 9 24z" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'cloud'
    ),

    // 🧭 Compass
    '🧭': wrap(
      '<circle cx="16" cy="16" r="11" fill="' + T + '" opacity=".55"/>' +
      '<circle cx="16" cy="16" r="11" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M12.5 19.5l2-6.5 6.5-2-2 6.5z" fill="' + O + '" opacity=".9" stroke="' + P + '" stroke-width="1.7" stroke-linejoin="round"/>',
      'compass'
    ),

    // ✏️ Pencil
    '✏': wrap(
      '<path d="M21 6l5 5-13 13H8v-5z" fill="' + G + '" opacity=".9"/>' +
      '<path d="M21 6l5 5-13 13H8v-5zM18 9l5 5" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'pencil'
    ),

    // 👤 Profile cat-ear silhouette
    '👤': wrap(
      '<circle cx="16" cy="13" r="5" fill="' + O + '" opacity=".75" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M7 26c1.5-5 5-7 9-7s7.5 2 9 7" fill="' + T + '" opacity=".6" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>',
      'user'
    ),

    // ⭐ & ★ Star
    '⭐': wrap(
      '<path d="M16 4.5l3.5 7.2 8 1.1-5.8 5.6 1.4 7.9L16 22.5l-7.1 3.8 1.4-7.9-5.8-5.6 8-1.1z" fill="' + G + '" opacity=".95"/>' +
      '<path d="M16 4.5l3.5 7.2 8 1.1-5.8 5.6 1.4 7.9L16 22.5l-7.1 3.8 1.4-7.9-5.8-5.6 8-1.1z" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'star'
    ),

    // ✨ Sparkles
    '✨': wrap(
      '<path d="M16 4l2.2 7.8L26 14l-7.8 2.2L16 24l-2.2-7.8L6 14l7.8-2.2z" fill="' + G + '" opacity=".95" stroke="' + P + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<circle cx="24.5" cy="7.5" r="1.6" fill="' + O + '"/><circle cx="7.5" cy="23.5" r="1.4" fill="' + S + '"/>',
      'sparkle'
    ),

    // 👂 Ear / Ljud
    '👂': wrap(
      '<path d="M13 24c1.5 2 4.5 2 6 0 1.2-1.6 1-3.5 2.5-5.5 1.8-2.4 2.5-4.5 2-7-.7-3.5-3.8-6-7.5-6-4 0-7 2.8-7.5 6.5" fill="' + T + '" opacity=".55" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M13 13c0-2 1.5-3.5 3.2-3.5s3.3 1.4 3.3 3.3c0 1.7-1.2 2.8-2.5 3.7" fill="none" stroke="' + O + '" stroke-width="2" stroke-linecap="round"/>',
      'ear'
    ),

    // 📅 Calendar
    '📅': wrap(
      '<rect x="5" y="8" width="22" height="19" rx="3" fill="' + W + '"/>' +
      '<path d="M5 13h22V11a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3z" fill="' + O + '" opacity=".85"/>' +
      '<rect x="5" y="8" width="22" height="19" rx="3" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M11 5v5M21 5v5M5 13.5h22" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>',
      'cal'
    ),
    // 🔑 Key
    '🔑': wrap(
      '<circle cx="11" cy="13" r="6" fill="' + G + '" opacity=".9"/>' +
      '<circle cx="11" cy="13" r="6" fill="none" stroke="' + P + '" stroke-width="2.1"/><circle cx="11" cy="13" r="1.8" fill="' + W + '" stroke="' + P + '" stroke-width="1.5"/>' +
      '<path d="M15.5 17.5L27 29M22 24l3-3M25 27l2.5-2.5" fill="none" stroke="' + P + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      'key'
    ),
    // 🐞 Ladybird
    '🐞': wrap(
      '<ellipse cx="16" cy="18" rx="9.5" ry="10" fill="' + R + '" opacity=".9"/>' +
      '<circle cx="16" cy="8" r="4.2" fill="' + P + '"/>' +
      '<path d="M16 9v18" stroke="' + P + '" stroke-width="1.8"/>' +
      '<circle cx="11.5" cy="16" r="1.8" fill="' + P + '"/><circle cx="20.5" cy="16" r="1.8" fill="' + P + '"/><circle cx="12" cy="22" r="1.6" fill="' + P + '"/><circle cx="20" cy="22" r="1.6" fill="' + P + '"/>' +
      '<ellipse cx="16" cy="18" rx="9.5" ry="10" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<path d="M12.5 5L10 2.5M19.5 5L22 2.5" stroke="' + P + '" stroke-width="1.8" stroke-linecap="round"/>',
      'bug'
    ),
    // 🧒 Kid
    '🧒': wrap(
      '<circle cx="16" cy="12" r="6" fill="' + G + '" opacity=".75"/>' +
      '<path d="M7 28c1-6 4.5-9 9-9s8 3 9 9z" fill="' + O + '" opacity=".8"/>' +
      '<circle cx="16" cy="12" r="6" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<path d="M10.5 10c2-4 9-4 11 0" fill="none" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M7 28c1-6 4.5-9 9-9s8 3 9 9" fill="none" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round"/>' +
      '<circle cx="13.7" cy="13" r="1" fill="' + P + '"/><circle cx="18.3" cy="13" r="1" fill="' + P + '"/>',
      'kid'
    ),
    // 🧑 Grown-up
    '🧑': wrap(
      '<circle cx="16" cy="11" r="6" fill="' + T + '" opacity=".75"/>' +
      '<path d="M5 28c1-7 5.5-10 11-10s10 3 11 10z" fill="' + S + '" opacity=".75"/>' +
      '<circle cx="16" cy="11" r="6" fill="none" stroke="' + P + '" stroke-width="2.1"/>' +
      '<path d="M5 28c1-7 5.5-10 11-10s10 3 11 10" fill="none" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round"/>' +
      '<circle cx="13.7" cy="11.5" r="1" fill="' + P + '"/><circle cx="18.3" cy="11.5" r="1" fill="' + P + '"/>',
      'adult'
    ),
    // 👨‍👩‍👧 Family
    '👨‍👩‍👧': wrap(
      '<circle cx="10" cy="10" r="4" fill="' + S + '" opacity=".8"/><circle cx="22" cy="10" r="4" fill="' + R + '" opacity=".8"/><circle cx="16" cy="17" r="3.2" fill="' + G + '" opacity=".9"/>' +
      '<path d="M3 26c.6-5 3.2-7.5 7-7.5S16 21 17 26zM15 26c.6-5 3.2-7.5 7-7.5S28 21 29 26z" fill="' + O + '" opacity=".35"/>' +
      '<circle cx="10" cy="10" r="4" fill="none" stroke="' + P + '" stroke-width="1.9"/><circle cx="22" cy="10" r="4" fill="none" stroke="' + P + '" stroke-width="1.9"/><circle cx="16" cy="17" r="3.2" fill="none" stroke="' + P + '" stroke-width="1.9"/>' +
      '<path d="M3 27c.6-5 3.2-7.5 7-7.5M29 27c-.6-5-3.2-7.5-7-7.5M10.5 28c.5-4 2-6 5.5-6s5 2 5.5 6" fill="none" stroke="' + P + '" stroke-width="1.9" stroke-linecap="round"/>',
      'family'
    ),
    // ---------- NEW WATERCOLOUR ICONS (Batch 2) ----------
    // 🎉 Party popper
    '🎉': wrap(
      '<path d="M6 26l5-14 9 9z" fill="' + O + '" opacity=".85" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M17 11c2-3 4-4 7-4M20 15c3-1 5 0 7 2M14 7c0-2 1-3 2-4" fill="none" stroke="' + G + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="24" cy="11" r="1.6" fill="' + S + '"/><circle cx="19" cy="6" r="1.5" fill="' + R + '"/><circle cx="25" cy="19" r="1.5" fill="' + L + '"/>',
      'party'
    ),
    // 🏁 Checkered flag
    '🏁': wrap(
      '<path d="M8 27V7" stroke="' + P + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M8 7c5-2 10 2 16 0v11c-6 2-11-2-16 0z" fill="' + W + '" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M8 7h5v5H8zM18 8h6v5h-6zM13 12h5v5h-5z" fill="' + P + '" opacity=".82"/>',
      'flag'
    ),
    // 💪 Strong arm
    '💪': wrap(
      '<path d="M7 24c1-6 4-9 8-9 2 0 3.5 1 4.5 2.5C21 15 24 14 25 11c.5-1.5-.5-3-2-3.5l-2 1.5" fill="' + T + '" opacity=".75"/>' +
      '<path d="M7 24c1-6 4-9 8-9 2 0 3.5 1 4.5 2.5M7 24h14c3 0 5-2 5-5 0-3-2-6-5-7.5-1.5-.7-2.5-2-2-3.5.5-1 2-1 3-.3" fill="none" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
      'strong'
    ),
    // 📜 Viking parchment scroll
    '📜': wrap(
      '<path d="M9 7h15a3 3 0 0 1 0 6h-2v12a3 3 0 0 1-3 3H7a3 3 0 0 1 0-6h2V7z" fill="' + T + '" opacity=".55"/>' +
      '<path d="M9 7h15a3 3 0 0 1 0 6h-2v12a3 3 0 0 1-3 3H7a3 3 0 0 1 0-6h2V7z" fill="none" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M12 12h6M12 16h6M12 20h4" stroke="' + O + '" stroke-width="1.8" stroke-linecap="round"/>',
      'scroll'
    ),
    // 🔍 Magnifying glass
    '🔍': wrap(
      '<circle cx="14" cy="14" r="8" fill="' + S + '" opacity=".32" stroke="' + P + '" stroke-width="2.2"/>' +
      '<path d="M20 20l6.5 6.5" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M20 20l6.5 6.5" stroke="' + P + '" stroke-width="1.6" stroke-linecap="round"/>',
      'search'
    ),
    // 💭 Thought bubble
    '💭': wrap(
      '<path d="M10 21h12a5 5 0 0 0 1-9.9 6.5 6.5 0 0 0-12.5-1.6A4.5 4.5 0 0 0 10 21z" fill="' + V + '" opacity=".35" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="9" cy="25" r="2" fill="' + V + '" opacity=".45" stroke="' + P + '" stroke-width="1.7"/>' +
      '<circle cx="5.5" cy="28" r="1.2" fill="' + P + '"/>',
      'thought'
    ),
    // 🧩 Puzzle piece
    '🧩': wrap(
      '<path d="M7 11h5a2.5 2.5 0 1 1 5 0h5v5a2.5 2.5 0 1 1 0 5v5H7v-5a2.5 2.5 0 1 0 0-5z" fill="' + L + '" opacity=".82" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'puzzle'
    ),
    // ⚖️ Balance scales
    '⚖': wrap(
      '<path d="M16 6v20M10 26h12M6 11h20" stroke="' + P + '" stroke-width="2.1" stroke-linecap="round"/>' +
      '<path d="M6 11l-3 7h6zM26 11l-3 7h6z" fill="' + G + '" opacity=".85" stroke="' + P + '" stroke-width="1.8" stroke-linejoin="round"/>',
      'scales'
    ),
    // 🎈 Balloon
    '🎈': wrap(
      '<ellipse cx="16" cy="13" rx="7.5" ry="9" fill="' + R + '" opacity=".88" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M13 9c1-1.5 2.5-2 4-2" stroke="' + W + '" stroke-width="1.8" stroke-linecap="round" fill="none"/>' +
      '<path d="M16 22c-1 2 1.5 3.5 0 6" fill="none" stroke="' + P + '" stroke-width="1.9" stroke-linecap="round"/>',
      'balloon'
    ),
    // 🎨 Palette
    '🎨': wrap(
      '<path d="M16 5C9.5 5 5 9.5 5 15.5S9.5 26 15 26c2 0 3-1 3-2.5 0-1-.5-1.5-.5-2.5 0-1 1-2 2.5-2h2.5c2.8 0 4.5-2 4.5-4.5C27 9 22 5 16 5z" fill="' + T + '" opacity=".65" stroke="' + P + '" stroke-width="2"/>' +
      '<circle cx="11" cy="13" r="1.8" fill="' + R + '"/><circle cx="16" cy="10" r="1.8" fill="' + G + '"/><circle cx="21" cy="12" r="1.8" fill="' + S + '"/><circle cx="10.5" cy="18.5" r="1.8" fill="' + L + '"/>',
      'palette'
    ),
    // 🧱 Brick wall
    '🧱': wrap(
      '<rect x="5" y="8" width="22" height="16" rx="2" fill="' + O + '" opacity=".8" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M5 13.5h22M5 19h22M12 8v5.5M20 8v5.5M16 13.5V19M11 19v5M21 19v5" stroke="' + P + '" stroke-width="1.7"/>',
      'brick'
    ),
    // 🚫 Prohibition circle
    '🚫': wrap(
      '<circle cx="16" cy="16" r="10.5" fill="' + R + '" opacity=".25" stroke="' + R + '" stroke-width="2.6"/>' +
      '<path d="M9 9l14 14" stroke="' + P + '" stroke-width="2.4" stroke-linecap="round"/>',
      'no'
    ),
    // 💬 Speech bubble
    '💬': wrap(
      '<path d="M6 9h20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H13l-5 4v-4H6a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2z" fill="' + S + '" opacity=".35" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="11.5" cy="16" r="1.3" fill="' + P + '"/><circle cx="16" cy="16" r="1.3" fill="' + P + '"/><circle cx="20.5" cy="16" r="1.3" fill="' + P + '"/>',
      'chat'
    ),
    // ⏪ Rewind
    '⏪': wrap(
      '<path d="M16 9l-9 7 9 7zM25 9l-9 7 9 7z" fill="' + S + '" opacity=".8" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>',
      'rewind'
    ),
    // 🗑 Trash
    '🗑': wrap(
      '<path d="M9 10h14l-1.5 16h-11z" fill="' + T + '" opacity=".45" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M7 10h18M13 10V7h6v3M13.5 14v8M18.5 14v8" stroke="' + P + '" stroke-width="2" stroke-linecap="round"/>',
      'trash'
    ),
    // ⚽ Soccer ball
    '⚽': wrap(
      '<circle cx="16" cy="16" r="11" fill="' + W + '" stroke="' + P + '" stroke-width="2.1"/>' +
      '<path d="M16 11l4.5 3.2-1.7 5.3h-5.6l-1.7-5.3z" fill="' + P + '" opacity=".85"/>' +
      '<path d="M16 5v6M26.5 13l-6 1.2M22.5 24.5l-3.7-5M9.5 24.5l3.7-5M5.5 13l6 1.2" stroke="' + P + '" stroke-width="1.6"/>',
      'soccer'
    ),
    // 👑 Crown
    '👑': wrap(
      '<path d="M5 23L7 10l6 5 3-7 3 7 6-5 2 13z" fill="' + G + '" opacity=".92" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="16" cy="17.5" r="1.6" fill="' + O + '"/>',
      'crown'
    ),
    // 🚀 Rocket
    '🚀': wrap(
      '<path d="M16 4c4 3 6 8 6 14l-6 4-6-4c0-6 2-11 6-14z" fill="' + W + '" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M10 15l-4 4 4 1M22 15l4 4-4 1" fill="' + O + '" opacity=".88" stroke="' + P + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<circle cx="16" cy="12.5" r="2.6" fill="' + S + '" opacity=".85" stroke="' + P + '" stroke-width="1.6"/>' +
      '<path d="M14 23l2 5 2-5" fill="' + G + '" stroke="' + O + '" stroke-width="1.6" stroke-linejoin="round"/>',
      'rocket'
    ),
    // 🎮 Gamepad
    '🎮': wrap(
      '<rect x="4" y="10" width="24" height="13" rx="6.5" fill="' + V + '" opacity=".75" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M10.5 14v5M8 16.5h5" stroke="' + W + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="21" cy="15" r="1.4" fill="' + G + '"/><circle cx="23.5" cy="17.5" r="1.4" fill="' + O + '"/>',
      'gamepad'
    ),
    // ☕ Swedish fika cup
    '☕': wrap(
      '<path d="M6 13h15v8a5 5 0 0 1-5 5h-5a5 5 0 0 1-5-5z" fill="' + O + '" opacity=".82" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M21 15h3a2.5 2.5 0 0 1 0 5h-3" fill="none" stroke="' + P + '" stroke-width="2"/>' +
      '<path d="M11 9.5c0-1.5 1.5-2 1.5-3.5M16 9.5c0-1.5 1.5-2 1.5-3.5" fill="none" stroke="' + T + '" stroke-width="2" stroke-linecap="round"/>',
      'coffee'
    ),
    // 🇸🇪 Swedish flag
    '🇸🇪': wrap(
      '<rect x="4" y="7" width="24" height="18" rx="3" fill="' + S + '" opacity=".9"/>' +
      '<path d="M12 7v18M4 16h24" stroke="' + G + '" stroke-width="3.6"/>' +
      '<rect x="4" y="7" width="24" height="18" rx="3" fill="none" stroke="' + P + '" stroke-width="2"/>',
      'flag-se'
    ),
    // 🇬🇧 UK flag
    '🇬🇧': wrap(
      '<rect x="4" y="7" width="24" height="18" rx="3" fill="' + S + '" opacity=".85"/>' +
      '<path d="M4 7l24 18M28 7L4 25" stroke="' + W + '" stroke-width="2.6"/>' +
      '<path d="M16 7v18M4 16h24" stroke="' + W + '" stroke-width="4.2"/>' +
      '<path d="M16 7v18M4 16h24" stroke="' + R + '" stroke-width="2.4"/>' +
      '<rect x="4" y="7" width="24" height="18" rx="3" fill="none" stroke="' + P + '" stroke-width="2"/>',
      'flag-uk'
    ),
    // 🦊 Cute watercolour fox
    '🦊': wrap(
      '<path d="M6 7l6 5h8l6-5-2 14-8 6-8-6z" fill="' + O + '" opacity=".88" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M8 21l8 6 8-6-4-2h-8z" fill="' + W + '" opacity=".92"/>' +
      '<circle cx="12.5" cy="16.5" r="1.4" fill="' + P + '"/><circle cx="19.5" cy="16.5" r="1.4" fill="' + P + '"/><circle cx="16" cy="21.5" r="1.7" fill="' + P + '"/>',
      'fox'
    ),
    // 🦁 Cute watercolour lion
    '🦁': wrap(
      '<circle cx="16" cy="16" r="11" fill="' + O + '" opacity=".78" stroke="' + P + '" stroke-width="2" stroke-dasharray="4 1.5"/>' +
      '<circle cx="16" cy="16.5" r="7.5" fill="' + G + '" opacity=".92" stroke="' + P + '" stroke-width="1.9"/>' +
      '<circle cx="13.5" cy="15.5" r="1.3" fill="' + P + '"/><circle cx="18.5" cy="15.5" r="1.3" fill="' + P + '"/>' +
      '<path d="M14.5 18.5h3l-1.5 1.8z" fill="' + P + '"/>',
      'lion'
    ),
    // 🐉 Friendly Viking dragon
    '🐉': wrap(
      '<path d="M7 22c0-7 4-13 10-13 5 0 8 3 8 7 0 3-2 5-5 5h-5l-2 5z" fill="' + L + '" opacity=".88" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M13 9l-2-4M18 9l1-4" stroke="' + O + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="19.5" cy="14" r="1.5" fill="' + P + '"/><path d="M23 17l3-1" stroke="' + O + '" stroke-width="2" stroke-linecap="round"/>',
      'dragon'
    ),
    // 🐼 Cute panda
    '🐼': wrap(
      '<circle cx="9" cy="9" r="3.5" fill="' + P + '"/><circle cx="23" cy="9" r="3.5" fill="' + P + '"/>' +
      '<circle cx="16" cy="17" r="9.5" fill="' + W + '" stroke="' + P + '" stroke-width="2"/>' +
      '<ellipse cx="12.5" cy="16" rx="2.6" ry="3.2" fill="' + P + '"/><ellipse cx="19.5" cy="16" rx="2.6" ry="3.2" fill="' + P + '"/>' +
      '<circle cx="12.5" cy="15.5" r=".9" fill="' + W + '"/><circle cx="19.5" cy="15.5" r=".9" fill="' + W + '"/>' +
      '<ellipse cx="16" cy="20" rx="2" ry="1.3" fill="' + P + '"/>',
      'panda'
    ),
    // 🐺 Nordic wolf
    '🐺': wrap(
      '<path d="M7 7l5 5h8l5-5-1 14-8 6-8-6z" fill="#8e8a8c" opacity=".85" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M10 20l6 6 6-6-3-2h-6z" fill="' + W + '" opacity=".85"/>' +
      '<circle cx="12.5" cy="16" r="1.4" fill="' + G + '" stroke="' + P + '" stroke-width="1"/><circle cx="19.5" cy="16" r="1.4" fill="' + G + '" stroke="' + P + '" stroke-width="1"/>' +
      '<circle cx="16" cy="21" r="1.6" fill="' + P + '"/>',
      'wolf'
    ),
    // 🦈 Friendly shark
    '🦈': wrap(
      '<path d="M5 19c4-7 10-9 18-7l4 4-4 4c-6 2-12 1-18-1z" fill="' + S + '" opacity=".8" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M14 11l3-5 2 6" fill="' + S + '" opacity=".85" stroke="' + P + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="21" cy="15.5" r="1.3" fill="' + P + '"/>',
      'shark'
    )
  };
  // Aliases
  ICONS['🎤'] = ICONS['🎙'];
  ICONS['★'] = ICONS['⭐'];
  ICONS['🌟'] = ICONS['⭐'];

  // Strip variation selector FE0F when looking up
  function lookup(raw) {
    var k = String(raw || '').replace(/\uFE0F/g, '').trim();
    return ICONS[k] || null;
  }

  window.rkIcon = function (emoji) {
    return lookup(emoji) || '';
  };

  // Safe DOM upgrade: only replace pure-icon nodes or leading icon in UI controls
  // Never touch picture-word quiz choices (.grid4, .opts, .pic, .wl .p) so game logic stays 100% intact.
  var SKIP_SEL = '.grid4, .opts, .pic, .wl .p, script, style, textarea, input, select, option';
  var ICON_SLOTS = '.tabbar i, .path .st i, .srow .ic, .cic, .profchip .pav';
  var LEAD_RE = /^([\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u2605\uFE0F]+)(\s*)/u;

  function upgradeNode(el) {
    if (!el || el.nodeType !== 1 || el.dataset.rkDone) return;
    if (el.closest && el.closest(SKIP_SEL)) return;

    // 1. Dedicated icon-only elements (e.g. .tabbar i, .path .st i, .srow .ic, .cic, .profchip .pav)
    if (el.matches && el.matches(ICON_SLOTS)) {
      var svg = lookup(el.textContent);
      if (svg) {
        el.innerHTML = svg;
        el.dataset.rkDone = '1';
      }
      return;
    }

    // 2. Leading emoji in buttons/tabs/headings/labels (preserving text for any handlers)
    if (el.matches && el.matches('.tabs button, button.say, .synccard b, .syncrow b, #pinBtn, #abAdd, #nxAdd, .rtop span')) {
      var fc = el.firstChild;
      if (fc && fc.nodeType === 3) {
        var m = fc.nodeValue.match(LEAD_RE);
        if (m) {
          var s = lookup(m[1]);
          if (s) {
            var sp = document.createElement('span');
            sp.className = 'rk-wrap';
            sp.innerHTML = s;
            fc.nodeValue = fc.nodeValue.slice(m[1].length);
            el.insertBefore(sp, fc);
            el.dataset.rkDone = '1';
          }
        }
      }
    }
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    upgradeNode(root);
    var all = root.querySelectorAll(ICON_SLOTS + ', .tabs button, button.say, .synccard b, .syncrow b, #pinBtn, #abAdd, #nxAdd, .rtop span');
    for (var i = 0; i < all.length; i++) upgradeNode(all[i]);
  }

  function boot() {
    scan(document.body);
    if (window.MutationObserver) {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var added = ms[i].addedNodes;
          for (var j = 0; j < added.length; j++) {
            if (added[j].nodeType === 1) scan(added[j]);
          }
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState !== 'loading') boot();
  else document.addEventListener('DOMContentLoaded', boot);
})();
