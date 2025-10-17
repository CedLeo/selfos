import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="self-center w-full bg-amber-200 text-center" >SelfOS</h1>
      <div className="card mlr-auto mt-4 flex w-1/2 flex-col items-center justify-center gap-4 p-4 w-full">
        <button className="m-auto bg-amber-100" onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Keep up with yourself
        </p>
      </div>
    </>
  )
}

export default App
  