const form = document.getElementById('forma')
const name = document.getElementById('name')
const surname = document.getElementById('surname')
const email = document.getElementById('email')
const password = document.getElementById('password')
const password2 = document.getElementById('re-password') 
const message = document.getElementById('message') 
const errorElement = document.getElementById('error')

const name_error = document.getElementById('name-error')
const surname_error = document.getElementById('surname-error')
const email_error = document.getElementById('email-error')
const password_error = document.getElementById('password-error')
const re_password_error = document.getElementById('re-password-error')
const text_error = document.getElementById('text-error')


form.addEventListener('submit', (e) => {
  var email_check = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
  var password_check = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@.#$!%*?&]{6,15}$/;
  // var password_check = /[A-Z]/;
  let messages = []
  if (name.value === '' || name.value === null) {
    e.preventDefault();
    name_error.innerHTML = "Potrebno je da unesete ime!";
  }

  if (surname.value === '' || surname.value === null) {
    e.preventDefault();
    surname_error.innerHTML = "Potrebno je da unesete prezime!";
  }

  if (!email.value.match(email_check)) {
    e.preventDefault();
    email_error.innerHTML = "E-mejl adresa nije ispravna!";
  }

  if (!password.value.match(password_check)) {
    e.preventDefault();
    password_error.innerHTML = "Lozinka nije ispravno uneta!";
  }

  if (!password2.value.match(password_check)) {
    e.preventDefault();
    re_password_error.innerHTML = "Lozinka nije ispravno uneta!";
  }

  if (password.value != password2.value) {
    e.preventDefault();
    re_password_error.innerHTML = "Ponovljena lozinka nije ispravno uneta!";
  }

  if (message.value === '' || message.value == null || message.length < 1) {
    e.preventDefault();
    text_error.innerHTML = "Poruka nije ispravno uneta!";
  }
});