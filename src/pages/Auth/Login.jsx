import { use, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth,AuthContext } from "../../provider/AuthProvider";
import { GoogleAuthProvider, sendPasswordResetEmail, signInWithPopup } from "firebase/auth";


const Login = () => {
  const provider = new GoogleAuthProvider();
  const emailRef = useRef();

  provider.setCustomParameters({
    prompt: 'select_account',
  });

  const handleGoogleSignIn=()=>{
    signInWithPopup(auth,provider)
    .then(result=>{
      console.log(result);
      navigate(`${location.state?location.state : "/"}`);
    })
    .catch(error =>{
      console.log(error);
    })
  }

    const [error,setError] = useState("");

    const {signIn} = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogin=(e)=>{
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        //console.log({email,password});
        signIn(email,password)
        .then(result=>{
            const user = result.user;
           //console.log(user);
            navigate(`${location.state?location.state : "/"}`);
            
        })
        .catch((error)=>{
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorCode,errorMessage);
            setError(errorCode);
        });

    }

    const handleForgetPassword=()=>{
      const email = emailRef.current.value;
      setError('');
      sendPasswordResetEmail(auth,email)
      .then(()=>{
        alert("A password reset email is sent,please chack");
      })
      .catch(error=>{
        setError(error.message);
      })
    }

    return <div className="flex justify-center py-30 lg:mt-20 lg:mb-30">
         
    <div className="card bg-base-300 w-full max-w-sm py-4 shrink-0 shadow-2xl">
        <h1 className="font-bold text-2xl text-center">Login Your Account</h1>
      <form onSubmit={handleLogin} className="card-body">
        <fieldset className="fieldset">

          <label className="label">Email</label>
          <input name="email" type="email" ref={emailRef} className="input" placeholder="Email" required />


          <label className="label">Password</label>
          <input name="password" type="password" className="input" placeholder="Password" required />
          <div onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></div>
          
          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button onClick={handleGoogleSignIn}>Sign in with google</button>
          <button type="submit" className="btn btn-neutral mt-4">Login</button>
          <p className="font-bold text-center pt-5">Don't Have An Account ? <Link className="text-secondary" to='/auth/register'>Register</Link></p>
        </fieldset>
      </form>
    </div>
  

    </div>
  };
  
  export default Login;
  