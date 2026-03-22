import {testMode,
  testDifficulty,
  setInitialValues,
  updateDifficultySelect,
  updateDifficultyButton,
  updateModeSelect,
  updateModeButton,
  updateTestDifficulty,
  updateTestMode,
  updateTimerValue
} from "./header.js"
import { jsonData } from "../data/data.js";
import { pb, updatePb, showResults, showType } from "./results.js";
import { history, addHistoryItem } from "../data/history-data.js";

let targetText = '';
let currentText = '';
let generatedHTML = '';

let testState = "not-started";

let right = 0;
let wrong = 0;

setTimeout(generateText(testDifficulty), 200);


// Generar el texto
function generateText(testDifficulty) {
  const randomValue = Math.round(Math.random() * 10);
  targetText = jsonData[testDifficulty][randomValue].text;
  document.querySelector('.js-typed-text').innerHTML = targetText;
}


// Reiniciar el test
function resetTest() {
  generateText(testDifficulty);
  currentText = '';
  generatedHTML = '';
  testState = "not-started";
  right = 0;
  wrong = 0;
  document.querySelector('.js-typed-text').innerHTML = targetText;
  document.querySelector('.js-test-button').innerHTML = 'Start'

  document.querySelector('.wpm-value').innerHTML = 0;
  document.querySelector('.accuracy-value').innerHTML = '100%';
  document.querySelector('.time-value').innerHTML = '1:00';
}


// Detectar inputs y comparar el texto
function type(event) {
  const typedText = document.querySelector('.js-typed-text')
  
  if (event.key.length === 1) {
    currentText += event.key;
  } else if (event.key === 'Backspace') {
    document.addEventListener('keydown', (event) => {
      event.preventDefault();
    });
    currentText = currentText.slice(0, currentText.length - 1);
  }

  generatedHTML = '';

  const cursorPosition = currentText.length - 1;
  if (currentText[cursorPosition] === targetText[cursorPosition]) {
    right++;
  } else {
    wrong++;
  }

  for (let i = 0; i < targetText.length; i++) {
    if (i < currentText.length) {
      if (currentText[i] === targetText[i]) {
        generatedHTML += `<span class="right">${currentText[i]}</span>`;
      } else {
        if (currentText[i] === ' ') {
          generatedHTML += `<span class="wrong">_</span>`;
        } else {
          generatedHTML += `<span class="wrong">${currentText[i]}</span>`;
        }
      }
    } else if (i == currentText.length) {
      generatedHTML += `<span class="cursor">${targetText[i]}</span>`;
    } else {
      generatedHTML += `<span class="not-done">${targetText[i]}</span>`;
    }
  }

  typedText.innerHTML = generatedHTML;

  if (currentText.length === targetText.length) {
    document.body.removeEventListener('keydown', type);
    clearTimeout(typeTimeout);
    clearInterval(typeInterval);
    testState = 'finished';
    showResults(wpm, accuracy, right, wrong);
    addHistoryItem(targetText, currentText, wpm, accuracy, right, wrong);
  }
}


// Actualizar estadísticas en tiempo real
export let wpm, accuracy;
function calculateStats() {
  // Comprobar la cantidad de palabras basándose en el texto original
  const originalTextSplited = targetText.substring(0, currentText.length);
  const wordsTyped = originalTextSplited.split(' ').length - 1;
  const time = (Date.now() - startingTime) / 1000;
  wpm = wordsTyped / time * 60;

  document.querySelector('.wpm-value').innerHTML = Math.round(wpm);

  // Calcular accuracy
  accuracy = right / (right + wrong) * 100;
  accuracy = Math.round(accuracy * 100) / 100;

  if (accuracy) {
    document.querySelector('.accuracy-value').innerHTML = `${accuracy}%`;
  }
  else if (currentText.length === 0) {
    document.querySelector('.accuracy-value').innerHTML = '100%';
  } else {
    document.querySelector('.accuracy-value').innerHTML = '0%';
  }
}

// Actualizar el timer (modo timed)
function updateTimer() {
  timeLeft--;
  if (timeLeft >= 10) {
    document.querySelector('.time-value').innerHTML = `0:${timeLeft}`;
  } else {
    document.querySelector('.time-value').innerHTML = `0:0${timeLeft}`;
  }
}

// Actualizar el cronómetro (modo passage)
function updateChronometer () {
  timeTranscurred++;
  const minutes = Math.floor(timeTranscurred / 60)
  const seconds = timeTranscurred - (minutes * 60)

  if (seconds >= 10) {
    document.querySelector('.time-value').innerHTML = `${minutes}:${seconds}`;
  } else {
    document.querySelector('.time-value').innerHTML = `${minutes}:0${seconds}`;
  }
}


