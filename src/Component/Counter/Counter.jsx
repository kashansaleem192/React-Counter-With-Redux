

import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment , multiply, reset } from '../../Redux/Store/Counter/ConterSlice.js'
import "../Counter/Counter.css"
function Counter() {
   const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <>
     <div className="container counter-container text-white text-center  ">
      <h1>Counter App </h1>
      <div className='box  d-flex justify-content-center align-items-center'> 
      <div  className='counter-box  fs-1 '>
        {count}
      </div>
      
      </div>
       <div className='btn-box'>
        
        <button className='btn text-dark  m-2 bg-light' onClick={()=>dispatch(decrement())}> <i className="fa-solid fa-minus"></i>  </button>
         <button className='btn text-dark m-2 bg-light' onClick={()=>dispatch(increment())}> <i className="fa-solid fa-plus"></i>  </button>
          <button className='btn text-dark m-2 bg-light' onClick={()=>dispatch(multiply())}><i className="fa-solid fa-xmark"></i></button>
        <button className='btn text-dark m-2 bg-light' onClick={()=>dispatch(reset())}><i className="fa-solid fa-rotate-right"></i></button>
      </div>
     
     </div>
    </>
  )
}

export default Counter