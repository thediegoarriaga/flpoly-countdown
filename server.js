const express=require("express");
const {createCanvas,loadImage}=require("canvas");
const path=require("path");
const app=express();

const TARGET=new Date("2026-08-01T00:00:00");

app.get(["/","/banner.png"], async(req,res)=>{
  const bg=await loadImage(path.join(__dirname,"assets","banner.png"));
  const c=createCanvas(bg.width,bg.height);
  const ctx=c.getContext("2d");
  ctx.drawImage(bg,0,0);

  const diff=Math.max(0,TARGET-new Date());
  const d=Math.floor(diff/86400000);
  const h=Math.floor(diff%86400000/3600000);
  const m=Math.floor(diff%3600000/60000);
  const s=Math.floor(diff%60000/1000);

  ctx.fillStyle="#5B2D91";
  ctx.textAlign="center";
  ctx.font="bold 68px Arial";
  const xs=[170,370,610,860];
  [d,String(h).padStart(2,"0"),String(m).padStart(2,"0"),String(s).padStart(2,"0")].forEach((v,i)=>ctx.fillText(v,xs[i],365));
  ctx.font="24px Arial";
  ["DAYS","HOURS","MINUTES","SECONDS"].forEach((v,i)=>ctx.fillText(v,xs[i],405));

  res.setHeader("Content-Type","image/png");
  c.createPNGStream().pipe(res);
});

const port=process.env.PORT||3000;
app.listen(port,()=>console.log("Running on",port));
