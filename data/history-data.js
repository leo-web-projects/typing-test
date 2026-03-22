export let history = JSON.parse(localStorage.getItem('history')) || [];
export let userTextIndex = localStorage.getItem('userTextIndex') || 0;

// Generar el HTML
export function generateHistoryList () {
  const container = document.querySelector('.history-list-container');
  container.innerHTML = '';

  if (!history.length) {
    container.innerHTML = '<div class="empty-text">Empty</div>'
  }
  
  history.forEach((item, index) => {
    container.innerHTML += `
<div class="history-item">
  <div class="text" data-index="${index}">${item.text}</div>
  <div class="data-container">
    <div class="date-container">
      <div class="date-text">Date</div>
      <div class="date-value">${item.date}</div>
    </div>
    <div class="wpm-container">
      <div class="wpm-text">WPM</div>
      <div class="wpm-value">${Math.round(item.wpm)}</div>
    </div>
    <div class="accuracy-container">
      <div class="accuracy-text">Accuracy</div>
      <div class="accuracy-value">${item.accuracy}%</div>
    </div>
    <div class="character-container">
      <div class="character-text">Characters</div>
      <div class="character-value"><span class="right">${item.character[0]}</span>/<span class="wrong">${item.character[1]}</span></div>
    </div>
    <div class="delete-button-container">
      <button class="delete-button" data-index="${index}">Delete</button>
    </div>
  </div>
</div>
`
  })
}

// Calcular fecha y hora
function generateDate() {
  const date = new Date()
  const formatedDate = `${date.getDay()}/${date.getMonth()}/${date.getFullYear()}`

  let hour = date.getHours();
  let minute = date.getMinutes();
  if (hour < 10) {
    hour = `0${hour}`
  }
  if (minute < 10) {
    minute = `0${minute}`
  }

  const formatedHour = `${hour}:${minute}`

  return `${formatedDate} ${formatedHour}`
}

// Añadir item al historial
export function addHistoryItem(text, userText, wpm, accuracy, right, wrong) {
  history.push(
    {
      text: text,
      userText: userText,
      date: generateDate(),
      wpm: wpm,
      accuracy: accuracy,
      character: [right, wrong]
    }
  )

  localStorage.setItem('history', JSON.stringify(history));
}

// Remover item del historial
export function removeItem(index) {
  history.splice(Number(index), 1);
  generateHistoryList();

  document.querySelectorAll('.delete-button').forEach((button) => {
    button.addEventListener('click', () => {
      const index = button.dataset.index;
      removeItem(index);
    })
  })

  localStorage.setItem('history', JSON.stringify(history));
}

// Reiniciar historial
export function resetHistory() {
  history = [];
  generateHistoryList();
  localStorage.setItem('history', JSON.stringify(history));
}

export function updateUserTextIndex(index) {
  userTextIndex = index;
  localStorage.setItem('userTextIndex', userTextIndex);
}