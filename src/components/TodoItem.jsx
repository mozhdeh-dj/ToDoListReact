import React from 'react'

function TodoItem({todo, onToggle, onDelete}) {
    return (
        <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg 
                    border border-slate-600 shadow-lg hover:shadow-xl 
                    transition-all mb-3 backdrop-blur-sm overflow-auto">

            <div className="flex items-center flex-grow">
                <button
                    onClick={() => onToggle(todo.id)}
                    className={`
            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ml-3
            ${todo.completed
                        ? 'bg-green-700/50 border-green-600 text-white hover:bg-green-700'
                        : 'border-slate-500 hover:border-slate-400 bg-slate-800'
                    }
          `}
                >
                    {todo.completed && '✓'}
                </button>

                <span
                    className={`text-slate-200 ${
                        todo.completed ? 'line-through text-slate-500' : ''
                    }`}
                >
          {todo.text}
        </span>
            </div>

            <div className="flex items-center gap-2">
                {!todo.completed ? (
                    <span
                        className="text-xs px-2 py-1 bg-blue-900/50 text-blue-300 rounded-full border border-blue-700">
                        فعال
                    </span>
                ) : (
                    <span
                        className="text-xs px-2 py-1 bg-green-900/50 text-green-300 rounded-full border border-green-700">
            انجام شده
                    </span>
                )}

                <button
                    onClick={() => onDelete(todo.id)}
                    className="cursor-pointer text-red-400 hover:text-red-300 hover:bg-red-900/30 p-2 rounded-lg transition-all"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                        <g fill="none" stroke="#d6371e" stroke-width="1.5">
                            <path stroke-linecap="round"
                                  d="M20.5 6h-17m15.333 2.5l-.46 6.9c-.177 2.654-.265 3.981-1.13 4.79s-2.196.81-4.856.81h-.774c-2.66 0-3.991 0-4.856-.81c-.865-.809-.954-2.136-1.13-4.79l-.46-6.9M9.5 11l.5 5m4.5-5l-.5 5"/>
                            <path
                                d="M6.5 6h.11a2 2 0 0 0 1.83-1.32l.034-.103l.097-.291c.083-.249.125-.373.18-.479a1.5 1.5 0 0 1 1.094-.788C9.962 3 10.093 3 10.355 3h3.29c.262 0 .393 0 .51.019a1.5 1.5 0 0 1 1.094.788c.055.106.097.23.18.479l.097.291A2 2 0 0 0 17.5 6"/>
                        </g>
                    </svg>
                </button>
            </div>
        </div>
    )
}

export default TodoItem