"use client";

import fetchData from "@/helper/fetchData";
import { useEffect, useState } from "react";

const page = () => {
  const [title, setTitle] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [todos, setTodos] = useState([]);

  const getTodos = async () => {
    const todos = await fetchData({ route: "all-todos" });
    setTodos(todos);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    console.log("njdhd");
    try {
      await fetchData({
        route: "",
        method: "POST",
        body: {
          title,
          isCompleted,
        },
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdate = async (id: string, updatedStatus: boolean) => {
    const todo = await fetchData({
      route: `${id}`,
      method: 'PUT',
      body: {
        isCompleted: updatedStatus
      }
    })
    console.log(todo)
  }

  return (
    <div className="p-10 ">
      <div>
        {todos?.length > 0 && todos.map((todo: any, i) => <div key={i}>
          <p>{todo.title}</p>
          <input type="checkbox" checked={todo.isCompleted} onChange={(e) => handleUpdate(todo._id, e.target.checked)} />
        </div>)}
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-start justify-center mt-6"
      >
        <label className="flex flex-col items-start justify-start">
          Enter Title
          <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            placeholder="Title"
            className="border border-black "
          />
        </label>

        <label className="mt-4">
          isCompleted
          <input
            type="checkbox"
            className="ml-3"
            onChange={(e) => setIsCompleted(e.target.checked)}
            checked={isCompleted}
          />
        </label>

        <button
          type="submit"
          className="bg-black px-3 py-2 text-white mt-10 w-1/3"
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
};

export default page;
