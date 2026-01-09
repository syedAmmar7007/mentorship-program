import { useState } from "react";
import { db } from "../firesetup/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const CLOUD_NAME = "dptzo2axj";
const UPLOAD_PRESET = "mentorShip-program";

const FinalProjectUploadCloud = ({ currentUser, onSubmitted }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select a video.");
    if (!currentUser) return alert("You must be logged in to submit.");

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);
      formData.append(
        "public_id",
        `final-projects/${currentUser.uid}-${Date.now()}`
      );

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      if (!data.secure_url) throw new Error("Cloudinary upload failed");

      const docRef = doc(db, "finalProjects", currentUser.uid);
      const projectData = {
        userId: currentUser.uid,
        fileURL: data.secure_url,
        publicId: data.public_id,
        certifiedStatus: false,
        submittedAt: serverTimestamp(),
      };
      await setDoc(docRef, projectData);

      onSubmitted(data.secure_url);
      alert("Final project submitted successfully!");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-4">
      <input
        type="file"
        accept="video/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        {loading ? "Uploading..." : "Submit Final Project"}
      </button>
    </div>
  );
};

export default FinalProjectUploadCloud;
