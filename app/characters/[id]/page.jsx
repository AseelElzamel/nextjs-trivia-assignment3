import Character from "../../../components/Character";

export async function generateStaticParams() {
  const res = await fetch("http://localhost:3000/api/characters");
  const data = await res.json();

  return data.results.map((char) => ({
    id: char.id.toString(),
  }));
}

async function getCharacter(id) {
  const response = await fetch(`http://localhost:3000/api/characters/${id}`);
  return response.json();
}

export default async function CharacterDetail(props) {
  const { id } = await props.params;

  const character = await getCharacter(id);

  return (
    <main>
        <Character
        name={character.name}
        species={character.species}
        image={character.image}
      />
    </main>
  );
}