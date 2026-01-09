import { useForm } from "react-hook-form";
import { useAuth } from "../store/loginContext";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch } = useForm();
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      await signUp(data.email, data.password);
      navigate("/user-profile");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <h1 className="mb-4 text-center ">Sign Up</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 rounded-xl shadow-md w-full max-w-md"
      >
        <label className="font-normal py-1 text-gray-700">Email</label>
        <input
          {...register("email", { required: true })}
          placeholder="Email"
          className="w-full px-3 py-2 mb-4 border rounded "
        />
        <label className="font-normal py-1 text-gray-700">Password</label>
        <input
          type="password"
          {...register("password", { required: true })}
          placeholder="Password"
          className="w-full px-3 py-2 mb-4 border rounded"
        />
        <label className="font-normal py-1 text-gray-700">
          Confirm Password
        </label>
        <input
          type="password"
          {...register("confirmPassword", {
            validate: (v) => v === password || "Passwords do not match",
          })}
          placeholder="Confirm Password"
          className="w-full px-3 py-2 mb-4 border rounded"
        />
        <button className="w-full bg-blue-600 text-white py-2 mt-1 rounded hover:bg-blue-700">
          Sign Up
        </button>
      </form>
      <p className="text-center mt-4">
        Already have an account? <a href="/login">Log in</a>
      </p>
    </>
  );
};

export default SignUp;
