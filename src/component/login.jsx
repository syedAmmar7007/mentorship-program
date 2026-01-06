import { useForm } from "react-hook-form";
import { useAuth } from "../store/loginContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <input
          {...register("email", { required: true })}
          placeholder="Email"
          className="w-full px-3 py-2 mb-4 border rounded"
        />
        <input
          type="password"
          {...register("password", { required: true })}
          placeholder="Password"
          className="w-full px-3 py-2 mb-4 border rounded"
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Login
        </button>
      </form>
    </>
  );
};

export default Login;
