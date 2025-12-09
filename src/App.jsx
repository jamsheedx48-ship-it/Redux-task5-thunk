import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { getFact } from './actions/action'

function App() {
  const loading= useSelector((state)=>state.loading)
  const fact=useSelector((state)=>state.fact)
  const error=useSelector((state)=>state.error)
  const dispatch=useDispatch()
  return (
    
      <div>
        <h1>Cat Facts</h1>
        <button onClick={()=>dispatch(getFact())}>click</button>
        
        {loading&& <p>loading...</p>}
        {fact&& <h5>{fact}</h5>}
        {error&& <p>Error:{error}</p>}
      </div>
        
  
  )
}

export default App
