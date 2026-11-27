// Web copies of the book catalogue media.
//   public/book/gallery/*.jpg        mockup photos, 2000 px wide (next/image resizes further)
//   public/book/film/turntable.mp4   the 3D turntable film, 1600x900, 30 fps, silent
//   public/book/film/turntable.jpg   its first frame, used as the poster
// Sources: the Higgsfield mockups in public/book/hf_*.png (13 Oct 2026) and the
// WebGL render from elvyn-launch-video/series/book-3d/out/video-16x9.mp4.
// Run: node scripts/make-book-media.mjs <path to video-16x9.mp4>
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const PHOTOS = {
  standing: "hf_20261013_093930_988ec708-b9aa-4a55-be1b-be6cf30e0b87.png",
  "open-spread": "hf_20261013_091128_b226ac88-a8c6-42be-b90b-19616256eb21.png",
  front: "hf_20261013_092549_a21b0105-a6d7-4d4f-8e09-7a9fb63506ae.png",
  back: "hf_20261013_093319_7b3e3fcf-184e-4414-b0ca-a6232736b236.png",
  stack: "hf_20261013_092058_2caba0ff-476c-4ad5-8786-642735769beb.png",
};

fs.mkdirSync("public/book/gallery", { recursive: true });
for (const [name, file] of Object.entries(PHOTOS)) {
  const out = `public/book/gallery/${name}.jpg`;
  await sharp(`public/book/${file}`).resize({ width: 2000 }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log(out);
}

const video = process.argv[2];
if (!video) {
  console.log("No video path given; skipped the film.");
} else {
  fs.mkdirSync("public/book/film", { recursive: true });
  const ffmpeg = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
  ffmpeg([
    "-i", video, "-an",
    "-vf", "fps=30,scale=1600:900:flags=lanczos,format=yuv420p",
    "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "25",
    "-movflags", "+faststart",
    "public/book/film/turntable.mp4",
  ]);
  ffmpeg(["-i", video, "-frames:v", "1", "-vf", "scale=1600:900:flags=lanczos", "-q:v", "3", "public/book/film/turntable.jpg"]);
  console.log("public/book/film/turntable.mp4\npublic/book/film/turntable.jpg");
}
