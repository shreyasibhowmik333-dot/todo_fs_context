import Header from '../components/Header'
import Footer from '../components/Footer'
import MainSection from '../components/MainSection'
import { useTodo } from '../context/TodoContext'

const Home = () => {

    const {text, handleText, handleTodo, todo} = useTodo()
    

    return (
        <div>
            <Header />
            <div className='w-96 m-auto pt-10 flex gap-2'>
                <input className='w-80 bg-blue-50 p-2 rounded border border-blue-900' type="text" placeholder='Enter Text' value={text} onChange={handleText} />
                <button className='text-center bg-blue-50 px-2 rounded border border-blue-900 text-blue-900 font-semibold' onClick={() => handleTodo(text)}>Add</button>
            </div>
            <MainSection todo={todo} />
            <Footer />
        </div>
    )
}

export default Home