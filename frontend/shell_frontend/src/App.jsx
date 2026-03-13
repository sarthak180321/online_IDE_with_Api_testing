import { useState } from 'react'
import { useEffect,useRef } from 'react'
import TerminalComponent from './Terminal'
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <h1>Shell Project</h1>
      <div style={{ width: '100vw', height: '100vh' }}>
          <TerminalComponent />
      </div>
    </>
  )
}

export default App
