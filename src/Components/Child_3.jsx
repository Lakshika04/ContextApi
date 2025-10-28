import React from 'react'
import { useContext } from 'react'
import { themeName } from '../Context/Theme_context'


const Child_3 = () => {
const {theme, setTheme}=useContext(themeName)

const themeToggle = ()=>{
  if ( theme==='light') {
    setTheme('dark')
  } else {
    setTheme('light')
  }
}

  return (
    <div>
        <button onClick={themeToggle}>
            change theme
        </button>
        {theme}
    </div>
  )
}

export default Child_3