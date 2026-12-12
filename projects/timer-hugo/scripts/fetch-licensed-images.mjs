import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const images = path.join(root, "exampleSite", "assets", "images");

const photos = [
  ["slider.jpg", "1497366216548-37526070297c", 1920],
  ["about/about.jpg", "1506794778202-cad84cf45f1d", 1200],
  ["about/about-company.jpg", "1497366811353-6870744d04b2", 1400],
  ["author/about.jpg", "1472099645785-5658abf4ff4e", 900],
  ["author/author.jpg", "1472099645785-5658abf4ff4e", 600],
  ["author/author-bg.jpg", "1486312338219-ce68d2c6f44d", 1600],
  ["avater.jpg", "1438761681033-6461ffad8d80", 400],
  ["avater-1.jpg", "1544005313-94ddf0286df2", 400],
  ["avater-2.jpg", "1500648767791-00dcc994a43e", 400],
  ["blog/post-1.jpg", "1486312338219-ce68d2c6f44d", 1400],
  ["blog/post-2.jpg", "1454165804606-c3d57bc86b40", 1400],
  ["blog/post-3.jpg", "1516321318423-f06f85e504b3", 1400],
  ["portfolio/item-1.jpg", "1505740420928-5e560c06d30e", 1200],
  ["portfolio/item-2.jpg", "1523275335684-37898b6baf30", 1200],
  ["portfolio/item-3.jpg", "1441986300917-64674bd600d8", 1200],
  ["portfolio/item-4.jpg", "1526170375885-4d8ecf77b99f", 1200],
  ["portfolio/item-5.jpg", "1491553895911-0055eca6402d", 1200],
  ["portfolio/item-6.jpg", "1484704849700-f032a568e944", 1200],
  ["portfolio/post-1.jpg", "1460925895917-afdab827c52f", 1400],
  ["team.jpg", "1522071820081-009f0129c71c", 1600],
  ["team/team-1.jpg", "1539571696357-5a69c17a67c6", 800],
  ["team/team-2.jpg", "1534528741775-53994a69daeb", 800],
  ["team/team-3.jpg", "1529626455594-4ff0802cfb7e", 800],
  ["team/team-4.jpg", "1488426862026-3ee34a7d66df", 800],
];

async function download(rel, id, width) {
  const dest = path.join(images, rel);
  try {
    const existing = await stat(dest);
    if (existing.size > 2000) {
      console.log("skip", rel);
      return;
    }
  } catch {
    // download
  }
  const urls = [
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`,
    `https://picsum.photos/seed/${rel.replace(/[^a-z0-9]+/gi, "-")}/${width}/${Math.round(width * 0.75)}.jpg`,
  ];
  let buffer;
  for (const url of urls) {
    const res = await fetch(url, {
      headers: { "User-Agent": "Acrelate-UI-Lab/1.0 (timer-hugo image replacement)" },
      redirect: "follow",
    });
    if (res.ok) {
      buffer = Buffer.from(await res.arrayBuffer());
      break;
    }
    console.warn("fail", res.status, url);
  }
  if (!buffer) throw new Error(`${rel}: all sources failed`);
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, buffer);
  console.log("ok", rel);
}

for (const photo of photos) await download(...photo);
