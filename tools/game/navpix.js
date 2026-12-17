// ============ PIXEL APP BAR ============
// Duncan 2026-12-17: the bottom bar's labels are Press Start 2P and its icons are 16x16 pixel art
// (beaker, vault door, trophy, books; drawn in /tmp/icons/draw.py + vault.py). Chat keeps the coach in his circle.
// Not selected: gray. Selected: full color with a glow in the company color (--amber).
// Skinned companies (Militia, Zak) keep their own bar.
const NAV_PIX = {
  courses:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAApUlEQVR42mNgoBAwYhPMW3DpPzbxSQl6jESbnLfg0v//////3/fw/39cBjIwMDAw4XUeIyNBG5kIKXCSZ2QkOWCwORmfN3Aq/P///39ChrBgM+R/DgNEYS4jgs3AwJBPKAzyFlz6P/GMHoST1oOhOGCZHoYrcAfirBIEG2qYoxoeF+C1HckwdFcwEbSdmHSAYjsesP8WpivgsZBvcomwdSYMgxAAAL2eSe/eKxvwAAAAAElFTkSuQmCC',
  recordings:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABCElEQVR42qVTMY6DMBAcI78hX1kJuaZOCoLoUiF4EYgqXURS3NXUVqRtEuUTyTOcAmEZY8id4gYMnpnd2TGwskglhlRi1s6IEAgAKFaoygJ10wIA+KqHp+4nGDlTjNXwToTb/QEi8jWMSyJ9cABgCUMkcrs/mNfzCRd86U5BkjTLXSLDuheRf+jSnZBmOdIsnwDTLA8SR7/no1grfamd0StJKjFVWeB2f0yqAICfzREAsOuWxxwBsKP6z6rKYqiAdS8oVsY3y1Ue964HddOCdS+i7f5g+KrBzH9WZ2YbLBkale/2uHcnM4vypyD56jZI9sfwwSwkz7bogmct+CSj23XTLl4mfHud37YXh5xZwp9yAAAAAElFTkSuQmCC',
  leaderboard:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAqUlEQVR42mNgoBAwInNONHH9J0aTRd03uD4WZI3mbnIMDBp5DAw3JuE14ATDo/8wg5hONHH9RzaRWGBR943xRBPXfyZKw4CJKoGIHHiEwuHkrkco3sDw+4kmrv+4DDm56xEDenhhDTy4IQQ044+qJq7//09o/P9/QuM/sekDAxCjmYmqSZmcMMAQCNAVwevkDZffoOhhwaZIQ5ILq+Ybz79hiLEQqxAXAAAgLU7XJVEwiQAAAABJRU5ErkJggg==',
  library:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAvUlEQVR42mNgGGjAiMzpkZT8T6zGkufPGRkYGBhYkDUHSEoSpXnD8+dwNguyhNy+pUQZkMfAwMCg6fS/5PlzRhQDJmk6kRcGcm7T/pOi6dGuLEYML8jZBBCn+cgG7C64s8qRJKerhO1neLQrCxEGKmH7KU8HknlGJIXF80nnEC6QzDP6r+ymQbTmu7tuMDAwMDAwYZM8LGfEcFjOiCiDUNLBPptaBgYGBobfML6cN06N8ruiMQ2Qr4umf24EAHnTL1nWqMswAAAAAElFTkSuQmCC',
};
if (!(APP && APP.brand && APP.brand.skin)) appSafe('pixel nav', () => {
  document.documentElement.classList.add('pixnav');
  document.head.insertAdjacentHTML('beforeend', `<style>
  .pixnav .navbtn{ font-family:'Press Start 2P', ui-monospace, monospace; font-weight:400; font-size:min(7px, 1.85vw); line-height:1.2; letter-spacing:0; white-space:nowrap; gap:6px; }
  .pixnav .navbtn.has-pix > svg, .pixnav .navbtn.has-pix > i{ display:none !important; }
  .pixnav .nav-pix{ width:28px; height:28px; image-rendering:pixelated; image-rendering:crisp-edges; filter:grayscale(1) brightness(.8); opacity:.75; transition:filter .2s ease, opacity .2s ease, transform .25s var(--ease-spring); }
  .pixnav .navbtn:active .nav-pix{ transform:scale(.9); }
  .pixnav .navbtn.active .nav-pix{ filter:drop-shadow(0 0 1px var(--amber)) drop-shadow(0 0 5px var(--amber)); opacity:1; }
  .pixnav .navbtn.active{ text-shadow:0 0 6px var(--amber); }
  </style>`);
  document.querySelectorAll('.navbar .navbtn').forEach(b => {
    const src = NAV_PIX[b.dataset.page];
    if (!src) return;
    const img = document.createElement('img');
    img.className = 'nav-pix'; img.src = src; img.alt = ''; img.setAttribute('aria-hidden', 'true');
    b.classList.add('has-pix');
    b.insertBefore(img, b.firstChild);
  });
});
