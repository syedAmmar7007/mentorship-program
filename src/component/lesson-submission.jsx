import { useEffect, useState } from "react";
import { useAuth } from "../store/loginContext";
import { db } from "../firesetup/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import LessonSubmissionUpload from "../component/lesson-submission";
import LessonSubmissionList from "../component/lesson-list";

const LessonSubmission = ({ progressDay }) => {
  const { currentUser } = useAuth();
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const fetchSubmissions = async () => {
      const q = query(
        collection(db, "lessonProofs"),
        where("userId", "==", currentUser.uid)
      );
      const snapshot = await getDocs(q);
      const files = snapshot.docs.map((doc) => doc.data());
      setSubmissions(files);
    };

    fetchSubmissions();
  }, [currentUser]);

  const handleNewUpload = (fileData) => {
    setSubmissions((prev) => {
      const otherSubmissions = prev.filter(
        (f) => f.dayNumber !== fileData.dayNumber
      );
      return [fileData, ...otherSubmissions];
    });
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
      <h2 className="text-xl font-bold mb-4">Your Submissions</h2>

      <LessonSubmissionUpload
        currentUser={currentUser}
        onUpload={handleNewUpload}
        progressDay={progressDay}
      />

      <LessonSubmissionList submissions={submissions} />
    </div>
  );
};

export default LessonSubmission;
