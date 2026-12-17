import Image from "next/image";

// Two collages, one per word. Every tile carries one letter, so the photos spell
// TORA'S (top) and LOUNGE (bottom). Tiles are listed in reading order, left to right.
// To swap a photo, change its `file` (a .jpg in public/assets) and its `alt`.
type Tile = { letter: string; file: string; alt: string; pos?: string };
type Row = { word: string; tiles: Tile[] };

const ROWS: Row[] = [
  {
    word: "TORA'S",
    tiles: [
      { letter: "T", file: "tv-lounge", alt: "Sofas and low tables facing the wall screen" },
      { letter: "O", file: "lounge-neon", alt: "The green Tora's neon sign glowing on the brick bar" },
      { letter: "R", file: "blue-bar", alt: "Guests seated near the bar" },
      { letter: "A", file: "bar-sign", alt: "The Tora's bar and neon sign" },
      { letter: "'", file: "story", alt: "Sofas, low tables and the lit Tora's bar sign" },
      { letter: "S", file: "ceiling", alt: "The seating area under the lounge's ceiling lights" },
    ],
  },
  {
    word: "LOUNGE",
    tiles: [
      { letter: "L", file: "rail-view", alt: "The lounge seen from the upper level" },
      { letter: "O", file: "lounge-light", alt: "Warm ceiling downlights above the seating and wall screen" },
      { letter: "U", file: "diners", alt: "Guests enjoying a meal on the sofas" },
      { letter: "N", file: "lounge-above", alt: "Sofas and low tables seen from above, under the stepped ceiling" },
      { letter: "G", file: "bar-counter", alt: "The bar counter and kitchen hatch", pos: "50% 60%" },
      { letter: "E", file: "lounge-bar", alt: "The brick bar with its green sign, and sofas in front" },
    ],
  },
];

// Shape of each of the six tiles, and how they are split into four columns (1 / 2 / 1 / 2).
const SHAPES = ["tall", "circle", "tall", "big", "wide", "circle"] as const;
const COLUMNS: number[][] = [[0], [1, 2], [3], [4, 5]];

export default function Gallery() {
  return (
    <div className="gallery">
      {ROWS.map((row) => (
        <div key={row.word} className="collage" role="group" aria-label={`Photos spelling ${row.word}`}>
          {COLUMNS.map((column, c) => (
            <div key={c} className="col">
              {column.map((i) => {
                const tile = row.tiles[i];
                return (
                  <div key={i} className={`tile ${SHAPES[i]}`}>
                    <Image
                      src={`/assets/${tile.file}.jpg`}
                      alt={tile.alt}
                      fill
                      sizes="(max-width: 1080px) 50vw, 540px"
                      style={tile.pos ? { objectPosition: tile.pos } : undefined}
                    />
                    <span className="letter" aria-hidden="true">{tile.letter}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
