import clientPromise from "@/lib/db";

export async function getUserByEmail(email: string) {
  const client = await clientPromise;
  const db = client.db();
  return db.collection("users").findOne({ email });
}

export async function createUser(user: any) {
  const client = await clientPromise;
  const db = client.db();
  return db.collection("users").insertOne(user);
}
