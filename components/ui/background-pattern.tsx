"use client";

// Ini adalah komponen SVG pattern yang akan diulang-ulang (tile)
export const BackgroundPattern = () => {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden select-none">
      <svg
        className="absolute w-full h-full transition-[fill] duration-300"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          {/* Mendefinisikan pola berukuran 100x100 pixel yang akan diulang.
            Kita menggunakan 'userSpaceOnUse' agar ukurannya konsisten.
          */}
          <pattern
            id="batik-listrik-pattern"
            x="0"
            y="0"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            {/* --- LAYER 1: AKSEN BATIK (Lengkungan Halus) --- */}
            {/* Menggunakan warna 'muted-foreground' yang sangat transparan (opacity 5% - 10%) */}
            <g className="text-muted-foreground/10 dark:text-muted-foreground/5">
              {/* Motif lengkung megamendung simple */}
              <path
                d="M0 50 C 25 25, 25 75, 50 50 C 75 25, 75 75, 100 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M0 20 C 25 -5, 25 45, 50 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.5"
              />
              <path
                d="M50 80 C 75 55, 75 105, 100 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.5"
              />
              {/* Motif titik/cecek batik */}
              <circle cx="25" cy="50" r="1.5" fill="currentColor" />
              <circle cx="75" cy="50" r="1.5" fill="currentColor" />
            </g>

            {/* --- LAYER 2: AKSEN LISTRIK (Zig-zag Tajam) --- */}
            {/* Menggunakan warna 'primary' (biru listrik) yang transparan (opacity 20%) */}
            <g className="text-primary/20 dark:text-primary/15">
              {/* Simbol petir kecil 1 */}
              <path
                d="M60 10 L 55 25 L 65 25 L 58 45"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75" // Garis tipis
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Simbol petir kecil 2 */}
              <path
                d="M15 65 L 10 80 L 20 80 L 13 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75" // Garis tipis
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Garis arus listrik */}
              <path
                d="M85 5 L 95 15 M90 5 L 100 15"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity="0.7"
              />
            </g>
          </pattern>
        </defs>

        {/* Mengisi seluruh layar dengan pola yang didefinisikan di atas */}
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="url(#batik-listrik-pattern)"
        />
      </svg>

      {/* Optional: Overlay vignette/gradient halus agar sudut-sudut lebih gelap */}
      <div className="absolute inset-0 bg-[radial-gradient(transparent_50%,var(--background)_150%)]"></div>
    </div>
  );
};
