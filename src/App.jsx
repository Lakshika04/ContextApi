import React, { useState } from 'react'
import Child_1 from './Components/Child_1'
import { themeName } from './Context/Theme_context'
import "./App.css"

const App = () => {
  const [ theme, setTheme] = useState('light')
  return (
    <div>
       < themeName.Provider value={{theme, setTheme}}>
        <div id='container' style={{backgroundColor: theme==='light'?'wheat':'black'}}>
          <Child_1/>
          </div> 

       </themeName.Provider>
    
    </div>
  )
}

export default App