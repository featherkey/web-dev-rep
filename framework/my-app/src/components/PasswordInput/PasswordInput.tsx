interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
}

export function PasswordInput({ value, onChange, error }: PasswordInputProps) {
  return (
    <>
      <label htmlFor="password">Пароль</label>
      <input
        id="password"
        type="password"
        name="password"
        value={value}
        onChange={e => onChange(e.target.value)}
        required
        autoComplete="current-password"
        aria-invalid={error}
      />
    </>
  );
}
