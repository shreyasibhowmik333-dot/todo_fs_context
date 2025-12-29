import React, { useState } from 'react'
import DeleteModal from './DeleteModal'
import { Link } from 'react-router-dom'

const Card = ({ title, id }) => {
    const [delModal, setDelModal] = useState(false)
    const [todoId, setTodoId] = useState()

    return (
        <div className='w-96 m-auto mt-5 bg-blue-50'>
            <div className='m-auto flex p-2 rounded'>
                <div className='w-80'>{title}</div>
                <button className='w-16' onClick={() => { setDelModal(true); setTodoId(id) }}><i className="fa-solid fa-trash text-red-600"></i></button>
                <Link to={`/updateTodo/${id}`}>
                    <button><i className="fa-solid fa-pen-to-square text-blue-800"></i></button>
                </Link>

                {delModal && <DeleteModal setdelModal={setDelModal} todoId={todoId} />}
            </div>
        </div>
    )
}

export default Card