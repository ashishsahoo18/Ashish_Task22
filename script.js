const chatButton = document.getElementById('chat-button');
const chatBox = document.getElementById('chat-box');

chatButton.addEventListener('click', () => {
  const isHidden = chatBox.classList.toggle('hidden');
  chatButton.setAttribute('aria-expanded', String(!isHidden));
});