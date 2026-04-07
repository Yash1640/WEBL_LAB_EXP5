import { useState } from 'react'
import reactLogo from './assets/react.svg'
import FormComponent from './FormComponent'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <div className="ticks"></div>

      <section id="form-section" style={{ width: '100%' }}>
        <FormComponent />
      </section>

    </>
  )
}

export default App
