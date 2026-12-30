import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app=express();
app.use(cors({origin:process.env.ALLOWED_ORIGIN||true}));
app.use(express.json({limit:"20kb"}));
const key=process.env.GROQ_API_KEY;
let count=0;
setInterval(()=>{count=0},60000);
app.post("/api/chat",async(req,res)=>{
  try{
    const message=String(req.body?.message||"").trim();
    const language=req.body?.language==="en"?"English":"French";
    if(!message)return res.status(400).json({error:"Message required"});
    if(message.length>2000)return res.status(413).json({error:"Message too long"});
    if(!key)return res.status(503).json({error:"AI provider is not configured"});
    if(++count>10)return res.status(429).json({error:"Too many requests, wait a minute"});
    const upstream=await fetch("https://api.groq.com/openai/v1/chat/completions",{
      method:"POST",
      headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:process.env.GROQ_MODEL||"openai/gpt-oss-120b",
        messages:[
          {role:"system",content:`You are GADGET AI, a practical and honest assistant. Reply in ${language}. Help with business ideas, writing, content planning and basic calculations. Never promise earnings. Write short plain text only: no Markdown, no tables, no HTML, no asterisks. Use simple numbered lines.`},
          {role:"user",content:message}
        ],
        reasoning_effort:"low",
                max_completion_tokens:1000
      })
    });
    const data=await upstream.json();
    if(!upstream.ok){console.error("Groq:",upstream.status,data.error?.message);return res.status(upstream.status).json({error:"AI provider request failed"});}
    res.json({reply:data.choices?.[0]?.message?.content||"No response returned."});
  }catch(err){console.error("Chat error:",err.message);res.status(500).json({error:"Internal server error"});}
});
app.post("/api/devis",async(req,res)=>{
  try{
    const b=req.body||{};
    const trade=String(b.trade||"").slice(0,40);
    const job=String(b.job||"").slice(0,1500);
    const rate=String(b.rate||"").slice(0,40);
    const materials=String(b.materials||"").slice(0,500);
    if(!trade||!job)return res.status(400).json({error:"Trade and job required"});
    if(!key)return res.status(503).json({error:"AI provider is not configured"});
    if(++count>10)return res.status(429).json({error:"Too many requests, wait a minute"});
    const upstream=await fetch("https://api.groq.com/openai/v1/chat/completions",{
      method:"POST",
      headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:process.env.GROQ_MODEL||"openai/gpt-oss-120b",
        messages:[
          {role:"system",content:"You write quotes (devis) in French for craftsmen. Use only the prices given by the user. Never invent a price, a quantity or a legal detail. If something is missing, write [À COMPLÉTER]. Plain text only: no Markdown, no tables. For each line give description, quantity, unit price and line total. End with the total, then these placeholders: [SIRET], [TVA], [Validité du devis]."},
          {role:"user",content:`Trade: ${trade}\nJob: ${job}\nHourly rate: ${rate}\nMaterials and prices: ${materials}`}
        ],
        reasoning_effort:"low",
        max_completion_tokens:1200
      })
    });
    const data=await upstream.json();
    if(!upstream.ok){console.error("Groq:",upstream.status,data.error?.message);return res.status(upstream.status).json({error:"AI provider request failed"});}
    res.json({reply:data.choices?.[0]?.message?.content||"No response returned."});
  }catch(err){console.error("Devis error:",err.message);res.status(500).json({error:"Internal server error"});}
});
app.get("/health",(_,res)=>res.json({ok:true,service:"GADGET AI API"}));
const port=Number(process.env.PORT||3000);
app.listen(port,()=>console.log(`GADGET AI API listening on ${port}`));
