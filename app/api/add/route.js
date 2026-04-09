import clientPromise from "../../../lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();

    const newCharacter = {
      id: Number(body.id),
      name: body.name,
      species: body.species,
      image: body.image,
    };

    if (
      !newCharacter.id ||
      !newCharacter.name ||
      !newCharacter.species ||
      !newCharacter.image
    ) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("rickmorty");

    await db.collection("characters").insertOne(newCharacter);

    return Response.json(
      { message: "Character added successfully" },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { error: "Failed to add character" },
      { status: 500 }
    );
  }
}