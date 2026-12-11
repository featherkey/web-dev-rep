import { useState, useRef, useEffect } from 'react';
import { SocialButtons } from '../SocialButtons/SocialButtons';
import { EmailInput } from '../EmailInput/EmailInput';
import { PasswordInput } from '../PasswordInput/PasswordInput';
import { RememberMe } from '../RememberMe/RememberMe';
import { SubmitButton } from '../SubmitButton/SubmitButton';

interface Credentials {
  email: string;
  password: string;
}

const CREDENTIALS: Credentials = {
  email: 'secret@secret.ru',
  password: 'secret',
};

function validateEmail(email: string): { isValid: boolean; errorMessage?: string } {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, errorMessage: 'Неверный email' };
  }
  return { isValid: true };
}

function validatePassword(password: string): { isValid: boolean; errorMessage?: string } {
  if (password.length < 6) {
    return { isValid: false, errorMessage: 'Пароль минимум 6 символов' };
  }
  return { isValid: true };
}

function checkCreds(email: string, password: string): boolean {
  return email === CREDENTIALS.email && password === CREDENTIALS.password;
}

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [msg, setMsg] = useState('');
  const [msgType, setMsgType] = useState<'error' | 'success' | 'info'>('info');
  const maxClickCountRef = useRef(0);
  const [isLoading, setIsLoading] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedEmail = localStorage.getItem('savedEmail') || '';
    setEmail(savedEmail);
    if (savedEmail) {
      setRemember(true);
    }
  }, []);

  const showMsg = (text: string, type: 'error' | 'success' | 'info' = 'info') => {
    setMsg(text);
    setMsgType(type);
    const el = document.getElementById('msg');
    if (el) {
      el.style.color = type === 'error' ? '#dc2626' : type === 'success' ? '#16a34a' : '#333';
    }
  };

  const shakeForm = () => {
    if (cardRef.current) {
      cardRef.current.classList.add('shake');
      setTimeout(() => {
        if (cardRef.current) {
          cardRef.current.classList.remove('shake');
        }
      }, 400);
    }
  };

  const saveCreds = (email: string, remember: boolean) => {
    if (remember) {
      localStorage.setItem('savedEmail', email);
    } else {
      localStorage.removeItem('savedEmail');
    }
  };

  const handleSocialClick = (id: string) => {
    const label = id === 'btnMax' ? 'Max' : id === 'btnVk' ? 'VK' : id;
    if (id === 'btnMax') {
      maxClickCountRef.current++;
      if (maxClickCountRef.current >= 10) {
        showMsg('Здесь нет пасхалки', 'info');
        maxClickCountRef.current = 0;
        return;
      }
    }
    showMsg(`${label} будет, но потом когда-нибудь`, 'info');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailVal = email.trim();
    const pwdVal = password;

    const emailValidation = validateEmail(emailVal);
    if (!emailValidation.isValid) {
      showMsg(emailValidation.errorMessage!, 'error');
      shakeForm();
      return;
    }

    const pwdValidation = validatePassword(pwdVal);
    if (!pwdValidation.isValid) {
      showMsg(pwdValidation.errorMessage!, 'error');
      shakeForm();
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (checkCreds(emailVal, pwdVal)) {
        showMsg('Успешный вход!', 'success');
        saveCreds(emailVal, remember);
      } else {
        showMsg('Неверный логин или пароль', 'error');
        shakeForm();
      }
      setIsLoading(false);
    }, 800);
  };

  const emailError = msg.includes('email');
  const passwordError = msg.includes('Пароль');

  return (
    <div className="card outline" ref={cardRef}>
      <form id="loginForm" noValidate onSubmit={handleSubmit}>
        <h4 className="card-header">Вход</h4>
        <div className="inputs">
          <div className="btnsAndOr">
            <SocialButtons onClick={handleSocialClick} />
            <label>Или</label>
          </div>
          <EmailInput value={email} onChange={setEmail} error={emailError} />
          <PasswordInput value={password} onChange={setPassword} error={passwordError} />
          <RememberMe checked={remember} onChange={setRemember} />
        </div>
        <div className="submitDiv">
          <SubmitButton type="submit" id="submitBtn" isLoading={isLoading} disabled={isLoading} />
        </div>
      </form>
      <div
        id="msg"
        aria-live="polite"
        style={{
          color: msgType === 'error' ? '#dc2626' : msgType === 'success' ? '#16a34a' : '#333',
        }}
      >
        {msg}
      </div>
    </div>
  );
}
