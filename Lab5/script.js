const FORM_ROWS = [1, 2, 4, 6, 8];

const FIELDS = {
  1: {
    label: 'ПІБ',
    placeholder: 'Потеряйко Є.В.',
    hint: 'ТТТТТТ Т.Т. (напр. Потеряйко Є.В.)',
    regex: /^[А-ЯІЇЄҐ][А-ЯІЇЄҐа-яіїєґ'’ʼ-]+\s[А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/
  },
  2: {
    label: 'Варіант',
    placeholder: '42',
    hint: 'ЧЧ (1–3 цифри, напр. 42 або 142)',
    regex: /^\d{1,3}$/
  },
  4: {
    label: 'Телефон',
    placeholder: '+38(067)-514-29-83',
    hint: '(ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ або +38(ЧЧЧ)-ЧЧЧ-ЧЧ-ЧЧ',
    regex: /^(?:\+38)?\(\d{3}\)-\d{3}-\d{2}-\d{2}$/
  },
  6: {
    label: 'Факультет',
    placeholder: 'ФІОТ',
    hint: 'ТТТТ (рівно 4 літери, напр. ФІОТ)',
    regex: /^[A-Za-zА-ЯІЇЄҐа-яіїєґ]{4}$/
  },
  8: {
    label: 'Адреса',
    placeholder: 'м. Київ',
    hint: 'м. Назва міста (напр. м. Київ)',
    regex: /^м\.\s[А-ЯІЇЄҐ][А-ЯІЇЄҐа-яіїєґ'’ʼ-]*(?:\s[А-ЯІЇЄҐа-яіїєґ'’ʼ-]+)*$/
  }
};

const formBody = document.getElementById('formBody');
const regForm = document.getElementById('regForm');
const formStatus = document.getElementById('formStatus');
const dialog = document.getElementById('resultDialog');

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, function (ch) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch];
  });
}

function buildForm() {
  FORM_ROWS.forEach(function (id) {
    const field = FIELDS[id];
    const tr = document.createElement('tr');
    tr.dataset.id = id;
    tr.innerHTML =
      `<td class="num">${id}</td>` +
      `<td class="label"><label for="f${id}">${field.label}</label></td>` +
      `<td><input type="text" id="f${id}" placeholder="${field.placeholder}" autocomplete="off">` +
      `<div class="msg"></div></td>`;
    formBody.appendChild(tr);
  });
}

function clearErrors() {
  formBody.querySelectorAll('tr').forEach(function (tr) {
    tr.classList.remove('error');
    tr.querySelector('.msg').textContent = '';
  });
}

function renderRows(items) {
  return items.map(function (item) {
    return `<tr><td>${item.id}</td><td><b>${escapeHtml(item.label)}</b></td><td>${escapeHtml(item.value)}</td></tr>`;
  }).join('');
}

function showResult(items) {
  const popup = window.open('', 'resultWindow', 'width=520,height=420,resizable=yes,scrollbars=yes');
  if (popup) {
    popup.document.open();
    popup.document.write(
      '<!DOCTYPE html><html lang="uk"><head><meta charset="UTF-8"><title>Введена інформація</title>' +
      '<style>body{font-family:system-ui,sans-serif;margin:20px;color:#17212b;background:#f0f4f8}' +
      'h2{margin-top:0}table{border-collapse:collapse;width:100%;background:#fff}' +
      'td{border:1px solid #cbd5e1;padding:8px 10px}' +
      'td:first-child{width:40px;text-align:center;color:#5d6874}td:nth-child(2){width:140px}</style></head>' +
      '<body><h2>Введена інформація</h2><table>' + renderRows(items) + '</table></body></html>'
    );
    popup.document.close();
    popup.focus();
  } else {
    document.getElementById('dialogContent').innerHTML = '<table>' + renderRows(items) + '</table>';
    dialog.showModal();
  }
}

regForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const items = [];
  let errors = 0;
  let firstInvalid = null;

  formBody.querySelectorAll('tr').forEach(function (tr) {
    const id = tr.dataset.id;
    const field = FIELDS[id];
    const input = tr.querySelector('input');
    const value = input.value.trim();
    const isValid = field.regex.test(value);

    tr.classList.toggle('error', !isValid);
    tr.querySelector('.msg').textContent = isValid ? '' : 'Невірний формат. Очікується: ' + field.hint;

    if (!isValid) {
      errors++;
      if (!firstInvalid) {
        firstInvalid = input;
      }
    }

    items.push({ id: id, label: field.label, value: value });
  });

  if (errors > 0) {
    formStatus.textContent = `Помилок: ${errors}. Виправте виділені рядки.`;
    formStatus.className = 'bad';
    firstInvalid.focus();
  } else {
    formStatus.textContent = 'Усі дані введено правильно.';
    formStatus.className = 'good';
    showResult(items);
  }
});

formBody.addEventListener('input', function (event) {
  const tr = event.target.closest('tr');
  if (tr) {
    tr.classList.remove('error');
    tr.querySelector('.msg').textContent = '';
  }
});

regForm.addEventListener('reset', function () {
  clearErrors();
  formStatus.textContent = '';
  formStatus.className = '';
});

document.getElementById('closeDialog').addEventListener('click', function () {
  dialog.close();
});

buildForm();

const GRID_SIZE = 6;
const TARGET_CELL = 34;
const TARGET_ROW = Math.floor((TARGET_CELL - 1) / GRID_SIZE);
const TARGET_COL = (TARGET_CELL - 1) % GRID_SIZE;

const grid = document.getElementById('grid');
const gridInfo = document.getElementById('gridInfo');
const colorPicker = document.getElementById('colorPicker');
const cells = [];

['#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#2563eb', '#8b5cf6', '#334155']
  .forEach(function (color) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.backgroundColor = color;
    btn.title = color;
    btn.addEventListener('click', function () {
      colorPicker.value = color;
    });
    document.getElementById('swatches').appendChild(btn);
  });

function getContrastColor(hex) {
  const num = parseInt(hex.slice(1), 16);
  const r = num >> 16;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? '#111827' : '#ffffff';
}

function getRandomColor() {
  return '#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
}

function paintCells(list, color) {
  const textColor = getContrastColor(color);
  list.forEach(function (td) {
    td.style.backgroundColor = color;
    td.style.color = textColor;
  });
}

function getTargetColumnCells() {
  const result = [];
  for (let i = 0; i < GRID_SIZE; i++) {
    result.push(cells[i][TARGET_COL]);
  }
  return result;
}

function buildGrid() {
  for (let i = 0; i < GRID_SIZE; i++) {
    const tr = grid.insertRow();
    cells[i] = [];
    for (let j = 0; j < GRID_SIZE; j++) {
      const td = tr.insertCell();
      td.textContent = i * GRID_SIZE + j + 1;
      cells[i][j] = td;
    }
  }

  const target = cells[TARGET_ROW][TARGET_COL];
  target.classList.add('target');

  target.addEventListener('mouseenter', function () {
    paintCells([target], getRandomColor());
  });

  target.addEventListener('click', function () {
    paintCells([target], colorPicker.value);
  });

  target.addEventListener('dblclick', function () {
    paintCells(getTargetColumnCells(), colorPicker.value);
  });

  gridInfo.textContent =
    `Активна клітинка: №${TARGET_CELL} (рядок ${TARGET_ROW + 1}, стовпець ${TARGET_COL + 1}). ` +
    'Наведення — випадковий колір, клік — колір із палітри, подвійний клік — зафарбування відповідного стовпця.';
}

document.getElementById('resetGrid').addEventListener('click', function () {
  cells.flat().forEach(function (td) {
    td.style.backgroundColor = '';
    td.style.color = '';
  });
});

buildGrid();