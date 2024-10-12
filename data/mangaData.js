// Temporary (Not Using API)
// Harusnya Pake API

export const mangaList = [
  {
    title: "One Piece",
    slug: "one-piece",
    description: "Petualangan Lutfi menjadi bajak laut legendaris",
    url: "/assets/ONE PIECE.jpg",
    chapters: [
      { chapter: 1, title: "Romance Dawn" },
      { chapter: 2, title: "Straw Hat" },
    ],
  },

  {
    title: "Naruto",
    slug: "naruto",
    description: "Perjalanan Naruto menjadi Hokage.",
    url: "/assets/naruto.png",
    chapters: [
      {
        chapter: 1,
        title: "Chapter 1 Title",
        images: Array.from({ length: 54 }, (_, i) => `/manga/naruto/chapter-1/${(i + 1).toString().padStart(2, '0')}.png`), // 01.png to 54.png
      },
      {
        chapter: 2,
        title: "Chapter 2 Title",
        images: Array.from({ length: 23 }, (_, i) => `/manga/naruto/chapter-2/${(i + 1).toString().padStart(2, '0')}.png`), // 01.png to 23.png
      },
    ],
  },

  {
    title: "Jujutsu",
    slug: "jujutsu",
    description: "Petualangan Lutfi menjadi bajak laut legendaris",
    url: "/assets/jujutsu.jpg",
    chapters: [
      { chapter: 1, title: "Romance Dawn" },
      { chapter: 2, title: "Straw Hat" },
    ],
  },

  {
    title: "Given",
    slug: "given",
    description: "Perjalanan Naruto menjadi Hokage.",
    url: "/assets/given.jpg",
    chapters: [
      { chapter: 1, title: "Uzumaki Naruto" },
      { chapter: 2, title: "Konohamaru" },
    ],
  },
  // {
  //   title: "Boku",
  //   slug: "boku",
  //   description: "",
  //   url: "/assets/boku.png",
  //   chapters: [
  //     { chapter: 1, title: "Uzumaki Naruto" },
  //     { chapter: 2, title: "Konohamaru" },
  //   ],
  // },
];
