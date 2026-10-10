/* ------------------------------------------------------------------ *
 * Inline SVG icon set (single source).
 * Usage: element.innerHTML = window.ICONS['phone'];
 * Outline icons use "currentColor" so color comes from CSS.
 * ------------------------------------------------------------------ */
window.ICONS = (function () {
  var line = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  return {
    verified:
      '<svg viewBox="0 0 24 24"><path fill="#0095F6" d="m23 12-2.44-2.78.34-3.68-3.6-.82L15.4 1.6 12 3.06 8.6 1.6 6.7 4.72l-3.6.82.34 3.68L1 12l2.44 2.78-.34 3.68 3.6.82L8.6 22.4 12 20.94l3.4 1.46 1.9-3.12 3.6-.82-.34-3.68z"/><path fill="#fff" d="M10.1 16.2 6.2 12.3l1.55-1.55 2.35 2.35 5-5 1.55 1.55z"/></svg>',

    /* ---- contact ---- */
    location:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M12 21c4.5-4.6 7-8 7-11a7 7 0 1 0-14 0c0 3 2.5 6.4 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',

    phone:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M5 4h3l2 5-2.4 1.5a11 11 0 0 0 5 5L17 13.6l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 1-2z"/></svg>',

    mail:
      '<svg viewBox="0 0 24 24" ' + line + '><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 5.5L20 7"/></svg>',

    clock:
      '<svg viewBox="0 0 24 24" ' + line + '><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.5 2"/></svg>',

    directions:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M21 3 3 10.5l7.6 2.9L13.5 21 21 3z"/></svg>',

    globe:
      '<svg viewBox="0 0 24 24" ' + line + '><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',

    /* ---- social ---- */
    instagram:
      '<svg viewBox="0 0 24 24" ' + line + '><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',

    whatsapp:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.7-6.1c-.26-.13-1.5-.74-1.74-.82s-.4-.13-.57.13-.65.82-.8 1-.3.2-.55.06a6.7 6.7 0 0 1-2-1.22 7.5 7.5 0 0 1-1.37-1.71c-.14-.25 0-.38.11-.5l.4-.46c.13-.16.17-.26.26-.43a.48.48 0 0 0-.02-.46c-.07-.13-.57-1.37-.78-1.88-.2-.49-.42-.42-.57-.43h-.49a.94.94 0 0 0-.68.32 2.85 2.85 0 0 0-.9 2.12c0 1.25.92 2.46 1.05 2.63s1.8 2.74 4.35 3.85c.6.26 1.07.41 1.44.53.6.2 1.15.17 1.58.1.48-.07 1.5-.61 1.7-1.2s.21-1.1.15-1.2-.24-.18-.5-.31z"/></svg>',

    tiktok:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.3 6.2V8.6a8 8 0 0 0 4.4 1.3V6.6a4.5 4.5 0 0 1-4.4-4.6z"/></svg>',

    youtube:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3L10 15z"/></svg>',

    x:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',

    facebook:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z"/></svg>',

    /* ---- link button icons ---- */
    link:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',

    calendar:
      '<svg viewBox="0 0 24 24" ' + line + '><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',

    ticket:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v2z"/><path d="M14 5v14" stroke-dasharray="2 2.5"/></svg>',

    tag:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M3 12V4a1 1 0 0 1 1-1h8l8 8a2 2 0 0 1 0 2.8l-6.2 6.2a2 2 0 0 1-2.8 0L3 12z"/><circle cx="7.5" cy="7.5" r="1.4" fill="currentColor" stroke="none"/></svg>',

    bag:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',

    box:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/></svg>',

    ruler:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M3.5 16.5 16.5 3.5l4 4-13 13z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',

    gift:
      '<svg viewBox="0 0 24 24" ' + line + '><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3.5-5.5-4-5.5-1.5S10 8 12 8zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 8 12 8z"/></svg>',

    star:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="m12 2.6 2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.97 6.1 21.07l1.1-6.47L2.5 10.02l6.5-.95L12 2.6z"/></svg>',

    help:
      '<svg viewBox="0 0 24 24" ' + line + '><circle cx="12" cy="12" r="9"/><path d="M9.3 9.2a2.8 2.8 0 0 1 5.3 1.3c0 1.8-2.6 2-2.6 3.7"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor" stroke="none"/></svg>',

    /* ---- UI ---- */
    share:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7"/></svg>',

    copy:
      '<svg viewBox="0 0 24 24" ' + line + '><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg>',

    check:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',

    more:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="5.5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="18.5" r="1.8"/></svg>',

    close:
      '<svg viewBox="0 0 24 24" ' + line + '><path d="M6 6 18 18M18 6 6 18"/></svg>',

    sun:
      '<svg viewBox="0 0 24 24" ' + line + '><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/></svg>',

    moon:
      '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M21 12.9A8.5 8.5 0 1 1 11.1 3a6.7 6.7 0 0 0 9.9 9.9z"/></svg>'
  };
})();
