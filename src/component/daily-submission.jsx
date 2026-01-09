import { useEffect, useState } from "react";
import { useAuth } from "../store/loginContext";
import { db } from "../firesetup/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import CloudinaryUpload from "../component/cloudinary-setup";
import SubmissionList from "../component/submission-list";

const DailySubmissions = ({ dayNumber }) => {
  const { currentUser } = useAuth();
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const fetchSubmissions = async () => {
      const q = query(
        collection(db, "submissions"),
        where("userId", "==", currentUser.uid)
      );
      const snap = await getDocs(q);
      setSubmissions(snap.docs.map((d) => d.data()));
    };

    fetchSubmissions();
  }, [currentUser]);

  const handleUpload = (newFile) => {
    setSubmissions((prev) => [
      newFile,
      ...prev.filter((s) => s.dayNumber !== newFile.dayNumber),
    ]);
  };

  return (
    <div className="bg-white shadow rounded p-6 mt-6">
      <span className="text-2xl font-bold mb-2">
        Daily Submission – Day {dayNumber}
      </span>
      <CloudinaryUpload
        userId={currentUser.uid}
        dayNumber={dayNumber}
        onUpload={handleUpload}
      />
      <SubmissionList submissions={submissions} />
    </div>
  );
};

export default DailySubmissions;
