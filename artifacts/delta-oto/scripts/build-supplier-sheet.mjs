// Run with Node 24 after changing the supplier roster or artwork.
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { CLASSIFIED_BRANDS } from "../src/lib/brands.ts";
const at = path => fileURLToPath(new URL("../public/images/"+path, import.meta.url));
const brands = CLASSIFIED_BRANDS.filter(b => b.slug !== "opar" && b.slug !== "spart").sort((a,b)=>a.name.localeCompare(b.name,"tr"));
const columns = 9, cw = 150, ch = 65, rows = Math.ceil(brands.length/columns);
const layers = await Promise.all(brands.map(async(b,i)=>{
  const row = Math.floor(i/columns), count = Math.min(columns, brands.length-row*columns);
  const left = Math.round((columns-count)*cw/2) + (i%columns)*cw;
  const bg = b.logoBackground==="dark" ? "#18202e" : "#ffffff";
  const input=at("brands/"+b.slug+"."+(b.logoFormat || "png"));
  const logo=await sharp(input,{density:140}).trim({threshold:10}).resize(cw-24,ch-15,{fit:"contain",background:bg}).flatten({background:bg}).png().toBuffer();
  return {input:logo,left:left+12,top:row*ch+7};
}));
await sharp({create:{width:columns*cw,height:rows*ch,channels:3,background:"#fff"}}).composite(layers).webp({quality:94,alphaQuality:100,smartSubsample:true}).toFile(at("reasons/tedarikci-logolari.webp"));
console.log(brands.length+" supplier logos");
