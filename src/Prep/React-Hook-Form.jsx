import { useForm } from "react-hook-form";
export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  function onSubmit(data) {
    console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name", { required: "Name required" })} placeholder="Name" />
      {errors.name && <p>{errors.name.message}</p>}

      <input type="password" {...register("password", { required: "Password required", minLength: { value: 6, message: "Min 6 chars" } })} placeholder="Password" />
      {errors.password && <p>{errors.password.message}</p>}

      <input type="number" {...register("age", { min: { value: 18, message: "Must be 18+" } })} placeholder="Age" />
      {errors.age && <p>{errors.age.message}</p>}

      <button type="submit">Register</button>
    </form>
  );
}
