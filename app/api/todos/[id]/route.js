import { prisma } from "@/lib/db";

export async function PATCH(req, { params }) {
  try {
    const { id } = params; // todo id from route
    const body = await req.json(); // parse request body
    const { text } = body;

    if (!text || typeof text !== "string") {
      return new Response(
        JSON.stringify({ error: "Invalid todo text" }),
        { status: 400 }
      );
    }

    const todo = await prisma.todo.update({
      where: { id },
      data: { text },
    });

    return Response.json(todo);
  } catch (err) {
    console.error("Edit Todo Error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to edit todo" }),
      { status: 500 }
    );
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = params; // todo id from URL

    // Make sure id is valid
    if (!id) {
      return new Response(
        JSON.stringify({ error: "Todo ID is required" }),
        { status: 400 }
      );
    }

    const todo = await prisma.todo.delete({
      where: { id },
    });

    return Response.json({ message: "Todo deleted successfully", todo });
  } catch (err) {
    console.error("Delete Todo Error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to delete todo" }),
      { status: 500 }
    );
  }
}