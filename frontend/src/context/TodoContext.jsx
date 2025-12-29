import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";


const TodoContext = createContext()

export const TodoProvider = ({ children }) => {
    const [todo, setTodo] = useState([])
    const [text, setText] = useState("")
    const [flag, setFlag] = useState(false)

    const getAll = async () => {
        try {
            const response = await axios.get("http://localhost:8005/getAll")
            console.log(response)
            setTodo(response.data.data)

        } catch (error) {
            console.log(error)
        }
    }

    const handleText = (e) => {
        setText(e.target.value)
    }

    const handleTodo = async () => {
        const data = {
            title: text
        }
        try {
            setFlag(false)
            const response = await axios.post("http://localhost:8005/create", data)
            console.log(response)
            setText('')
            setFlag(true)

        } catch (error) {
            console.log(error)
        }
    }

    const deleteTodo = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:8005/delete/${id}`)
      console.log(response)
      getAll()

    } catch (error) {
      console.log(error) 
    }
  }

  const updateTodo = async (data, id) => {
          try {
              const response = await axios.put(`http://localhost:8005/update/${id}`, data)
              console.log("res", response)
              getAll()
  
          } catch (error) {
              console.log(error)
          }
      }

    useEffect(() => {
        getAll()
    }, [flag])

    return (
        <TodoContext.Provider
            value={{
                text,
                setText,
                todo,
                handleText,
                handleTodo,
                getAll,
                deleteTodo,
                updateTodo
            }}>
            {children}
        </TodoContext.Provider>

    )

}

export const useTodo = () => useContext(TodoContext) 
