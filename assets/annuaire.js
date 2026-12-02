/* Partage par wumi.fr/serveurs et wumi.fr/serveurs/profil */
const API_ANNUAIRE = 'https://serveurhp63114.tail284a6e.ts.net/api/annuaire';
const TAGS_L = {
  fr: { gaming: '🎮 Gaming', communaute: '👥 Communauté', chill: '🌙 Chill', entraide: '🤝 Entraide', anime: '🌸 Anime & manga', rp: '🎭 Jeu de rôle', art: '🎨 Art & création', dev: '💻 Dev & tech', musique: '🎵 Musique', etudes: '📚 Études', cinema: '🎬 Films & séries', sport: '⚽ Sport', vocal: '🎙️ Vocal' },
  en: { gaming: '🎮 Gaming', communaute: '👥 Community', chill: '🌙 Chill', entraide: '🤝 Help & support', anime: '🌸 Anime & manga', rp: '🎭 Roleplay', art: '🎨 Art & creative', dev: '💻 Dev & tech', musique: '🎵 Music', etudes: '📚 Study', cinema: '🎬 Movies & TV', sport: '⚽ Sports', vocal: '🎙️ Voice' },
};
const LANGUES_L = {
  fr: { fr: 'Français', en: 'Anglais', es: 'Espagnol', de: 'Allemand', it: 'Italien', pt: 'Portugais', multi: 'Plusieurs langues' },
  en: { fr: 'French', en: 'English', es: 'Spanish', de: 'German', it: 'Italian', pt: 'Portuguese', multi: 'Several languages' },
};
const ACT_L = { fr: ['Pas encore d\'activité', 'Calme', 'Calme', 'Actif', 'Très actif', 'Très actif'], en: ['No activity yet', 'Quiet', 'Quiet', 'Active', 'Very active', 'Very active'] };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nb = (n, l) => Number(n || 0).toLocaleString(l === 'fr' ? 'fr-FR' : 'en-US').replace(/ | /g, ' ');
const flammes = (a) => '<span class="flam" aria-hidden="true">' + [6, 10, 14, 18, 22].map((h, i) => '<i class="' + (i < a ? 'f' : '') + '" style="height:' + h + 'px"></i>').join('') + '</span>';
function ilya(ts, l) {
  if (!ts) return '';
  const m = Math.max(1, Math.round((Date.now() - ts) / 60000));
  const r = new Intl.RelativeTimeFormat(l === 'fr' ? 'fr' : 'en', { numeric: 'auto' });
  if (m < 60) return r.format(-m, 'minute');
  if (m < 1440) return r.format(-Math.round(m / 60), 'hour');
  return r.format(-Math.round(m / 1440), 'day');
}
function icone(s, taille) {
  if (s.icone) return '<img class="ico" src="' + esc(s.icone) + '" alt="" width="' + taille + '" height="' + taille + '" loading="lazy">';
  const mots = String(s.nom || '?').replace(/[^\p{L}\p{N} ]/gu, ' ').trim().split(/\s+/).filter(Boolean);
  return '<span class="ico ini">' + esc(((mots[0] || '?')[0] + ((mots[1] || '')[0] || '')).toUpperCase()) + '</span>';
}
function langueSite() {
  let l = 'en';
  try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('wumi-lang') || (/^fr/i.test(navigator.language) ? 'fr' : 'en'); } catch (e) {}
  return l === 'fr' ? 'fr' : 'en';
}
