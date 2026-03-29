const navLinks = document.querySelector('.nav-links');
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});
const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('Name').value.trim();
  const email = document.getElementById('Email').value.trim();
  const password = document.getElementById('Password').value;
  if (!name || !email || !password) {
    alert('Butun xanalar doldurulmalidir!');
    return;
  }
  fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name,
      email,
      password
    })
  })
  .then(res => res.json())
  .then(data => {
    alert('Qeydiyyat ugurla tamamlandi!');
    registerForm.reset();
  })
  .catch(err => {
    console.error(err);
  });
});