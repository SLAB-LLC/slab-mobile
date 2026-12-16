// ============ THE VAULT OPENS WHEN THE LAB IS DONE (company rookies) ============
// Alston, 2026-12-15: a rookie on a company earns the Vault by passing off every lesson in their Lab (video and
// quiz), not by reaching an XP total. "Every lesson" is what the company has put in: 'Coming soon' stand-ins
// don't count, and a lesson added later has to be passed too before the Vault opens again. Vets are not held to
// it, and neither are solo reps (Free reps have their own gate, Sales Basics; tools/game/basics.js). A company
// with no lessons in its Lab yet keeps the XP gate (features.vaultUnlockXp).
// The page checks audioUnlockXP in several places, so while the gate is closed it is raised out of reach, as the
// Basics gate does, and the lock screen and toasts say what's left instead of an XP count.
const LAB_VAULT_XP = 1e9;
const labVaultLessons = () => categories.flatMap(c => c.subs).filter(s => !s.soon);
const labVaultOn = () => !!(APP && !APP.me.solo && APP.labOpen && !isVet() && labVaultLessons().length);
const labVaultLeft = () => labVaultLessons().filter(s => s.status !== 'done').length;
const labVaultLocked = () => labVaultOn() && labVaultLeft() > 0;
const labVaultLine = () => { const n = labVaultLeft(); return `Pass ${n === 1 ? 'your last lesson' : `the ${n} lessons left`} in the Lab to open the Vault.`; };
// what a manager reads when picking Rookie for someone (team screen, invite sheet)
function vaultRookieNote(){
  if (APP && !APP.me.solo && APP.labOpen) return 'Lessons unlock in order. The Vault opens once they pass every lesson.';
  return `Lessons unlock in order. The Vault opens at ${APP ? APP.features.vaultUnlockXp : 500} XP.`;
}
if (APP && !APP.me.solo) appSafe('lab vault gate', () => {
  let was = labVaultLocked();
  const baseLocks = applyLockStates;
  applyLockStates = function(){
    const locked = labVaultLocked();
    audioUnlockXP = locked ? LAB_VAULT_XP : (isVet() ? 0 : APP.features.vaultUnlockXp);
    if (!locked && labVaultOn()) audioUnlockXP = 0;   // every lesson passed: open, whatever the XP
    baseLocks();
    if (locked) {
      const all = labVaultLessons().length, n = all - labVaultLeft();
      const bar = $('recordings-lock-bar'), label = $('recordings-lock-xp');
      if (bar) bar.style.width = Math.round(n / all * 100) + '%';
      if (label) label.textContent = `${n} / ${all} lessons passed`;
    }
    if (was && !locked) { showToast('Every lesson passed. The Vault is open', 'ph-lock-open'); try { applyVaultLock(); } catch (e) {} }
    was = locked;
  };
  const baseToast = showToast;
  showToast = function(text, icon){ return baseToast(labVaultLocked() && /The Vault opens at/.test(String(text)) ? labVaultLine() : text, icon); };
  // a lesson already paid for (a retake) gives no XP, so check again whenever a lesson or quiz closes
  document.addEventListener('click', () => { if (was) setTimeout(() => { try { if (!labVaultLocked()) applyLockStates(); } catch (e) {} }, 600); }, true);
  applyLockStates(); try { applyVaultLock(); } catch (e) {}
});
