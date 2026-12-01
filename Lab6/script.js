const API_URL = 'https://randomuser.me/api/';

const ROWS = [
  { n: 5, key: 'country' },
  { n: 3, key: 'cell' },
  { n: 4, key: 'city' },
  { n: 1, key: 'picture' },
  { n: 6, key: 'postcode' }
];

const photo = document.getElementById('photo');
const info = document.getElementById('info');
const statusEl = document.getElementById('status');
const reloadBtn = document.getElementById('reload');

function pickFields(user) {
  return {
    country: user.location.country,
    cell: user.cell,
    city: user.location.city,
    picture: user.picture.large,
    postcode: String(user.location.postcode)
  };
}

function setStatus(text, state) {
  statusEl.textContent = text;
  statusEl.className = state || '';
}

function render(data) {
  photo.src = data.picture;
  info.textContent = '';

  ROWS.forEach(function (row) {
    const tr = info.insertRow();
    const numCell = tr.insertCell();
    const keyCell = tr.insertCell();
    const valCell = tr.insertCell();

    numCell.textContent = row.n;
    numCell.className = 'num';

    keyCell.textContent = row.key;
    keyCell.className = 'key';

    valCell.textContent = data[row.key];
  });
}

function loadUser() {
  reloadBtn.disabled = true;
  setStatus('Завантаження…', '');

  return fetch(API_URL)
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Сервер відповів зі статусом ' + response.status);
      }
      return response.json();
    })
    .then(function (json) {
      if (!json.results || !json.results.length) {
        throw new Error('У відповіді немає даних');
      }
      const data = pickFields(json.results[0]);
      render(data);
      setStatus('Дані успішно отримано', 'success');
    })
    .catch(function (error) {
      setStatus('Помилка: ' + error.message, 'error');
    })
    .finally(function () {
      reloadBtn.disabled = false;
    });
}

reloadBtn.addEventListener('click', loadUser);
loadUser();