// YouTube lesson videos for the AI Olympiad course, keyed "unit.lesson" (e.g. "2.3").
// Value: { id: 'YouTube id', at: 'publish time (ISO)' }. A video shows only after its publish time,
// so scheduled uploads appear on their day. Also used by the Classroom Edition (academy/aiolympiad).
window.AIO_LESSON_VIDEOS = {
  '1.1': { id: '3ffeGVflj1M', at: '2026-12-10T22:00:00Z' },
  '1.2': { id: 'VNAED0PsfhU', at: '2026-12-11T22:00:00Z' },
  '1.3': { id: 'UycdPbi-QiQ', at: '2026-12-12T22:00:00Z' },
  '1.4': { id: 'vUmWhSkFf5E', at: '2026-12-13T22:00:00Z' },
  '2.1': { id: 'yztqARcEcus', at: '2026-12-14T22:00:00Z' },
  '2.2': { id: 'nuj4td5LgTE', at: '2026-12-15T22:00:00Z' },
  '2.3': { id: 'BoFBsP_Ap8k', at: '2026-12-16T22:00:00Z' },
  '2.4': { id: 'i5pEog6MW5g', at: '2026-12-17T22:00:00Z' },
};
window.aioVid = function (k) {
  var v = (window.AIO_LESSON_VIDEOS || {})[k];
  if (!v) return '';
  if (typeof v === 'string') return v;
  return (!v.at || Date.now() >= Date.parse(v.at)) ? v.id : '';
};
