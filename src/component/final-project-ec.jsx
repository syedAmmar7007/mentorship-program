import { useEffect, useState } from "react";
import { db } from "../firesetup/firebase";
import { doc, getDoc } from "firebase/firestore";
import FinalProjectUpload from "./final-project";
import FinalProjectStatus from "./final-project-status";

const FinalProjectSection = ({ currentUser, progressDay, totalDays }) => {
  const [project, setProject] = useState(null);

  useEffect(() => {
    if (!currentUser) return;

    const fetchProject = async () => {
      const ref = doc(db, "finalProjects", currentUser.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) setProject(snap.data());
    };

    fetchProject();
  }, [currentUser]);

  if (progressDay < totalDays) {
    return (
      <p className="text-gray-500">
        Final project unlocks after Day {totalDays}
      </p>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
      <span className="text-2xl font-bold mb-4">Final Project Submission</span>

      {!project && (
        <FinalProjectUpload
          currentUser={currentUser}
          onSubmitted={(url) =>
            setProject({
              userId: currentUser.uid,
              fileURL: url,
              certifiedStatus: false,
            })
          }
        />
      )}

      {project && <FinalProjectStatus project={project} />}
    </div>
  );
};

export default FinalProjectSection;
