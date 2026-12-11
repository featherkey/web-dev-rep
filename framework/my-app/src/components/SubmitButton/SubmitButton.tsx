interface SubmitButtonProps {
  disabled?: boolean;
  isLoading?: boolean;
  type?: 'submit' | 'button' | 'reset';
  onClick?: () => void;
  id?: string;
}

export function SubmitButton({
  disabled = false,
  isLoading = false,
  type = 'submit',
  onClick,
  id,
}: SubmitButtonProps) {
  return (
    <button
      id={id}
      type={type}
      className={`submit-btn ${isLoading ? 'loading' : ''}`}
      disabled={disabled || isLoading}
      onClick={onClick}
    >
      Войти
    </button>
  );
}
