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

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow bg-white">
      <h2 className="text-2xl font-semibold mb-4 text-center">My Profile</h2>
      <div className="flex flex-col items-center gap-4">
        <img
          src={photo}
          alt="Profile"
          className="rounded-full w-24 h-24 object-cover border-2 border-gray-300"
        />
        <p className="text-lg"><strong>Name:</strong> {name}</p>
        <button
          onClick={() => navigate("/profile/update")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 mt-4 rounded"
        >
          Update Info
        </button>
      </div>
    </div>
  );
};

export default Profile;
