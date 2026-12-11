import { LoginForm } from './components/LoginForm/LoginForm';

export function App() {
  return (
    <>
      <header>
        <img src="/logo.png" alt="logo" />
        RuSteam
      </header>
      <main className="main">
        <LoginForm />
      </main>
      <footer>
        Гос программа "импортозамещение 3.0"
      </footer>
    </>
  );
}
