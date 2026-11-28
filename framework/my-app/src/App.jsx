import './App.css'
import { CounterButton } from './components/CounterButton/CounterButton'

export function App() {

  return (
    <>
      <div class='maindiv'>
        <h1 class='maintext'>А ну-ка, кликай!</h1>
        <CounterButton />
      </div>
    </>
  )
}
