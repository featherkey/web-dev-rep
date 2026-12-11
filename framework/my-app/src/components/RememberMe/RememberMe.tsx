interface RememberMeProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function RememberMe({ checked, onChange }: RememberMeProps) {
  return (
    <div className="rememberDiv">
      <input
        id="remember"
        type="checkbox"
        name="remember"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
      />
      <label htmlFor="remember">Запомнить меня</label>
    </div>
  );
}
