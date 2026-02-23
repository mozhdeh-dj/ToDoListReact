function Modal({message, onClose}) {
    return (
        <div className={'fixed inset-0 flex items-center justify-center bg-black/60 bg-opacity-50 z-50'}>
            <div className={'bg-amber-50 rounded-xl shadow-lg w-80 p-6 text-center'}>
                <p className={'mb-4 text-gray-700'}>{message}</p>
                <button onClick={onClose}
                        className={'cursor-pointer px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-800'}>
                    باشه
                </button>
            </div>
        </div>
    )
}

export default Modal