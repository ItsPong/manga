export async function GET() {
    const response = await fetch("https://api.jikan.moe/v4/manga?limit=20");
    if (!response.ok) {
      return new Response("Failed to fetch data", { status: 500 });
    }
    
    const data = await response.json();
    const mangaList = data.data.map((manga) => ({
      title: manga.title,
      slug: manga.mal_id,
      description: manga.synopsis,
      image: manga.images.jpg.image_url
    }));
  
    return new Response(JSON.stringify(mangaList), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
  