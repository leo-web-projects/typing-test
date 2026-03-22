export let testDifficulty = localStorage.getItem('difficulty') || 'easy';
export let testMode = localStorage.getItem('mode') || 'timed';

export function setInitialValues() {
  updateDifficultySelect(testDifficulty);
  updateDifficultyButton(testDifficulty);
  updateModeSelect(testMode);
  updateModeButton(testMode);
}

export function updateTimerValue(mode) {
  if (mode === 'timed') {
    document.querySelector('.time-value').innerHTML = '1:00';
  } else {
    document.querySelector('.time-value').innerHTML = '0:00';
  }
}

export function updateDifficultySelect(difficulty) {
  document.querySelector('.js-difficulty-select').value = difficulty;
}

export function updateDifficultyButton(difficulty) {
  document.querySelectorAll('.js-difficulty-button').forEach((button) => {
    if (button.dataset.difficulty === difficulty) {
      button.classList.add('selected-button');
    } else {
      button.classList.remove('selected-button');
    }
  })
}

export function updateModeSelect(mode) {
  document.querySelector('.js-mode-select').value = mode;
}

export function updateModeButton(mode) {
  document.querySelectorAll('.js-mode-button').forEach((button) => {
    if (button.dataset.mode === mode) {
      button.classList.add('selected-button');
    } else {
      button.classList.remove('selected-button');
    }
  })
}

export function updateTestDifficulty(difficulty) {
  testDifficulty = difficulty;
  localStorage.setItem('difficulty', difficulty);
}

export function updateTestMode(mode) {
  testMode = mode;
  localStorage.setItem('mode', mode);
}

