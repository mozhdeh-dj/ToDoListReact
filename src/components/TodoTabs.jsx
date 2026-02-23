import React from 'react'

function TodoTabs({filter, setFilter, counts}) {
    const tabs = [{id: 'all', label: 'مجموع', count: counts.total}, {
        id: 'active',
        label: 'فعال',
        count: counts.active
    }, {id: 'completed', label: 'انجام شده', count: counts.completed},]

    return (<div className="*:cursor-pointer flex border-b border-slate-700 bg-slate-900">
        {tabs.map((tab) => (<button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`
            flex-1 px-4 py-3 text-sm font-medium transition-all
            ${filter === tab.id ? 'border-b-2 border-slate-400 text-white bg-slate-800' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'}
          `}
        >
          <span className="flex items-center justify-center gap-2">
            {tab.label}
              <span className={`
              px-2 py-0.5 rounded-full text-xs
                            ${filter === tab.id
                  ? 'bg-slate-700 text-slate-200'
                  : 'bg-slate-800 text-slate-400'
              }
            `}>
              {tab.count}
            </span>
          </span>
        </button>))}
    </div>)
}

export default TodoTabs