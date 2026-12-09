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
  '3.1': { id: 'hSPRIauj8lU', at: '2026-12-18T22:00:00Z' },
  '3.2': { id: 'YzaFS0AB-9k', at: '2026-12-19T22:00:00Z' },
  '3.3': { id: 'vSioRNZz3aM', at: '2026-12-20T22:00:00Z' },
  '3.4': { id: '-FWyZ4z4nb0', at: '2026-12-21T22:00:00Z' },
  '4.1': { id: 'fsLbx23S5Zg', at: '2026-12-22T22:00:00Z' },
  '4.2': { id: 'IUWwjaSC5nw', at: '2026-12-23T22:00:00Z' },
  '4.3': { id: 'f7daTvihl7k', at: '2026-12-24T22:00:00Z' },
  '4.4': { id: 'l5aZ0J-uWsY', at: '2026-12-25T22:00:00Z' },
  '5.1': { id: '7pwPPVNXZXE', at: '2026-12-26T22:00:00Z' },
  '5.2': { id: 'TsKZBo1_yS8', at: '2026-12-27T22:00:00Z' },
  '5.3': { id: 'jvuwSywflNM', at: '2026-12-28T22:00:00Z' },
  '5.4': { id: 'XRZEVL9Z6Ek', at: '2026-12-29T22:00:00Z' },
  '6.1': { id: 'PVftxj5jeTA', at: '2026-12-30T22:00:00Z' },
  '6.2': { id: 'aEfsLKua_uc', at: '2026-12-31T22:00:00Z' },
  '6.3': { id: 'mFsbtsTog1Q', at: '2027-01-01T22:00:00Z' },
  '6.4': { id: 'CPSnjnFBa0o', at: '2027-01-02T22:00:00Z' },
  '7.1': { id: '7nFbYgfUlds', at: '2027-01-03T22:00:00Z' },
  '7.2': { id: '7eDV-6v8eSU', at: '2027-01-04T22:00:00Z' },
  '7.3': { id: 'y8xhooTLH1s', at: '2027-01-05T22:00:00Z' },
  '7.4': { id: 'DwLKoF324nk', at: '2027-01-06T22:00:00Z' },
  '8.1': { id: 'GCqerngtf28', at: '2027-01-07T22:00:00Z' },
  '8.2': { id: '8DE6MWuosZ4', at: '2027-01-08T22:00:00Z' },
  '8.3': { id: '1uLjLN_zCu0', at: '2027-01-09T22:00:00Z' },
  '8.4': { id: 'xel4pTagfrQ', at: '2027-01-10T22:00:00Z' },
  '9.1': { id: 'cJ3kctWO_hA', at: '2027-01-11T22:00:00Z' },
  '9.2': { id: '18ZE-84LlHc', at: '2027-01-12T22:00:00Z' },
  '9.3': { id: 'ZeLqIC6KMQo', at: '2027-01-13T22:00:00Z' },
  '9.4': { id: 'C5LVogG23_w', at: '2027-01-14T22:00:00Z' },
  '10.1': { id: 'z0jNUr0Al-o', at: '2027-01-15T22:00:00Z' },
  '10.2': { id: 'QyXhwqfS7MU', at: '2027-01-16T22:00:00Z' },
  '10.3': { id: '-NzR57FMNq0', at: '2027-01-17T22:00:00Z' },
  '10.4': { id: 'XSTcZyiqf-c', at: '2027-01-18T22:00:00Z' },
  '11.1': { id: 'xcEPgh2OZgY', at: '2027-01-19T22:00:00Z' },
  '11.2': { id: 'zsdCOBlef_8', at: '2027-01-20T22:00:00Z' },
  '11.3': { id: '-NZBOjHSXCU', at: '2027-01-21T22:00:00Z' },
  '11.4': { id: 'Yao7GQTbIvM', at: '2027-01-22T22:00:00Z' },
};
// Course intro video (Start Here), shown on Lesson 1's first slide and the Classroom Edition home.
window.AIO_INTRO_VIDEO = 'mzlV0lWqHr4';
window.aioVid = function (k) {
  var v = (window.AIO_LESSON_VIDEOS || {})[k];
  if (!v) return '';
  if (typeof v === 'string') return v;
  return (!v.at || Date.now() >= Date.parse(v.at)) ? v.id : '';
};
