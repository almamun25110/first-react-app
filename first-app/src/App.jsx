import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='w-full mx-auto py-10'>
      <h1 className='text-center font-bold text-2xl text-blue-600'>Vite + React + Tailwind</h1>
      <div className="text-center py-10">
        <button onClick={() => setCount(count + 1)} className='shadow-lg p-[10px_15px] hover:bg-blue-600 rounded-[5px] cursor-pointer duration-300 hover:text-white'>
          Count is {count}
        </button>
      </div>
    </div>
  )
}

export default App
