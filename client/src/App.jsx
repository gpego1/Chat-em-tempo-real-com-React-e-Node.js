import { useState } from 'react'
import './App.css'
import Join from './components/join/join.jsx'
import Chat from './components/chat/chat.jsx'

function App() {

  const [chatVisability, setChatVisability] = useState(false)
  const [socket, setSocket] = useState(null)

  return (
    <div className='app-container'>
      {
        chatVisability ? <Chat socket = {socket} /> : <Join setChatVisability={setChatVisability} setSocket={setSocket} />
      }
    </div>
  )
}

export default App
