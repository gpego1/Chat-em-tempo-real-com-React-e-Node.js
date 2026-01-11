import React, { useRef, useState, useEffect } from 'react'
import './Chat.css'

export default function Chat({ socket }) {

    const messageRef = useRef()
    const [messageList, setMessageList] = useState([])

    useEffect(() => {
        socket.on('receiveMessage', data => {
            setMessageList((current) => [...current, data])
        })

        return () => socket.off('receiveMessage')
    }, [socket])

    const handleSubmit = () => {
        const message = messageRef.current.value
        if (!message.trim()) return

        socket.emit('message', message)
        messageRef.current.value = ""
    }

    return (
        <div className="chat-container">
            <h1 className="chat-title">💬 Chat</h1>

            <div className="chat-messages">
                {messageList.map((message, index) => (
                    <div className="chat-message" key={index}>
                        <span className="chat-author">{message.author}</span>
                        <span className="chat-text">{message.text}</span>
                    </div>
                ))}
            </div>

            <div className="chat-input-area">
                <input 
                    type="text" 
                    ref={messageRef} 
                    placeholder="Digite sua mensagem..." 
                    className="chat-input"
                />
                <button onClick={handleSubmit} className="chat-button">
                    Enviar
                </button>
            </div>
        </div>
    )
}
