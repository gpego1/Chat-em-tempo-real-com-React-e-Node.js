import React, { useRef } from 'react'
import io from 'socket.io-client'
import './Join.css'

export default function Join({ setChatVisability, setSocket }) {
    const usernameRef = useRef()

    const handleSubmit = async () => {
        const username = usernameRef.current.value
        
        if (!username.trim()) return

        const socket = await io.connect('http://localhost:3001')
        socket.emit('setUsername', username)
        setSocket(socket)
        setChatVisability(true)
    }
    
    return (
        <div className="join-container">
            <div className="join-card">
                <h1 className="join-title">🚀 Bem-vindo ao Chat</h1>
                <p className="join-subtitle">Digite seu nome para entrar</p>

                <input 
                    type="text" 
                    ref={usernameRef} 
                    placeholder="Nome de usuário" 
                    className="join-input"
                />

                <button onClick={handleSubmit} className="join-button">
                    Entrar no Chat
                </button>
            </div>
        </div>
    )
}
