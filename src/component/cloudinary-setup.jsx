import { useState } from "react";
import { db } from "../firesetup/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const CLOUD_NAME = "dptzo2axj";
const UPLOAD_PRESET = "mentorShip-program";

const CloudinaryUpload = ({ userId, dayNumber, onUpload }) => {
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);
      formData.append("public_id", `day-${dayNumber}-${Date.now()}`);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      console.log("Cloudinary response:", data);

      if (!data.secure_url) {
        throw new Error("Cloudinary upload failed");
      }

      const submission = {
        userId,
        dayNumber,
        fileName: file.name,
        cloudinaryUrl: data.secure_url,
        publicId: data.public_id,
        createdAt: serverTimestamp(),
      };

      try {
        await addDoc(collection(db, "submissions"), submission);
        onUpload(submission);
      } catch (firestoreError) {
        console.error("Firestore save error:", firestoreError);
        alert(
          "Upload succeeded, but we could not save your submission to the server. Please contact support."
        );
      }
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-4 ">
      <input type="file" onChange={handleUpload} />
      {loading && <p className="text-gray-500 mt-2">Uploading...</p>}
    </div>
  );
};

export default CloudinaryUpload;
