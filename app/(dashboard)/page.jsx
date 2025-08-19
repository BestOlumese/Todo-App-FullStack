"use client"

import AddTodo from "@/components/todo/AddTodo";
import Todo from "@/components/todo/Todo";
import TodoStats from "@/components/todo/TodoStats";
import useSWR from "swr";


const fetcher = (url) => fetch(url).then(res => res.json());

export default function Dashboard() {
  const { data: todos, error, isLoading } = useSWR("/api/todos", fetcher);
  if (error) return <div>Error loading todos</div>;

  return (
    <>
      <TodoStats todos={todos || []} isLoading={isLoading} />
      <AddTodo todos={todos || []} />
      <Todo todos={todos || []} isLoading={isLoading} />
    </>
  );
}
