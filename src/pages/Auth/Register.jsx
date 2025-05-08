import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const { createUser, updateUser, logOut } = useContext(AuthContext);
  const [passError, setPassError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    if (password.length < 6) {
      setPassError("Password must be at least 6 characters");
      return;
    } else if (!/[A-Z]/.test(password)) {
      setPassError("Password must include at least one uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      setPassError("Password must include at least one lowercase letter");
      return;
    } else {
      setPassError("");
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;

        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            logOut();
            toast.success("Registration successful! Please log in.", {  // ✅ Success toast
              position: "top-right",
              autoClose: 2000,
            });

            
            setTimeout(() => {
              navigate("/auth/login");
            }, 2000);
          })
          .catch((error) => {
            console.error("Profile update error:", error);
            alert("Could not save profile info. Try logging in to update.");
            navigate("/auth/login");
          });
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <div className="flex justify-center py-30 lg:mt-20 lg:mb-30">
      <div className="card bg-base-300 w-full max-w-sm py-4 shrink-0 shadow-2xl">
        <h1 className="font-bold text-2xl text-center">Register Your Account</h1>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input name="name" type="text" className="input" placeholder="Name" required />

            <label className="label">Photo URL</label>
            <input name="photo" type="text" className="input" placeholder="Photo URL" required />

            <label className="label">Email</label>
            <input name="email" type="email" className="input" placeholder="Email" required />

            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" required />

            {passError && <p className="text-xs text-error">{passError}</p>}

            <button type="submit" className="btn btn-neutral mt-4">Register</button>
            <p className="font-bold text-center pt-5">
              Already Have An Account? <Link className="text-secondary" to='/auth/login'>Login</Link>
            </p>
          </fieldset>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Register;
