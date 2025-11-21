import { useState } from 'react'
import './App.css'

function App() {

  const [color, setColor] = useState('#f7f7f7')

  return (
    <>
      <div className="app" style={{backgroundColor: color}}>
        <h1>Background Changer</h1>

        <div className="bar">
          <div className="row">
            <button onClick={()=> setColor('red')} style={{backgroundColor: 'red'}}>Red</button>
            <button onClick={()=> setColor('green')} style={{backgroundColor: 'green'}}>Green</button>
            <button onClick={()=> setColor('blue')} style={{backgroundColor: 'blue'}}>Blue</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
