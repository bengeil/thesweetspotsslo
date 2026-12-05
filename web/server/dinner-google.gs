const FORM_ID = '1EDFnty34qhZEcR8bK2QkNgQt_6rn8RFcY40fjYWd2NY';
const RSVP_ORIGINS = ['http://localhost:3000', 'https://bengeil.github.io'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function doGet(event) {
  const requestId = event.parameter.requestId;
  if (!UUID.test(requestId)) return HtmlService.createHtmlOutput('RSVP bridge');

  return HtmlService.createHtmlOutput(`<!doctype html><html><body><script>
    const requestId = ${JSON.stringify(requestId)};
    const allowedOrigins = ${JSON.stringify(RSVP_ORIGINS)};
    window.addEventListener('message', function(event) {
      if (event.source !== window.top || !allowedOrigins.includes(event.origin)) return;
      const data = event.data;
      if (!data || data.type !== 'dinner-rsvp' || data.requestId !== requestId) return;
      function reply(ok) {
        event.source.postMessage({type: 'dinner-result', requestId, ok}, event.origin);
      }
      google.script.run.withSuccessHandler(reply)
        .withFailureHandler(function() { reply(false); })
        .saveRsvp(data.payload);
    });
    for (const origin of allowedOrigins) {
      window.top.postMessage({type: 'dinner-ready', requestId}, origin);
    }
  </script></body></html>`).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function saveRsvp(data) {
  if (!data || typeof data.id !== 'string' || !UUID.test(data.id) ||
      typeof data.name !== 'string' || !data.name.trim() || data.name.length > 100 ||
      !['yes', 'no'].includes(data.answer) || typeof data.plusOne !== 'boolean' ||
      (data.answer === 'yes' && !['yes', 'no'].includes(data.bringDish))) {
    throw new Error('Invalid RSVP');
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props = PropertiesService.getScriptProperties();
    const answers = [data.name.trim(), data.answer, data.plusOne, data.bringDish];
    const fingerprint = Utilities.base64EncodeWebSafe(Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256, JSON.stringify(answers)));
    const key = 'rsvp:' + data.id;
    const previous = props.getProperty(key);
    if (previous === fingerprint) return true;
    if (previous) throw new Error('This RSVP has already been submitted.');

    const form = FormApp.openById(FORM_ID);
    if (!form.isAcceptingResponses()) throw new Error('RSVPs are closed.');
    const items = form.getItems();
    function item(title) {
      const matches = items.filter(function(candidate) { return candidate.getTitle() === title; });
      if (matches.length !== 1) throw new Error('Missing form question: ' + title);
      return matches[0];
    }
    const response = form.createResponse();
    const name = item('Your name').asTextItem();
    const attendance = item('Will you join us?').asMultipleChoiceItem();
    response.withItemResponse(name.createResponse(answers[0]));
    response.withItemResponse(attendance.createResponse(data.answer === 'yes' ? 'Yes' : 'No'));
    if (data.answer === 'yes') {
      const plusOne = item('Will you be bringing a plus one?').asMultipleChoiceItem();
      const dish = item('Can you bring a dish?').asMultipleChoiceItem();
      response.withItemResponse(plusOne.createResponse(data.plusOne ? 'Yes' : 'No'));
      response.withItemResponse(dish.createResponse(data.bringDish === 'yes' ? 'Yes' : 'No'));
    }
    response.submit();
    props.setProperty(key, fingerprint);
    return true;
  } finally {
    lock.releaseLock();
  }
}
