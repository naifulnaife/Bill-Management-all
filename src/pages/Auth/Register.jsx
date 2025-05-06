import { use, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";

const Register = () => {

    const {createUser,setUser,updateUser} = use(AuthContext);
    const [passError,setPassError] = useState("");

    const handleRegister=(e)=>{
      

        e.preventDefault();
        //.log(e.target);
        const form = e.target;
        const name = form.name.value;
        
        const photo = form.photo.value;
        const email = form.email.value;
        const password = form.password.value;

        if(password.length <  6){
          setPassError("Password must be at least 6 character");
          return;
        }
        else{
          setPassError("");
        }


       // console.log(name,photo,email,password);
        createUser(email,password)
        .then(result=>{
            const user = result.user;
            // console.log(user);
            updateUser({displayName: name, photoURL: photo}).then(()=>{
              setUser({...user,displayName: name, photoURL: photo});
            })
            .catch((error)=>{
              console.log(error);
              setUser(user);
            })
            
        })
        .catch((error) => {
            // const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage)
        
          });

    }

    return <div className="flex justify-center mt-20">
             
        <div className="card bg-base-100 w-full max-w-sm py-4 shrink-0 shadow-2xl">
            <h1 className="font-bold text-2xl text-center">Register Your Account</h1>
          <form onSubmit={handleRegister} className="card-body">
            <fieldset className="fieldset">

              <label className="label">Name</label>
              <input name="name" type="text" className="input" placeholder="Name" required />

              


              <label className="label">Photo URL</label>
              <input name="photo" type="Photo URL" className="input" placeholder="Name" required />

              <label className="label">Email</label>
              <input name="email" type="email" className="input" placeholder="Email" required/>

              <label className="label">Password</label>
              <input name="password" type="password" className="input" placeholder="Password" required/>

              {passError && <p className="text-xs text-error">{passError}</p>}

              
              
              <button type="submit" className="btn btn-neutral mt-4">Register</button>
              <p className="font-bold text-center pt-5">Already Have An Account ? <Link className="text-secondary" to='/auth/login'>Login</Link></p>
            </fieldset>
          </form>
        </div>
      
    
        </div>
  };
  
  export default Register;
  