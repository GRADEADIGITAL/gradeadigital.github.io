// Add your social media and website links below. Put each link inside " " and end with a comma.
// Example:  "https://www.facebook.com/yourpage",
const MY_SOCIAL = [
  "https://youtube.com/@IamAmalDas",   // YouTube
  "https://facebook.com/iamamaldas",   // Facebook
  "",                                  // Instagram
  "",                                  // X
  "https://ajkernews.in",              // Website
];

(function () {
  const box = document.getElementById('social');
  if (!box) return;
  // domains, Font Awesome icon, color, name (for screen readers)
  const ICONS = [
    [['facebook.com', 'fb.com', 'fb.watch'], 'facebook-f', '#1877f2', 'Facebook'],
    [['youtube.com', 'youtu.be'], 'youtube', '#ff0033', 'YouTube'],
    [['instagram.com'], 'instagram', '#e1306c', 'Instagram'],
    [['whatsapp.com', 'wa.me'], 'whatsapp', '#25d366', 'WhatsApp'],
    [['t.me', 'telegram.me'], 'telegram', '#29a9eb', 'Telegram'],
    [['x.com', 'twitter.com'], 'x-twitter', '#e7e9ea', 'X'],
    [['linkedin.com'], 'linkedin-in', '#0a66c2', 'LinkedIn'],
    [['threads.net', 'threads.com'], 'threads', '#e7e9ea', 'Threads'],
    [['github.com', 'github.io'], 'github', '#e7e9ea', 'GitHub']
  ];
  MY_SOCIAL.forEach(function (raw) {
    let url = (raw || '').trim();
    if (!url) return;
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
    let host;
    try { host = new URL(url).hostname.toLowerCase(); } catch (e) { return; }
    const hit = ICONS.find(i => i[0].some(d => host === d || host.endsWith('.' + d)));
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.setProperty('--c', hit ? hit[2] : '#ffb347');
    a.setAttribute('aria-label', hit ? hit[3] : host);
    a.innerHTML = '<i aria-hidden="true" class="' + (hit ? 'fa-brands fa-' + hit[1] : 'fa-solid fa-globe') + '"></i>';
    box.appendChild(a);
  });
})();
