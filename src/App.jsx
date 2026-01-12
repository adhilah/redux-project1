import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement } from './counterSlice'

function App() {
  const count= useSelector((state)=>state.counter.count);
  const dispatch = useDispatch();

  return (
    <div><div style={{ padding:"40px"}}>
      <h1>Redux counter</h1>
      <h2>Count:{count}</h2>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
      </div>
    </div>
  )
}

export default App