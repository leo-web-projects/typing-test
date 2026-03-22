import { userTextIndex } from "../../data/history-data.js"
import { history } from "../../data/history-data.js"

// Comparar el HTML y generar el texto al igual que en type.js
function test() {
  let generatedHTML = '';
  const currentText = history[userTextIndex].userText;
  const targetText = history[userTextIndex].text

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
    } else {
      generatedHTML += `<span class="not-done">${targetText[i]}</span>`;
    }
  }
  return generatedHTML;
}

document.querySelector('.go-back-button').addEventListener('click', () => {
  window.location.replace('history.html');
})

document.querySelector('.user-text').innerHTML = test();