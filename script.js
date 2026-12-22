const form = document.getElementById('reportForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(form);
  const location = String(data.get('location') || '').trim();
  const issue = String(data.get('issue') || '');
  if (!location || !issue) {
    message.textContent = 'Please enter a location and choose a concern.';
    return;
  }
  message.textContent = 'Demo report received in this browser. A real deployment needs a secure backend and database to send reports to officials.';
  form.reset();
});
