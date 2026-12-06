
import { MongoClient } from "mongodb";
import dns from "node:dns";

// Use Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

console.log("MongoDB DNS servers:", dns.getServers());

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add MONGODB_URI to your .env.local file");
}

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

const client = new MongoClient(uri);

const clientPromise =
  globalForMongo._mongoClientPromise ?? client.connect();

if (process.env.NODE_ENV !== "production") {
  globalForMongo._mongoClientPromise = clientPromise;
}

export default clientPromise;
