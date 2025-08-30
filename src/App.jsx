import { useState } from 'react'
import './App.css'
import Auth from './components/Auth'

function App() {
  const [token, setToken] = useState("");

  const onAuthRegisterOrLogin = (token) => {
    setToken(token);
  }
  const onAuthLogout = () => {
    setToken("");
  }
  const getMe = async () => {
    const res = await fetch("http://localhost:3000/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log(await res.json());
  };

  return (
    <>
      <div>
        <h1>Welcome to the App</h1>
        <Auth onLogin={onAuthRegisterOrLogin} onLogout={onAuthLogout} token={token} />

        {
          (token &&
            <div>
              <h2>We're logged in!</h2>

              <div>
                <p>✅ Logged in! Token stored.</p>
                <button onClick={getMe}>Get Me</button>
              </div>
            </div>
          )
        }
      </div>
    </>
  )
}

export default App
