import React, { useState } from 'react'
import { IoIosRemoveCircle } from "react-icons/io";
import { FaEdit } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
import '../App.css'

function Todo({ todo, onRemoveTodo, onUpdateTodo }) {

    const [editable, setEditable] = useState(false);
    const [newTodo, setNewTodo] = useState(todo.content);

    const removeTodo = () => {
        onRemoveTodo(todo.id);
    }

    const updateTodo = () => {
        const request = {
            id: todo.id,
            content: newTodo
        }
        onUpdateTodo(request);
        setEditable(false);
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', textAlign: 'center', border: '1px solid lightgray', padding: '10px', borderRadius: '10px', margin: 5 }}>
            <div>
                {
                    editable ? <input value={newTodo} onChange={(e) => setNewTodo(e.target.value)} className='todo-input' type='text'></input> : todo.content
                }
            </div>
            <div>
                {
                    editable ? <TiTick className='todo-icon' onClick={updateTodo} /> : <FaEdit className='todo-icon' onClick={() => setEditable(true)} />
                }
                <IoIosRemoveCircle className='todo-icon' onClick={removeTodo} />

            </div>
        </div>
    )
}

export default Todo