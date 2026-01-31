import { useEffect, useState } from 'react'
import { TodoProvider } from './context'
import { TodoForm, TodoItem } from './component'

function App() {
  const [todos, setTodos] = useState([])
  const addTodo = (todo) => {
    setTodos(prev => [{ id: Date.now(), ...todo }, ...prev])
  }
  const updateTodo = (id, todo) => {
    setTodos(prev => prev.map(prevTodo => prevTodo.id === id ?
      { ...prevTodo, ...todo }
      : prevTodo
    ))
  }
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((each) => each.id !== id))
  }
  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ?
      { ...prevTodo, completed: !prevTodo.completed }
      : prevTodo))
  }

  // in local storage we can only store string data 

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todosLs"))
    if (todos && todos.length>0) {
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todosLs", JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{ todos, updateTodo, addTodo, deleteTodo, toggleComplete }}>
      <div className='bg-[#172842] min-h-screen py-8'>
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className='text-2xl font-bold text-center mb-8 mt-2'>Manage Your Todos</h1>
          <div className='mb-4'>
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className='flex flex-wrap gap-y-3'>
            {/* loop and Add TodoItem here */}
            {
              todos.map((todo) => {
                return (
                  <div key={todo.id} className='w-full'>
                    <TodoItem todo={todo} />
                  </div>
                )

              })
            }
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
