import { useReducer, useState, type ChangeEvent, type SubmitEvent } from "react";
import styles from "./Login.module.css";
import z from "zod";

interface ReducerAction { type: "change-username" | "change-password" | "clear", value?: string };
interface LoginFormState {
  username: string,
  password: string
}

function reducer(state: LoginFormState, action: ReducerAction): LoginFormState {
  if (action.type === "clear") {
    return { username: "", password: "" }
  } else if (action.type === 'change-password') {
    return { ...state, password: action.value ?? "" };
  } else if (action.type === "change-username") {
    return { ...state, username: action.value ?? "" };
  } else {
    throw Error("Unknown action!");
  }
}

interface LoginProps {
  setUserLoggedIn: (value: boolean) => void;
}

const Login = ({ setUserLoggedIn}: LoginProps) => {

  const User = z.object({
    username: z.string(),
    password: z.string()
  })
  const [state, dispatch] = useReducer(reducer, { username: "", password: ""});
  const [submitError, setSubmitError] = useState<string | null>(null)

  const onInputChange = (type: "change-username" | "change-password") => {
    
    return (e: ChangeEvent<HTMLInputElement>) => dispatch({ type, value: e.target.value}); 
  }

  const onFormSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      User.parse(state);
    } catch(error) {
      console.log(error)

      return;
    }

    try {

      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          
          username: state.username,
          password: state.password,
          expiresInMins: 30, // optional, defaults to 60
        }),
        credentials: 'include' // Include cookies (e.g., accessToken) in the request
      })

      console.log("response is", response)
      const responseJSON = await response.json();

      console.log("responseJSON is", responseJSON)
      if (!response.ok) {
        setSubmitError(responseJSON.message)
      } else {
        setUserLoggedIn(true);
        dispatch({ type: "clear"})
      }
    } catch (error) {
      setSubmitError("Unexpected error: " + error);
    }
  }

  return <div className={styles.wrapper}> 
      {submitError && <div className={styles.modal}>
        <p>An error occurred, reason: {submitError}</p>
        <button className={styles.closeBtn} onClick={() => setSubmitError(null)}>X</button>
      </div>}
      <div className={styles.formWrapper}>

        <h2>Log In</h2>
        <p>Manage the products of your group</p>

        <form onSubmit={onFormSubmit}>
          <label htmlFor="username">Username</label>
          <input name="username" onChange={onInputChange("change-username")} placeholder="Type in your username" value={state.username}/>
          <label htmlFor="password">Password</label>
          <input name="password" onChange={onInputChange("change-password")} placeholder="Type in your password" value={state.password}/>
          <button className={styles.formButton}>Log In</button>
        </form>

        <div className={styles.userCredentials}>
          <p>Hint: Username is emilys</p>
          <p>Password is emilyspass</p>
        </div>
      </div>
  </div>
}

export default Login;