import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../provider/AuthProvider";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UpdateProfile = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      await updateUser({ displayName: name, photoURL });

      
      const updatedUser = { ...user, displayName: name, photoURL };
      setUser(updatedUser);

      toast.success("Profile updated successfully!", {
        position: "top-right",
        autoClose: 2000,
      });

      
      setTimeout(() => {
        navigate("/profile");
      }, 2000);
    } catch (error) {
      console.error("Update failed:", error);
      toast.error("Failed to update profile. Please try again.");
    }
  };

  return (
    <div className="p-5">
      <div className="max-w-md mx-auto mt-15 lg:mt-20 lg:mb-20 p-6 lg:p-20 border rounded-xl shadow bg-base-300">
        <h2 className="text-2xl font-semibold mb-4 text-center lg:text-4xl lg:mb-15">Update Profile</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Photo URL</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="bg-blue-800 hover:bg-blue-600 text-white px-4 py-2 mt-5 rounded"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfile;
