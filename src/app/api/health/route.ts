
import { NextResponse } from "next/server";
import clientPromise from "@/db/mongodb";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    await client.db("admin").command({ ping: 1 });

    return NextResponse.json({
      ok: true,
      message: "MongoDB connected successfully",
    });
  } catch (error) {
    console.error("MongoDB health check failed:", error);

    return NextResponse.json(
      { ok: false, error: "MongoDB connection failed" },
      { status: 500 }
    );
  }
}
