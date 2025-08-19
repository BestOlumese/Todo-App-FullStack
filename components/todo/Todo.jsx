"use client";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import TodoItem from "./TodoItem";
import { Skeleton } from "../ui/skeleton";
import { mutate } from "swr";

export default function Todo({ todos, isLoading }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !todo.completed) ||
      (filter === "completed" && todo.completed);

    return matchesSearch && matchesFilter;
  });

  const toggleTodo = async (id) => {
    // Optimistic update
    mutate(
      "/api/todos", // tell SWR which cache to update
      (todos = []) =>
        todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
      false // don’t revalidate yet
    );

    // Call API
    await fetch(`/api/todos/${id}/toggle`, { method: "PATCH" });

    // Revalidate from server
    mutate("/api/todos");
  };

  const editTodo = async (id, text) => {
    mutate(
        "/api/todos", 
      todos.map((t) => (t.id === id ? { ...t, text } : t)),
      false
    );

    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    mutate("/api/todos");
  };

  const deleteTodo = async (id) => {
    mutate(
        "/api/todos", 
      todos.filter((t) => t.id !== id),
      false
    );

    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    mutate("/api/todos");
  };

  return (
    <div className="mt-6">
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tasks..."
            className="pl-10"
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "pending" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("pending")}
          >
            Pending
          </Button>
          <Button
            variant={filter === "completed" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("completed")}
          >
            Completed
          </Button>
        </div>
      </div>

      {/* Todo List */}
      <div className="space-y-3">
        {isLoading ? (
          // Skeletons while loading
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center space-x-3 p-4 border rounded-lg"
            >
              <Skeleton className="h-5 w-5 rounded-full" />
              <Skeleton className="h-5 flex-1" />
              <Skeleton className="h-5 w-8 rounded-md" />
            </div>
          ))
        ) : filteredTodos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {searchTerm || filter !== "all"
                ? "No tasks match your criteria"
                : "No tasks yet. Add one above to get started!"}
            </p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onEdit={editTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
}
