import '@testing-library/jest-dom/vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { LoginForm } from './LoginForm';

beforeEach(() => {
  localStorage.clear();
});

describe('LoginForm', () => {
  it('Рендерит все элементы формы', async () => {
    render(<LoginForm />);

    screen.getByLabelText('Войдите, используя почту');
    screen.getByLabelText('Пароль');
    screen.getByLabelText('Запомнить меня');
    screen.getByRole('button', { name: 'Войти' });
    screen.getByRole('button', { name: 'Max' });
    screen.getByRole('button', { name: 'VK' });
  });

  it('Показывает ошибку при некорректном email', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Войдите, используя почту'), 'not-an-email');
    await user.type(screen.getByLabelText('Пароль'), 'secret123');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Неверный email')).toBeInTheDocument();
  });

  it('Показывает ошибку при коротком пароле', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Войдите, используя почту'), 'secret@secret.ru');
    await user.type(screen.getByLabelText('Пароль'), '12345');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Пароль минимум 6 символов')).toBeInTheDocument();
  });

  it('Показывает ошибку при неверных учетных данных', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Войдите, используя почту'), 'wrong@test.ru');
    await user.type(screen.getByLabelText('Пароль'), 'wrongpass');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => {
      expect(screen.getByText('Неверный логин или пароль')).toBeInTheDocument();
    });
  });

  it('Сохраняет email в localStorage при remember=true', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Войдите, используя почту'), 'secret@secret.ru');
    await user.type(screen.getByLabelText('Пароль'), 'secret');
    await user.click(screen.getByLabelText('Запомнить меня'));
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => {
      expect(screen.getByText('Успешный вход!')).toBeInTheDocument();
    });

    expect(localStorage.getItem('savedEmail')).toBe('secret@secret.ru');
  });

  it('Не сохраняет email в localStorage при remember=false', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Войдите, используя почту'), 'secret@secret.ru');
    await user.type(screen.getByLabelText('Пароль'), 'secret');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => {
      expect(screen.getByText('Успешный вход!')).toBeInTheDocument();
    });

    expect(localStorage.getItem('savedEmail')).toBeNull();
  });
});
