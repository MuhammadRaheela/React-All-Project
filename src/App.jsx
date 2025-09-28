import { useSelector,useDispatch } from "react-redux"
import { Decrement, increment, restart, update } from "./features/CounterSlice"

function App(){
  const count = useSelector((state)=>state.counter.value)

  const dispatch = useDispatch()
  return(

      <>
        <h1>Hello world {count}</h1>
       <button onClick={()=>dispatch(increment())}>increment</button>
       <button onClick={()=>dispatch(Decrement())}>Decrement</button>
       <button onClick={()=>dispatch(restart())}>Reset</button> 
       <button onClick={()=>dispatch(update())}>Reset</button> 
      
      
      </>
      
     )
}

export default App