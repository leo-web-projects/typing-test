import { generateHistoryList, removeItem, resetHistory, userTextIndex, updateUserTextIndex } from "../../data/history-data.js";

document.querySelector('.go-back-button').addEventListener('click', () => {
  document.querySelector('.go-back-button').blur();
  window.location.replace('typing.html');
})

document.body.addEventListener('keydown', (event) => {
  if (event.key === ' ' || event.key === 'Enter') {
    window.location.replace('typing.html');
  }
})

generateHistoryList();

document.querySelectorAll('.delete-button').forEach((button) => {
  button.addEventListener('click', () => {
    const index = button.dataset.index;
    removeItem(index);
  })
})

document.querySelectorAll('.text').forEach((text) => {
  text.addEventListener('click', () => {
    const index = Number(text.dataset.index);
    updateUserTextIndex(index);
    window.location.replace('text.html')
  })
})

document.querySelector('.reset-history-button').addEventListener('click', () => {
  resetHistory();
})

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    resetHistory();
  }
})