import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user, balance } = useAppContext();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="text-center mt-10 text-red-600">
        You are not logged in. Please log in to view your profile.
      </div>
    );
  }

  // Fallback keys if user is from dummy data instead of Firebase
  const name = user.displayName || user.name || "Unknown";
  const email = user.email || "Not provided";
  const photo = user.photoURL || user.avatar || "https://via.placeholder.com/100";

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow bg-white">
      <h2 className="text-2xl font-semibold mb-4 text-center">My Profile</h2>
      <div className="flex flex-col items-center gap-4">
        <img
          src={photo}
          alt="Profile"
          className="rounded-full w-24 h-24 object-cover"
        />
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Balance:</strong> {balance} BDT</p>
        <button
          onClick={() => navigate("/profile/update")}
          className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
        >
          Update Info
        </button>
      </div>
    </div>
  );
};

export default Profile;
