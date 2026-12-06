
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/db/mongodb";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

type WishDocument = {
  _id?: ObjectId;
  name: string;
  relation: string | null;
  message: string;
  likes: number;
  createdAt: Date;
};

const SEED: WishDocument[] = [
  {
    name: "Ayesha Siddiqui",
    relation: "Family friend",
    message:
      "MashaAllah! May Allah bless you both with a lifetime of barakah, patience and endless laughter. So happy for you!",
    likes: 24,
    createdAt: new Date(),
  },
  {
    name: "Imran & Sana",
    relation: "Cousins",
    message:
      "From childhood mischief to this beautiful day — we have watched your story unfold. Counting down to Udaipur!",
    likes: 18,
    createdAt: new Date(),
  },
  {
    name: "Dr. Yusuf Khan",
    relation: "Uncle",
    message:
      "“And We created you in pairs.” (78:8) — May your union be a source of tranquillity for one another.",
    likes: 31,
    createdAt: new Date(),
  },
  {
    name: "Farhan Qureshi",
    relation: "College friend",
    message:
      "Bhai, the baraat is going to be legendary. Saving my best dance moves for the Mehfil!",
    likes: 12,
    createdAt: new Date(),
  },
  {
    name: "Nadia Rahman",
    relation: "Neighbour",
    message:
      "Mobina, you are going to be the most beautiful bride. Duaon mein yaad rakhna. Congratulations!",
    likes: 15,
    createdAt: new Date(),
  },
];

async function ensureSeeded() {
  const client = await clientPromise;
  const collection = client.db("wedding").collection<WishDocument>("wishes");

  const count = await collection.countDocuments();

  if (count === 0) {
    await collection.insertMany(SEED);
  }

  return collection;
}

export async function GET() {
  try {
    const collection = await ensureSeeded();

    const [rows, count, summary] = await Promise.all([
      collection.find({}).sort({ createdAt: -1 }).limit(100).toArray(),
      collection.countDocuments(),
      collection.aggregate([
        {
          $group: {
            _id: null,
            likes: { $sum: "$likes" },
          },
        },
      ]).toArray(),
    ]);

    const wishes = rows.map(({ _id, ...rest }) => ({
      id: _id?.toString(),
      ...rest,
    }));

    return NextResponse.json({
      ok: true,
      wishes,
      stats: {
        count,
        likes: summary[0]?.likes ?? 0,
      },
    });
  } catch (error) {
    console.error("wishes GET failed", error);

    return NextResponse.json(
      { ok: false, error: "Unable to load wishes" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      name?: string;
      relation?: string;
      message?: string;
      id?: string;
      action?: string;
    } | null;

    const collection = await ensureSeeded();

    if (body?.action === "like" && body?.id) {
      if (!ObjectId.isValid(body.id)) {
        return NextResponse.json(
          { ok: false, error: "Invalid wish ID." },
          { status: 400 }
        );
      }

      const id = new ObjectId(body.id);

      const result = await collection.findOneAndUpdate(
        { _id: id },
        { $inc: { likes: 1 } },
        { returnDocument: "after" }
      );

      if (!result) {
        return NextResponse.json(
          { ok: false, error: "Wish not found." },
          { status: 404 }
        );
      }

      const { _id, ...rest } = result;

      return NextResponse.json({
        ok: true,
        wish: { id: _id.toString(), ...rest },
      });
    }

    const name = (body?.name ?? "").trim();
    const message = (body?.message ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (message.length < 4) {
      return NextResponse.json(
        { ok: false, error: "Please write a short blessing." },
        { status: 400 }
      );
    }

    const document: WishDocument = {
      name: name.slice(0, 120),
      relation: (body?.relation ?? "").trim().slice(0, 60) || null,
      message: message.slice(0, 400),
      likes: 0,
      createdAt: new Date(),
    };

    const result = await collection.insertOne(document);

    return NextResponse.json({
      ok: true,
      wish: {
        id: result.insertedId.toString(),
        ...document,
      },
    });
  } catch (error) {
    console.error("wishes POST failed", error);

    return NextResponse.json(
      { ok: false, error: "Could not save your wish." },
      { status: 500 }
    );
  }
}
