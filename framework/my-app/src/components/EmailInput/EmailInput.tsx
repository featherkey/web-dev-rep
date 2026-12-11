interface EmailInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
}

export function EmailInput({ value, onChange, error }: EmailInputProps) {
  return (
    <>
      <label htmlFor="email">Войдите, используя почту</label>
      <input
        id="email"
        type="email"
        name="email"
        value={value}
        onChange={e => onChange(e.target.value)}
        required
        autoComplete="email"
        aria-invalid={error}
      />
    </>
  );
}
