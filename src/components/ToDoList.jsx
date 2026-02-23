import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete, filter }) {
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') return !todo.completed
        if (filter === 'completed') return todo.completed
        return true
    })


    if (filteredTodos.length === 0) {
        return (
            <div className="text-center py-12">
                <div className="text-6xl mb-4 opacity-50"></div>
                <p className="text-slate-400 text-lg">
                    {filter === 'all' && 'هیچ کاری وجود ندارد! یک کار جدید اضافه کنید'}
                    {filter === 'active' && 'هیچ کار فعالی وجود ندارد!'}
                    {filter === 'completed' && 'هیچ کار انجام شده‌ای وجود ندارد!'}
                </p>
            </div>
        )
    }

    return (
        <div className="text-sm text-slate-400 text-left">
            {filteredTodos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}

export default TodoList