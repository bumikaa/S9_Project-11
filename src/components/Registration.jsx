import React, { useState } from 'react'

const Registration = () => {

  const [status, setStatus] = useState("invalid")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const btnSubmitClick = () => {

    if (password !== confirmPassword) {
      alert("Password incorrect / not matched")
      return
    }

    alert("Password verified and successfully logged in")
  }

  const btnResetClick = () => {
    setUsername("")
    setStatus("invalid")
    setPassword("")
    setConfirmPassword("")
  }

  const Validateusername = (value) => {
    if (value.length > 8)
      setStatus("valid")
    else
      setStatus("invalid")
  }

  return (
    <div>
      <table border={5}>
        <tbody>

        <tr>
          <td><h5>Registration</h5></td>
        </tr>

        <tr>
          <td>
            <input
              type="text"
              placeholder="enter the username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
                Validateusername(e.target.value)
              }}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="password"
              placeholder="enter the password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="password"
              placeholder="confirm password"
              value={confirmPassword}
              onChange={(e)=>setConfirmPassword(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input type="email" placeholder="enter the mail id" />
          </td>
        </tr>

        <tr>
          <td>
            {/* 🔥 BUTTON ALWAYS WORKS NOW */}
            <button onClick={btnSubmitClick}>
              Submit
            </button>

            &nbsp;&nbsp;
            <button onClick={btnResetClick}>Reset</button>
          </td>
        </tr>

        <tr>
          <td>
            <h5>Username status: {status}</h5>
          </td>
        </tr>

        </tbody>
      </table>
    </div>
  )
}

export default Registration