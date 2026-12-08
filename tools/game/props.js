// ============ PROPS ============
// The flex card's "Give props" button, saved for real (slabtech sql/rep-props-migration.sql). The demo only
// bumped the number on the giver's own screen; here the tap goes to the app (give_props), which saves it and
// pings the website to push the rep who got it. Counts come from the server (src/game/boot.ts loadLeaders),
// so they show on both phones and reset each month. A rep from another company (the global board) has no id.
if (APP) {
  const prBaseOpenFlex = openFlexCard;
  openFlexCard = function(rep){
    prBaseOpenFlex(rep);
    const wrap = $('fx-wrap');
    if (!wrap || !rep || rep.you) return;
    let busy = false;
    // capture on the card, so the demo's own click handler (which only changes this screen) never runs
    wrap.addEventListener('click', (e) => {
      const pb = e.target.closest && e.target.closest('#fx-props');
      if (!pb) return;
      e.stopPropagation();
      if (busy) return;
      if (!rep.id) { haptic('wrong'); showToast('Props go to reps on your own team.', 'ph-warning'); return; }
      const show = () => {
        pb.classList.toggle('sent', !!rep.propped);
        pb.querySelector('span').textContent = rep.propped ? 'Props sent' : 'Give props';
        pb.querySelector('b').textContent = rep.props || 0;
      };
      const was = { propped: !!rep.propped, props: rep.props || 0 };
      // show it straight away; the server's count replaces it, and a failure puts it back
      rep.propped = !was.propped; rep.props = Math.max(0, was.props + (rep.propped ? 1 : -1));
      haptic(rep.propped ? 'success' : 'tap');
      if (rep.propped) {
        const pop = document.createElement('span'); pop.className = 'fx-pop num'; pop.textContent = '+1';
        pb.appendChild(pop); setTimeout(() => pop.remove(), 900);
      }
      show();
      busy = true;
      appCall('props', { to: rep.id, on: rep.propped }).then(r => {
        if (r && typeof r.props === 'number') { rep.props = r.props; rep.propped = !!r.propped; show(); }
        if (rep.propped) showToast(`Props sent to ${rep.name.split(' ')[0]}.`, 'ph-fire');
      }).catch(err => {
        rep.propped = was.propped; rep.props = was.props; show();
        haptic('wrong');
        showToast((err && err.message) || "Couldn't send props. Try again.", 'ph-warning');
      }).finally(() => { busy = false; });
    }, true);
  };
}
