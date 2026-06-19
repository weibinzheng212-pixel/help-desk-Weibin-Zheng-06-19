import { use, useState } from "react";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  // 🔴 Todo: implement login logic.
  // 1. handle the form submission and validation logic. 
  //    - username: admin, alice, bob, carol, or dave
  //    - password: 123
  // 2. call the login API and handle the response. api: http://localhost:4000/api/users/login
  // 3. display error message if login fails.
  // 4. on successful login, update the auth context with user information and close the dropdown.

  // need to check user input based on change 
  // password and username state


  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // const loginValidation = () => {

  //      if (!username || !password){
  //       return 
  //      }
  //   }
    
  // }


  
  
  const handleSubmit = async (e:any)=>{
    //need to prevent auto refresh on submit
    // set error if theres no user input 
    //call login api
    e.prevent.default();
    setError("");
  

    try {
      const res = await fetch("http://localhost:4000/api/users/")
      const data = res.json();
      
    } catch (error) {
      
    } finally{

    }
    


  }



  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label}>Username</label>
          {/* //setusername on change  */}
          <input type="text" className={styles.input} onChange={((e)=> setUsername(e.target.value))} value={username}  />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          {/* // setpassword on change */}
          <input type="password" className={styles.input} onChange={(e)=>{setPassword(e.target.value)}} value={password} />
        </div>
        {/* <div className={styles.error}>Wrong username or password</div> */}
        <button type="submit" className={styles.submit}>
          Login
        </button>
      </form>
      <div className={styles.hint}>
        <p>Try: admin, alice, bob, carol, or dave</p>
        <p>Password: 123</p>
      </div>
    </>
  );
}
