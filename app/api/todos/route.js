import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

// GET: fetch todos for authenticated user
export async function GET(req) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers, // pass headers, not the whole req
    });

    if (!session || !session.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const todos = await prisma.todo.findMany({
      // orderBy: { createdAt: "desc" },
      where: { userId: session.user.id },
    });

    return new Response(JSON.stringify(todos), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to fetch todos" }), { status: 500 });
  }
}

// POST: create todo for authenticated user
export async function POST(req) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers, // pass headers
    });

    if (!session || !session.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
    }

    const { text, priority } = await req.json();

    if (!text) {
      return new Response(JSON.stringify({ error: "Text is required" }), { status: 400 });
    }

    const newTodo = await prisma.todo.create({
      data: { text, priority, userId: session.user.id },
    });

    return new Response(JSON.stringify(newTodo), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to create todo" }), { status: 500 });
  }
}
