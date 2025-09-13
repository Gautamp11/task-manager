import Taskview from "../components/Taskview";

async function getTasks() {
  const res = await fetch("http://localhost:3000/api/tasks", {
    cache: "no-store", // ensures fresh data
  });

  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
}

export default async function Page() {
  const { tasks } = await getTasks();

  return (
    <div className="flex flex-col gap-8 p-16 rounded-2xl">
      <h1 className="font-bold text-3xl">Task Manager</h1>
      <Taskview tasks={tasks} />
    </div>
  );
}
