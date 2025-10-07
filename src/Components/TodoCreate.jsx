import React, { useState } from 'react'

function TodoCreate({ onCreateTodo }) {

    const [newTodo, setNewTodo] = useState('');

    const createTodo = () => {
        if (!newTodo) return;
        const request = {
            id: Math.floor(Math.random() * 99999999999),
            content: newTodo
        }
        onCreateTodo(request);
    }

    return (
        <div className='todo-create'>
            <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} type="text" placeholder='Todo Giriniz' className='todo-input' />
            <button className='todo-create-btn' onClick={createTodo} >Todo Oluştur</button>
        </div>
    )
}

export default TodoCreate