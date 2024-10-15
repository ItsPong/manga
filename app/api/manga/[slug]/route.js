export async function GET(request, { params }) {

    const { slug } = params;
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page')) || 1;
    const limit = 50;

    try {
        
        const response = await fetch(`https://api.mangadex.org/manga/${slug}?includes[]=cover_art`);
        if (!response.ok) {
          throw new Error("Failed To Fetch Manga Detail");
        }

        const data = await response.json();
        const mangaDetail = data.data;

        const title = mangaDetail.attributes.title.en || mangaDetail.attributes.title.ja;
        const description = mangaDetail.attributes.description?.en || "No description available";
        const coverArt = mangaDetail.relationships?.find((rel) => rel.type === "cover_art");
        const image = coverArt
          ? `https://uploads.mangadex.org/covers/${mangaDetail.id}/${coverArt.attributes.fileName}.256.jpg`
          : '';

        const chapterOffset = (page - 1) * limit;
        const chapterResponse = await fetch(`https://api.mangadex.org/manga/${slug}/feed?limit=${limit}&offset=${chapterOffset}&translatedLanguage[]=en&order[chapter]=asc`);
        
        if (!chapterResponse.ok) {
          throw new Error("Failed To Fetch Chapters");
        }

        const chapterData = await chapterResponse.json();
        const chapters = chapterData.data;
        const totalChapters = chapterData.total;

        const manga = {
            title,
            description,
            image,
            chapters,
            totalChapters
        };

        return new Response(JSON.stringify(manga), {
            status: 200,
            headers: {
              "Content-Type": "application/json",
            },
          });
    
    } catch(error) {
        console.error("Error fetching manga data:", error);
        return new Response("Failed to fetch data", { status: 500 });
        
    }

}