// Main loop
let startingTime, typeEventListener, typeInterval, typeTimeout, timeLeft, timeTranscurred;
function startTest () {
  if (testState === 'not-started') {
    testState = 'started';
    document.querySelector('.js-test-button').innerHTML = `Reset test<img src="assets/images/icon-restart.svg" class="restart-icon">`;
    typeEventListener = document.body.addEventListener('keydown', type);
    testButton.blur();

    if (testMode === 'timed') {
      startingTime = Date.now();
      timeLeft = 60;
      typeInterval = setInterval(() => {
        calculateStats();
        updateTimer();
      }, 1000);

      typeTimeout = setTimeout(() => {
        clearInterval(typeInterval);
        resetTest();
        document.body.removeEventListener('keydown', type);
        testButton.blur();
        showResults(wpm, accuracy, right, wrong);
        testState = 'finished';
      }, 60000)
    } else {
      startingTime = Date.now();
      timeTranscurred = 0;
      typeInterval = setInterval(() => {
        calculateStats();
        updateChronometer();
      }, 1000);
    }

  } else if (testState === 'started') {
    clearInterval(typeInterval);
    resetTest();
    document.body.removeEventListener('keydown', type);
    testButton.blur();
  } else if (testState === 'finished') {
    testState = 'not-started';
    showType(wpm, accuracy, right, wrong);
    resetTest();
    generateText(testDifficulty);
    testButton.blur();

    updateDifficultySelect(testDifficulty);
    updateDifficultyButton(testDifficulty);
    updateModeSelect(testMode);
    updateModeButton(testMode);
    updateTimerValue(testMode);
  }
}


// Añadir event listeners al botón, el espacio y al enter
const testButton = document.querySelector('.js-test-button');
testButton.addEventListener('click', startTest);

document.body.addEventListener('keydown', (event) => {
  if ((event.key === ' ' || event.key === 'Enter') && (testState === 'finished' || testState === 'not-started')) {
    startTest();
  }
})

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && testState === 'started') {
    clearInterval(typeInterval);
    resetTest();
    document.body.removeEventListener('keydown', type);
    testButton.blur();
  }
})

// Results
updatePb(pb);

// Header
setInitialValues();

// Actualizar los botones de dificultad
document.querySelectorAll('.js-difficulty-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (testState === 'not-started') {
      const difficulty = button.dataset.difficulty;
      updateDifficultyButton(difficulty);
      updateDifficultySelect(difficulty);
      updateTestDifficulty(difficulty);
      generateText(testDifficulty);
    }
  })
})

// Actualizar el selector de dificultad
document.querySelector('.js-difficulty-select').addEventListener("change", (select) => {
  if (testState === 'not-started') {
    const difficulty = document.querySelector('.js-difficulty-select').value;
    updateDifficultyButton(difficulty);
    updateTestDifficulty(difficulty);
    generateText(testDifficulty);
  }
})

// Actualizar los botones de modo
document.querySelectorAll('.js-mode-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (testState === 'not-started') {
      const mode = button.dataset.mode;
      updateModeButton(mode);
      updateModeSelect(mode);
      updateTestMode(mode);
      generateText(testDifficulty);
      updateTimerValue(testMode);
    }
  })
})

// Actualizar el selector de modo
document.querySelector('.js-mode-select').addEventListener("change", (select) => {
  if (testState === 'not-started') {
    const mode = document.querySelector('.js-mode-select').value;
    updateModeButton(mode);
    updateTestMode(mode);
    generateText(testDifficulty);
    updateTimerValue();
  }
})

// Botón para reiniciar el valor de PB
document.querySelector('.js-pb-button'). addEventListener('click', () => {
  updatePb(0);
})

// Botón de controles
document.querySelector('.controls-button').addEventListener('click', () => {
  window.location.replace('controls.html');
})

// Botón de historial
document.querySelector('.history-button').addEventListener('click', () => {
  window.location.replace('history.html');
})

// Acceder a controles con la tecla c
document.body.addEventListener('keydown', (event) => {
  if (event.key === 'c' && testState === 'not-started') {
    window.location.replace('controls.html');
  }
  if (event.key === 'h' && testState === 'not-started') {
    window.location.replace('history.html');
  }
})

/* 
Evitar que el texto se mueva al hacer click en un botón
*Hacer lo mismo para el header
*/
document.querySelectorAll('.header-button').forEach((headerButton) => {
  headerButton.addEventListener('pointerdown', () => {
    let style = document.querySelector('.type-data-container').style;
    style.marginTop = '7px';
  })
})

document.querySelectorAll('.header-button').forEach((headerButton) => {
  headerButton.addEventListener('pointerup', () => {
    let style = document.querySelector('.type-data-container').style
    style.marginTop = '15px';
  })
})