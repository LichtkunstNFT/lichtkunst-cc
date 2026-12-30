import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const werke = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/werke" }),
  schema: z.object({
    titel: z.string(),
    // kleinere Zeile unter dem Werktitel
    untertitel: z.string().optional(),
    // eigener Seitentitel für Suchmaschinen; ohne Angabe wird er aus dem Titel gebildet
    seitentitel: z.string().optional(),
    // weitere Namen des Werks; erzeugt strukturierte Daten (VisualArtwork) für Suchmaschinen
    andere_namen: z.array(z.string()).optional(),
    // Maße in Zentimetern für die strukturierten Daten
    masse_cm: z.object({ breite: z.number(), hoehe: z.number(), tiefe: z.number().optional() }).optional(),
    // Zitat im Seitenkopf mit Quelle; mit Zitat steht der Titel über dem Bild
    zitat: z.string().optional(),
    zitat_quelle: z.string().optional(),
    // Kopf als dunkler Raum: Zitat, Titel und großes Bild nebeneinander, volle Breite
    raumbild: z.string().optional(),
    // Bildbeschreibung des Kopfbildes; ohne Angabe der Titel
    bild_alt: z.string().optional(),
    datum: z.coerce.date(),
    // Zeitraum im Seitenkopf statt des Jahres, für Werke über mehrere Jahre
    zeitraum: z.string().optional(),
    bild: z.string().optional(),
    serie: z.string().optional(),
    beschreibung_kurz: z.string().optional(),
    getgems_url: z.string().url().optional(),
    // true: erscheint auf der Startseite unter „Weitere Werke“, auch wenn es älter ist
    startseite: z.boolean().default(false),
    tags: z.array(z.string()).optional(),
    ausblenden: z.boolean().default(false),
    // Blendet die Kommentar-Sektion auf der Werk-Detail-Seite ein
    kommentare: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    titel: z.string(),
    untertitel: z.string().optional(),
    vorschau: z.string().optional(),
    // "aus-dunkel" lässt die Bildränder in den schwarzen Grund auslaufen (Eithema)
    bildstil: z.string().optional(),
    datum: z.coerce.date(),
    titelbild: z.string().optional(),
    tags: z.array(z.string()).optional(),
    ausblenden: z.boolean().default(false),
    galerie: z.array(z.string()).optional(),
    pinterest_url: z.string().url().optional(),
    // Temporär, solange Pinterest lichtkunst.cc sperrt: Pins zeigen auf dieses
    // Getgems-NFT statt auf die Website. Nach Entsperrung Feld wieder entfernen.
    pin_ziel: z.string().url().optional(),
  }),
});

const nftSammlungen = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/nft-sammlungen" }),
  schema: z.object({
    titel: z.string(),
    plattform: z.string().default("Getgems"),
    url: z.string().url(),
    vorschaubild: z.string().optional(),
    beschreibung_kurz: z.string().optional(),
    tags: z.array(z.string()).optional(),
    ausblenden: z.boolean().default(false),
  }),
});

export const collections = {
  werke,
  blog,
  "nft-sammlungen": nftSammlungen,
};
