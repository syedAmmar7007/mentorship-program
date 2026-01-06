import { useForm } from "react-hook-form";
import { useAuth } from "../store/loginContext";
import { db } from "../firesetup/firebase";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const UsrProfile = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    await setDoc(doc(db, "users", currentUser.uid), {
      name: data.name,
      email: currentUser.email,
      batch: data.batch,
      startDate: data.startDate,
      progressDay: 0,
      certified: false,
      createdAt: new Date(),
    });
    navigate("/dashboard");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 rounded-lg shadow-md w-full max-w-md"
    >
      <input
        {...register("name", { required: true })}
        placeholder="Name"
        className="w-full px-3 py-2 mb-4 border rounded"
      />
      <input
        {...register("batch")}
        placeholder="Batch"
        className="w-full px-3 py-2 mb-4 border rounded"
      />
      <input
        type="date"
        {...register("startDate")}
        className="w-full px-3 py-2 mb-4 border rounded"
      />
      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Save Profile
      </button>
    </form>
  );
};

export default UsrProfile;
