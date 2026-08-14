import Counter from './components/Counter'
import Toggle from './components/Toggle'
import Textinput from './components/Textinput'
import RegisterForm from './components/RegisterForm'
import CounterHook from './components/CounterHook'

function App() { 
  return ( 
      <>
      <Counter />
      <CounterHook />
      <Toggle />
      <Textinput />
      <RegisterForm />

      </>
  )
}

export default App;