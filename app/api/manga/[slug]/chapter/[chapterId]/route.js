export async function GET(request, { params }) {
    
    const { chapterId } = params;

    try {

        const response = await fetch(`https://api.mangadex.org/at-home/server/${chapterId}`);
        if (!response.ok) {
            throw new Error("Failed To Fetch Manga Images");
        }
        const data = await response.json();
        const baseUrl = data.baseUrl;
        const fileNames = data.chapter.data;
    
        const images = fileNames.map((fileName) => `${baseUrl}/data/${data.chapter.hash}/${fileName}`);

        const chapterData = {
          images
        };
    
        return new Response(JSON.stringify(chapterData), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        });

    } catch (error) {
        console.error("Error fetching chapter data:", error);
        return new Response("Failed to fetch data", { status: 500 });
        
    }

}