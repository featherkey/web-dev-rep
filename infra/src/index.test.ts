import { describe, it, expect, beforeEach } from 'vitest';

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock, configurable: true });

import { validateEmail, validatePassword, checkCreds, saveCreds, loadCreds } from './index.js';

describe('validateEmail', () => {
  it('возвращает valid для корректного email', () => {
    expect(validateEmail('secret@secret.ru')).toEqual({ isValid: true });
    expect(validateEmail('test.test@test.ru')).toEqual({ isValid: true });
    expect(validateEmail('a@b.c')).toEqual({ isValid: true });
  });

  it('возвращает invalid для некорректного email', () => {
    expect(validateEmail('test')).toEqual({ isValid: false, errorMessage: 'Неверный email' });
    expect(validateEmail('test@')).toEqual({ isValid: false, errorMessage: 'Неверный email' });
    expect(validateEmail('@test.ru')).toEqual({ isValid: false, errorMessage: 'Неверный email' });
    expect(validateEmail('test@test')).toEqual({ isValid: false, errorMessage: 'Неверный email' });
    expect(validateEmail('')).toEqual({ isValid: false, errorMessage: 'Неверный email' });
  });
});

describe('validatePassword', () => {
  it('возвращает valid для пароля длиной 6 и более символов', () => {
    expect(validatePassword('123456')).toEqual({ isValid: true });
    expect(validatePassword('secret')).toEqual({ isValid: true });
    expect(validatePassword('krytoychel228336')).toEqual({ isValid: true });
  });

  it('возвращает invalid для пароля короче 6 символов', () => {
    expect(validatePassword('12345')).toEqual({
      isValid: false,
      errorMessage: 'Пароль минимум 6 символов',
    });
    expect(validatePassword('abc')).toEqual({
      isValid: false,
      errorMessage: 'Пароль минимум 6 символов',
    });
    expect(validatePassword('')).toEqual({
      isValid: false,
      errorMessage: 'Пароль минимум 6 символов',
    });
  });
});

describe('checkCreds', () => {
  it('возвращает true для верных credentials', () => {
    expect(checkCreds('secret@secret.ru', 'secret')).toBe(true);
  });

  it('возвращает false для неверного email', () => {
    expect(checkCreds('wrong@test.ru', 'secret')).toBe(false);
  });

  it('возвращает false для неверного пароля', () => {
    expect(checkCreds('secret@secret.ru', 'wrong')).toBe(false);
  });

  it('возвращает false для пустых значений', () => {
    expect(checkCreds('', '')).toBe(false);
  });
});

describe('saveCreds и loadCreds', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('сохраняет email при remember=true', () => {
    saveCreds('test@test.ru', true);
    expect(loadCreds()).toBe('test@test.ru');
  });

  it('не сохраняет email при remember=false', () => {
    saveCreds('test@test.ru', false);
    expect(loadCreds()).toBe('');
  });

  it('удаляет сохраненный email при remember=false', () => {
    saveCreds('test@test.ru', true);
    expect(loadCreds()).toBe('test@test.ru');
    saveCreds('', false);
    expect(loadCreds()).toBe('');
  });
});
