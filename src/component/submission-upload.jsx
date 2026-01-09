import { useState } from "react";
import { db, storage } from "../firesetup/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const SubmissionUpload = ({ userId, dayNumber, onUpload }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Select a file first");

    setLoading(true);

    try {
      const storageRef = ref(
        storage,
        `submissions/${userId}/day-${dayNumber}/${file.name}`
      );
      await uploadBytes(storageRef, file);

      const downloadURL = await getDownloadURL(storageRef);

      await addDoc(collection(db, "submissions"), {
        userId,
        dayNumber,
        fileName: file.name,
        fileURL: downloadURL,
        createdAt: serverTimestamp(),
      });

      alert("File uploaded successfully!");
      setFile(null);
      onUpload && onUpload();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading file. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        disabled={loading}
      />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
};

export default SubmissionUpload;
