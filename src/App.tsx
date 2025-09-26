import { useEffect, useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { todoActions } from './store/todoslice'


function App() {
  const [input, setInput] = useState<string>("")
  const [toggleCompleted, setToggleComplete] = useState<boolean>(false)

  const dispatch = useDispatch()
  const items = useSelector((state: any) => state.todoSlice)

  useEffect(() => {
    // setTodos(JSON.parse(localStorage.getItem("todos")))
    localStorage.setItem("todos", JSON.stringify(items))
  }, [items])



  const handleSubmit = (e: any) => {
    e.preventDefault()

    if (input.trim() === '') {
      alert("ENter a value!")
      return;
    }

    dispatch(todoActions.addTodo({
      id: Number((Math.random() * 100).toFixed(0)),
      value: input,
      isCompleted: false
    }))

    setInput("")
  }

  const handleCompleted = (id: number, currentStatus: boolean) => {
    console.log(id)
    setToggleComplete(!toggleCompleted)

    dispatch(todoActions.setIsCompleted({
      id,
      completed: !currentStatus
    }))
  }



  return (
    <main>

      <section className='form-section'>
        <form onSubmit={handleSubmit}>
          <input type='text' placeholder='enter todo' className='text-input' onChange={(e) => setInput(e.target.value)} value={input} />
          <input type='submit' value="Add Todo" className='submit-btn' />
        </form>
      </section>

      <section>
        {items && items.map((each: any) => (
          <div className={`allItemsContainer `} key={each.id}>
            <h1 className={`${each.isCompleted ? "completedUI" : ""}`}>{each.value}</h1>
            <div>
              <button style={{ marginRight: '2rem' }} onClick={() => handleCompleted(each.id, each.isCompleted)}>{each.isCompleted ? "Undo" : "Mark as completed"}</button>
              <button onClick={() => dispatch(todoActions.removeTodo(each.id))}>Remove</button>
            </div>
          </div>


        ))}
      </section>
    </main>
  )
}

export default App
