import { useContext } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="text-center mt-10 text-red-600">
        You are not logged in. Please log in to view your profile.
      </div>
    );
  }

  const name = user.displayName || "Unknown";
  const photo = user.photoURL || "https://via.placeholder.com/100";
  const email = user.email || "Unknown";

  return (
 <div className="p-5">

<div className="max-w-md mx-auto mt-20 mb-10 p-6 lg:p-20 border rounded-xl shadow bg-white">
      <h2 className="text-2xl font-semibold mb-4 text-center lg:text-4xl lg:mb-15">My Profile</h2>
      <div className="flex flex-col items-center gap-4">
        <img
          src={photo}
          alt="Profile"
          className="rounded-full w-24 h-24 object-cover border-2 border-gray-300"
        />
        <p className="text-lg lg:text-3xl font-bold py-2"> {name}</p>
        <p className="text-lg lg:text-3xl font-bold"> {email}</p>
        
        <button
          onClick={() => navigate("/profile/update")}
          className="bg-blue-800 hover:bg-blue-600 text-white px-4 py-2 mt-4 rounded-xl lg:text-xl"
        >
          Update Info
        </button>
      </div>
    </div>



 </div>
  );
};

export default Profile;
