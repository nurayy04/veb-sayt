// Navigation (menyu) linklərini seçirik
const navLinks = document.querySelector('.nav-links');

// Bütün <a> linklərini tapırıq və hərəsinə klik eventi əlavə edirik
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    // Linkə klik ediləndə menyunu bağlayırıq (open class-ı silinir)
    navLinks.classList.remove('open');
  });
});

// Qeydiyyat formunu seçirik
const registerForm = document.getElementById('registerForm');

// Form göndəriləndə işləyəcək funksiya
registerForm.addEventListener('submit', function (e) {

  // Səhifənin yenilənməsinin qarşısını alırıq
  e.preventDefault();

  // Inputlardan məlumatları götürürük və boşluqları silirik
  const name = document.getElementById('Name').value.trim();
  const email = document.getElementById('Email').value.trim();
  const password = document.getElementById('Password').value;

  // Əgər hər hansı xana boşdursa xəbərdarlıq göstəririk
  if (!name || !email || !password) {
    alert('Butun xanalar doldurulmalidir!');
    return;
  }

  // Serverə POST request göndəririk (qeydiyyat üçün)
  fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' // JSON formatında göndəririk
    },
    body: JSON.stringify({
      name,      // istifadəçi adı
      email,     // email
      password   // şifrə
    })
  })

  // Serverdən cavabı JSON formatında alırıq
  .then(res => res.json())

  // Uğurlu cavab gəlsə
  .then(data => {
    alert('Qeydiyyat ugurla tamamlandi!'); // mesaj göstəririk
    registerForm.reset(); // formu təmizləyirik
  })

  // Əgər xəta baş verərsə
  .catch(err => {
    console.error(err); // konsolda göstəririk
  });
});
