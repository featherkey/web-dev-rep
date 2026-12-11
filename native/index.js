function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(pwd) {
  return pwd.length >= 6;
}

function showMsg(text, type = 'info') {
  const el = document.getElementById('msg');
  el.textContent = text;
  el.style.color = type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : '#333';
}

function setLoading(btn, isLoading) {
  btn.classList.toggle('loading', isLoading);
  btn.disabled = isLoading;
}
function shakeForm() {
  const card = document.querySelector('.card');
  card.classList.add('shake');
  setTimeout(() => card.classList.remove('shake'), 400);
}
function saveCreds(email, remember) {
  if (remember) localStorage.setItem('savedEmail', email);
  else localStorage.removeItem('savedEmail');
}
function loadCreds() {
  return localStorage.getItem('savedEmail') || '';
}

const checkCreds = (email, pwd) => email === 'secret@secret.ru' && pwd === 'secret';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const pwdInput = document.getElementById('password');
  const rememberInput = document.getElementById('remember');
  const submitBtn = document.getElementById('submitBtn');

  emailInput.value = loadCreds();
  if (emailInput.value) rememberInput.checked = true;

  let maxClickCount = 0;
  document.querySelectorAll('button[type="button"]').forEach(b => {
    b.addEventListener('click', () => {
        if (b.id === 'btnMax'){
            maxClickCount++
            if (maxClickCount >= 10) {
                showMsg('Здесь нет пасхалки', 'info')
                maxClickCount = 0
                return
            }
        }
        showMsg(`${b.textContent} будет, но потом когда-нибудь`, 'info')
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const pwd = pwdInput.value;

    if (!validateEmail(email)) { showMsg('Неверный email', 'error'); shakeForm(); return; }
    if (!validatePassword(pwd)) { showMsg('Пароль минимум 6 символов', 'error'); shakeForm(); return; }

    setLoading(submitBtn, true);
    setTimeout(() => {
        if (checkCreds(email, pwd)) {
            showMsg('Успешный вход!', 'success');
            saveCreds(email, rememberInput.checked);
          } else {
            showMsg('Неверный логин или пароль', 'error');
            shakeForm();
          }
          setLoading(submitBtn, false);
    }, 800);    
  });
});