import { prisma } from "@/lib/db";

export async function PATCH(req, { params }) {
  try {
    const id = params.id; // no await needed
    if (!id) {
      return new Response(JSON.stringify({ error: "Missing todo ID" }), { status: 400 });
    }

    // Get the current todo
    const todo = await prisma.todo.findUnique({
      where: { id: String(id) }, // or Number(id) if your schema uses Int
    });

    if (!todo) {
      return new Response(JSON.stringify({ error: "Todo not found" }), { status: 404 });
    }

    // Toggle completed
    const updatedTodo = await prisma.todo.update({
      where: { id: String(id) },
      data: {
        completed: !todo.completed
      },
    });

    return Response.json(updatedTodo);
  } catch (err) {
    console.error("PATCH error:", err);
    return new Response(JSON.stringify({ error: "Failed to toggle todo" }), {
      status: 500,
    });
  }
}
