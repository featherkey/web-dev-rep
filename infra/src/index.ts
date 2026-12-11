interface Credentials {
  email: string;
  password: string;
}

interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
}

const CREDENTIALS: Credentials = {
  email: 'secret@secret.ru',
  password: 'secret',
};

export function validateEmail(email: string): ValidationResult {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, errorMessage: 'Неверный email' };
  }
  return { isValid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (password.length < 6) {
    return { isValid: false, errorMessage: 'Пароль минимум 6 символов' };
  }
  return { isValid: true };
}

function showMsg(text: string, type: 'error' | 'success' | 'info' = 'info'): void {
  const el = document.getElementById('msg');
  if (!el) return;
  el.textContent = text;
  el.style.color = type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : '#333';
}

function setLoading(btn: HTMLButtonElement, isLoading: boolean): void {
  btn.classList.toggle('loading', isLoading);
  btn.disabled = isLoading;
}

function shakeForm(): void {
  const card = document.querySelector('.card');
  if (!card) return;
  card.classList.add('shake');
  setTimeout(() => card.classList.remove('shake'), 400);
}

export function saveCreds(email: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem('savedEmail', email);
  } else {
    localStorage.removeItem('savedEmail');
  }
}

export function loadCreds(): string {
  return localStorage.getItem('savedEmail') || '';
}

export const checkCreds = (email: string, password: string): boolean =>
  email === CREDENTIALS.email && password === CREDENTIALS.password;

document.addEventListener('DOMContentLoaded', (): void => {
  const form = document.getElementById('loginForm') as HTMLFormElement;
  const emailInput = document.getElementById('email') as HTMLInputElement;
  const pwdInput = document.getElementById('password') as HTMLInputElement;
  const rememberInput = document.getElementById('remember') as HTMLInputElement;
  const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement;

  emailInput.value = loadCreds();
  if (emailInput.value) {
    rememberInput.checked = true;
  }

  let maxClickCount = 0;
  document.querySelectorAll<HTMLButtonElement>('button[type="button"]').forEach((b): void => {
    b.addEventListener('click', (): void => {
      if (b.id === 'btnMax') {
        maxClickCount++;
        if (maxClickCount >= 10) {
          showMsg('Здесь нет пасхалки', 'info');
          maxClickCount = 0;
          return;
        }
      }
      showMsg(`${b.textContent} будет, но потом когда-нибудь`, 'info');
    });
  });

  form.addEventListener('submit', (e: SubmitEvent): void => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const pwd = pwdInput.value;

    const emailValidation = validateEmail(email);
    if (!emailValidation.isValid) {
      showMsg(emailValidation.errorMessage!, 'error');
      shakeForm();
      return;
    }

    const pwdValidation = validatePassword(pwd);
    if (!pwdValidation.isValid) {
      showMsg(pwdValidation.errorMessage!, 'error');
      shakeForm();
      return;
    }

    setLoading(submitBtn, true);

    setTimeout((): void => {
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
