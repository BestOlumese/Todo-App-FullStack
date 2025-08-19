import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { mutate } from "swr";

const AddTodo = ({ todos }) => {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("low");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newTodo = { id: todos.length + 1, text, completed: false, priority };

    if (text.trim()) {
      mutate("/api/todos", [...(todos || []), newTodo], false);

      // Send to backend
      const todo = await fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify({ text, priority }),
        headers: { "Content-Type": "application/json" },
      });

      if(todo) {
        toast.success("Todo added successfully");
        mutate("/api/todos");
      }
      setText("");
      setPriority(undefined);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 p-4 bg-card rounded-lg border"
    >
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1"
      />

      <Select value={priority} onValueChange={(value) => setPriority(value)}>
        <SelectTrigger className="w-24">
          <SelectValue placeholder="Priority" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="low">Low</SelectItem>
          <SelectItem value="medium">Medium</SelectItem>
          <SelectItem value="high">High</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" size="icon" disabled={!text.trim()}>
        <Plus className="h-4 w-4" />
      </Button>
    </form>
  );
};

export default AddTodo;
