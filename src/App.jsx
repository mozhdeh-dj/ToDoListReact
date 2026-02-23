import React, { useState } from 'react'
import TodoTabs from './components/TodoTabs'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {
    const [todos, setTodos] = useState([
        { id: 1, text: 'یادگیری React', completed: false },
        { id: 2, text: 'کار با Tailwind', completed: true },
        { id: 3, text: 'تمرین زبان English', completed: true },
        { id: 4, text: 'ساخت Todo List', completed: false }
    ])

    const [filter, setFilter] = useState('all')

    const counts = {
        total: todos.length,
        active: todos.filter(todo => !todo.completed).length,
        completed: todos.filter(todo => todo.completed).length
    }

    const addTodo = (text) => {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        }
        setTodos([...todos, newTodo])
    }

    const handleToggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ))
    }

    const handleDelete = (id) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }

    return (
        <div className="overflow-auto min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 py-6">
            <div className="max-w-2xl mx-auto bg-slate-800 rounded-2xl shadow-2xl shadow-slate-900/50 overflow-hidden border border-slate-700">

                <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-6 py-5">
                    <h1 className="text-2xl font-bold text-white text-center">( To Do List) لیست کارهای من</h1>
                </div>
                {/* تب ها */}
                <TodoTabs filter={filter} setFilter={setFilter} counts={counts}/>

                <div className="p-6 bg-slate-800">
                    {/* input */}
                    <TodoInput onAddTodo={addTodo} />
                    
                    {/* list کارها */}
                    <TodoList todos={todos} onToggle={handleToggleTodo} onDelete={handleDelete} filter={filter}
                    />
                </div>
            </div>
        </div>
    )
}

export default App