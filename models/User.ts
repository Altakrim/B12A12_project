import clientPromise from "@/lib/mongodb";

export async function getUserByEmail(email: string) {
  const client = await clientPromise;
  const db = client.db("care-xyz");

  const user = await db.collection("users").findOne({ email });

  return user;
}