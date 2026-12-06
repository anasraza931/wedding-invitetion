
import { NextResponse } from "next/server";
import clientPromise from "@/db/mongodb";
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type RsvpDocument = {
  name: string;
  relation: string | null;
  phone: string | null;
  attending: boolean;
  guests: number;
  events: string | null;
  message: string | null;
  createdAt: Date;
};

export async function GET() {
  try {
    const client = await clientPromise;
    const collection = client.db("wedding").collection<RsvpDocument>("rsvps");

    const [rows, total, summary] = await Promise.all([
      collection.find({}).sort({ createdAt: -1 }).limit(200).toArray(),
      collection.countDocuments({}),
      collection.aggregate([
        { $match: { attending: true } },
        {
          $group: {
            _id: null,
            attending: { $sum: 1 },
            guests: { $sum: "$guests" },
          },
        },
      ]).toArray(),
    ]);

    const rsvps = rows.map(({ _id, ...rest }) => ({
      id: _id.toString(),
      ...rest,
    }));

    return NextResponse.json({
      ok: true,
      rsvps,
      stats: {
        total,
        attending: summary[0]?.attending ?? 0,
        guests: summary[0]?.guests ?? 0,
      },
    });
  } catch (error) {
    console.error("rsvp GET failed", error);

    return NextResponse.json(
      { ok: false, error: "Unable to load responses" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      name?: string;
      relation?: string;
      phone?: string;
      attending?: boolean;
      guests?: number;
      events?: string[] | string;
      message?: string;
    } | null;

    const name = (body?.name ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Name is too long." },
        { status: 400 }
      );
    }

    const attending = body?.attending !== false;

    const guests = Math.max(
      0,
      Math.min(12, Number(body?.guests ?? 1) || (attending ? 1 : 0))
    );

    const eventList = Array.isArray(body?.events)
      ? body.events
      : typeof body?.events === "string"
        ? body.events.split(",").map((e) => e.trim()).filter(Boolean)
        : [];

    const document: RsvpDocument = {
      name: name.slice(0, 120),
      relation: (body?.relation ?? "").toString().trim().slice(0, 60) || null,
      phone: (body?.phone ?? "").toString().trim().slice(0, 40) || null,
      attending,
      guests: attending ? Math.max(1, guests) : 0,
      events: eventList.join(",") || null,
      message: (body?.message ?? "").toString().trim().slice(0, 600) || null,
      createdAt: new Date(),
    };

    const client = await clientPromise;
    const collection = client.db("wedding").collection<RsvpDocument>("rsvps");

    const result = await collection.insertOne(document);
    const row = await collection.findOne({ _id: result.insertedId });

    const summary = await collection.aggregate([
      { $match: { attending: true } },
      {
        $group: {
          _id: null,
          attending: { $sum: 1 },
          guests: { $sum: "$guests" },
        },
      },
    ]).toArray();

    const rsvp = row
      ? { id: row._id.toString(), ...document }
      : null;

    return NextResponse.json({
      ok: true,
      rsvp,
      stats: {
        attending: summary[0]?.attending ?? 0,
        guests: summary[0]?.guests ?? 0,
      },
    });
  } catch (error) {
    console.error("rsvp POST failed", error);

    return NextResponse.json(
      { ok: false, error: "Could not save your response." },
      { status: 500 }
    );
  }
}
