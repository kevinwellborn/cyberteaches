// YouTube lesson videos for the AI Olympiad course, keyed "unit.lesson" (e.g. "2.3").
// Value: { id: 'YouTube id', at: 'publish time (ISO)' }. A video shows only after its publish time,
// so scheduled uploads appear on their day. Also used by the Classroom Edition (academy/aiolympiad).
window.AIO_LESSON_VIDEOS = {};
window.aioVid = function (k) {
  var v = (window.AIO_LESSON_VIDEOS || {})[k];
  if (!v) return '';
  if (typeof v === 'string') return v;
  return (!v.at || Date.now() >= Date.parse(v.at)) ? v.id : '';
};
