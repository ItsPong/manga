export async function GET(request) {
  const url = new URL(request.url);
  const top = url.searchParams.get("top");
  const limit = 20;

  try {
    // Requests where offset + size > 10.000 will be rejected.
    // Offset Limit = 10.000
    const randomOffset = Math.floor(Math.random() * (10000 - limit));
    const response = await fetch(
      `https://api.mangadex.org/manga?limit=${limit}&offset=${
        top ? 0 : randomOffset
      }&includes[]=cover_art${top ? "&order[rating]=desc" : ""}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    const mangaList = data.data.map((manga) => {
      const title = manga.attributes.title.en || manga.attributes.title.ja;
      const description =
        manga.attributes.description?.en || "No description available";
      const slug = manga.id;
      const coverArt = manga.relationships?.find(
        (rel) => rel.type === "cover_art"
      );
      const image = coverArt
        ? `https://uploads.mangadex.org/covers/${manga.id}/${coverArt.attributes.fileName}.256.jpg`
        : "";

      return {
        title,
        description,
        slug,
        image,
      };
    });

    return new Response(JSON.stringify(mangaList), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response("Failed to fetch data", { status: 500 });
  }
}
