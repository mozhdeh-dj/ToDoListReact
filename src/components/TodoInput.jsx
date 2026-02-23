import React, {useState} from 'react'
import Modal from "./InputAlertModal.jsx";

function TodoInput({onAddTodo}) {
    const [inputValue, setInputValue] = useState('')
    const [showModal, setShowModal] = useState(false)
    const handleSubmit = (e) => {
        e.preventDefault()

        if (inputValue.trim() === '') {
            setShowModal(true)
            return
        }

        onAddTodo(inputValue)
        setInputValue('')
    }
    const handleInputChange = (e) =>setInputValue(e.target.value)

    return (
        <div>
            <form onSubmit={handleSubmit} className="mb-6">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="کار جدید را وارد کنید..."
                        className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg
                     text-white placeholder-slate-400
                     focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    />
                    <button
                        type="submit"
                        className="px-6 py-2 bg-slate-600 text-white rounded-lg
                     hover:bg-slate-500 transition-colors
                     focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2
                     focus:ring-offset-slate-800"
                    >
                        اضافه کن
                    </button>
                </div>
            </form>
            {showModal && (
                <Modal
                    message="لطفاً یک متن وارد کنید!"
                    onClose={() => setShowModal(false)}
                />
            )}
        </div>
    )
}

export default TodoInput