"use client";
export default function Taskview({ tasks }) {
  return (
    <div className="space-x-4">
      <input type="text" className="border-1 px-6 py-4 rounded" />
      <button className="bg-white px-6 py-4 rounded-md text-black hover:scale-98 transition-all hover:text-black">
        Create a task
      </button>

      <ul className="flex flex-col gap-2 mt-4 w-full">
        {tasks.map((task) => (
          <li
            className="flex bg-gray-300 text-black rounded p-2 "
            key={task._id}
          >
            {task.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
