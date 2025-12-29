import react from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import EditModal from './components/EditModal'
import { TodoProvider } from './context/TodoContext'

function App() {

  return (
    <>
      <TodoProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/updateTodo/:id' element={<EditModal />} />
          </Routes>
        </BrowserRouter>
      </TodoProvider>
    </>
  )
}

export default App
