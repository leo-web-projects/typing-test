const button = document.querySelector('.go-back-button');

button.addEventListener('click', () => {
  window.location.replace('typing.html');
})

document.body.addEventListener('keydown', (event) => {
  if (event.key === ' ' || event.key === 'Enter') {
    window.location.replace('typing.html');
  }
})
