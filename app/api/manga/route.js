export async function GET() {
  try {
    // Tampilkan manga yang ratingnya cenderung tinggi-tinggi aja
    // Klo gak gini anjirr cokk isinya NSFW semua
    const response = await fetch(
      "https://api.mangadex.org/manga?limit=24&includes[]=cover_art&order[rating]=desc"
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
