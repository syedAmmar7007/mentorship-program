import { useEffect, useState } from "react";
import { useAuth } from "../store/loginContext";
import { db } from "../firesetup/firebase";
import { doc, getDoc } from "firebase/firestore";

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!currentUser) return;
      const docRef = doc(db, "users", currentUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setProfile(docSnap.data());
    };
    fetchProfile();
  }, [currentUser]);

  if (!profile) return <p className="text-center mt-10">Loading profile...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Welcome, {profile.name}!</h1>
      <p>
        <strong>Email:</strong> {profile.email}
      </p>
      <p>
        <strong>Batch:</strong> {profile.batch}
      </p>
      <p>
        <strong>Start Date:</strong> {profile.startDate}
      </p>
      <p>
        <strong>Progress Day:</strong> {profile.progressDay}
      </p>
      <p>
        <strong>Certified:</strong> {profile.certified ? "Yes" : "No"}
      </p>
      <button
        onClick={logout}
        className="mt-6 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
