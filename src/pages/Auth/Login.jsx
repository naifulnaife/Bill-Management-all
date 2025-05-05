import { Link } from "react-router-dom";

const Login = () => {
    return <div className="flex justify-center mt-20">
         
    <div className="card bg-base-100 w-full max-w-sm py-4 shrink-0 shadow-2xl">
        <h1 className="font-bold text-2xl text-center">Login Your Account</h1>
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          
          <button className="btn btn-neutral mt-4">Login</button>
          <p className="font-bold text-center pt-5">Don't Have An Account ? <Link className="text-secondary" to='/auth/register'>Register</Link></p>
        </fieldset>
      </div>
    </div>
  

    </div>
  };
  
  export default Login;
  