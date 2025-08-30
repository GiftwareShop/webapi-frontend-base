import { useState } from "react";

function Auth({onLogin, onLogout, token}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState(""); // "authed" | "login" | "register" | ""
  const [error, setError] = useState("");

  const register = async () => {
    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await parseRes(res);
    if(data.token) {
      setMode("authed")
      onLogin(data.token);
    }
    console.log(data);
  };

  const login = async () => {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await parseRes(res);
    if(data.token) {
      setMode("authed");
      onLogin(data.token)
    }
  };

  const logout = async () => {
    setMode("");
    onLogout()
  };

  const parseRes = async (res) => {
    const data = await res.json();
    if(data.error) {
      setError(data.error);
    }

    return data;
  }

  return (
    <div>
      <h1>Fastify + React Auth</h1>

      {mode === "" && (
        <div>
          <button onClick={() => setMode("register")}>Register</button>
          <button onClick={() => setMode("login")}>Login</button>
        </div>
      )}

      {mode !== "" && !token && (
        <div>
          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          {mode === "register" && <button onClick={register}>Register</button>}
          {mode === "login" && <button onClick={login}>Login</button>}

          <button onClick={() => setMode("")}>Back</button>
        </div>
      )}

      {token && (
        <button onClick={logout}>Logout</button>
      )}
    </div>
  );
}

export default Auth;
