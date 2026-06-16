import { useState } from 'react'
import './App.css'


import PullupCard from './components/PullupCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      Home page

      <PullupCard
        title="TITLE"
        location="location"
        date="date"
        time="time"
      />
    </>
  )
}

export default App
