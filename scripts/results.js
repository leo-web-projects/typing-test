export let pb = Number(localStorage.getItem('pb')) || 0;

const standardIcon = `
<div class="imgs-container">
  <img src="assets/images/icon-completed.svg" class="img1">
  <img src="assets/images/icon-completed.svg" class="img2">
  <img src="assets/images/icon-completed.svg" class="img3">
</div>
`;

const highScoreIcon = '<div><img src="assets/images/icon-new-pb.svg" class="highscore-icon"></div>';

const restartIcon = '<img src="assets/images/icon-restart.svg" class="invert-color">'

export function generateResultsHTML(wpm, accuracy, right, wrong) {
  let title, subtitle, icon, extraClass;
  if (pb === 0) {
    updatePb(wpm);
    title = 'Baseline Established!';
    subtitle = "You've set the bar. Now the real challenge begins-time to beat it.";
    icon = standardIcon;
    extraClass = 'standard-result';
    document.querySelector('.js-test-button').innerHTML = `Beat This Score${restartIcon}`;
  } else if (wpm <= pb) {
    title = 'Test Complete!';
    subtitle = 'Solid run. Keep pushing to beat your high score.';
    icon = standardIcon;
    extraClass = 'standard-result';
    document.querySelector('.js-test-button').innerHTML = `Go Again${restartIcon}`;
  } else {
    updatePb(wpm);
    title = 'High Score Smashed!';
    subtitle = "You're getting faster. That was incredible typing.";
    icon = highScoreIcon;
    extraClass = 'high-score-result';
    document.querySelector('.js-test-button').innerHTML = `Beat This Score${restartIcon}`;
  }

  let resultsHTML = 
`
  <div class="results-container ${extraClass}">
    ${icon}
    <div class="results-title">${title}</div>
    <div class="results-subtitle">${subtitle}</div>
  </div>

  <div class="stats-container">
    <div class="wpm-result-container result-container">
      <div class="wpm-result-text">WPM:</div>
      <div class="wpm-result-value">${Math.round(wpm)}</div>
    </div>
    <div class="accuracy-result-container result-container">
      <div class="accuracy-result-text">Accuracy:</div>
      <div class="accuracy-result-value">${accuracy}%</div>
    </div>
    <div class="characters-result-container result-container">
      <div class="characters-result-text">Characters</div>
      <div class="characters-result-value">
        <span class="characters-right">${right}</span>/<span class="characters-wrong">${wrong}</span>
      </div>
    </div>
  </div>
`
  return resultsHTML;
}

export function updatePb(value) {
  pb = Math.round(value);
  document.querySelector('.js-pb-value').innerHTML = `${pb} WPM`;
  localStorage.setItem('pb', pb);
}

export function showResults(wpm, accuracy, right, wrong) {
  document.querySelector('.type-data-container').innerHTML = `<div class="typed-text js-typed-text"></div>`;
  document.querySelector('.results-container').innerHTML = generateResultsHTML(wpm, accuracy, right, wrong);
  document.querySelector('.values-container').classList.add('hide');
  document.querySelector('.type-data-container').classList.remove('type-borders');

  document.querySelector('.js-test-button').classList.remove('test-button');
  document.querySelector('.js-test-button').classList.add('restart-button');
  document.querySelector('.js-pb-button').classList.remove('test-button');
  document.querySelector('.js-pb-button').classList.add('restart-button');
  document.querySelector('.restart-icon').classList.add('invert-color');
}

export function showType (wpm, accuracy, right, wrong) {
  document.querySelector('.type-data-container').innerHTML = `<div class="typed-text js-typed-text"></div>`;
  document.querySelector('.results-container').innerHTML = '';
  document.querySelector('.values-container').classList.remove('hide');
  document.querySelector('.type-data-container').classList.add('type-borders');

  document.querySelector('.js-test-button').classList.add('test-button');
  document.querySelector('.js-test-button').classList.remove('restart-button');
  document.querySelector('.js-pb-button').classList.add('test-button');
  document.querySelector('.js-pb-button').classList.remove('restart-button');
  document.querySelector('.restart-icon').classList.remove ('invert-color');
}