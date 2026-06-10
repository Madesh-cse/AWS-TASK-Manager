import { useState } from "react";
import API from "../API/Api";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const user = JSON.parse(localStorage.getItem("user")!);

  const submit = async () => {
    console.log({
      title,
      description,
      user: user._id,
    });
    await API.post("/tasks", {
      title,
      description,
      user: user._id,
    });

    window.location.reload();
  };

  return (
    <div>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />

      <input
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={submit}>Add Task</button>
    </div>
  );
};

export default AddTask;
