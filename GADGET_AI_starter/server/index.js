import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app=express();
app.use(cors({origin:process.env.ALLOWED_ORIGIN||true}));
app.use(express.json({limit:"20kb"}));
const key=process.env.OPENAI_API_KEY;
app.post("/api/chat",async(req,res)=>{
  try{
    const message=String(req.body?.message||"").trim();
    const language=req.body?.language==="en"?"English":"French";
    if(!message)return res.status(400).json({error:"Message required"});
    if(message.length>2000)return res.status(413).json({error:"Message too long"});
    if(!key)return res.status(503).json({error:"AI provider is not configured"});
    const upstream=await fetch("https://api.openai.com/v1/responses",{
      method:"POST",
      headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        model:process.env.OPENAI_MODEL||"gpt-4.1-mini",
        instructions:`You are GADGET AI, a practical and honest assistant. Reply in ${language}. Help with business ideas, writing, content planning and basic calculations. Never promise income or guaranteed results. Be clear about uncertainty and legal/ethical constraints. Do not claim to have performed actions you have not performed.`,
        input:message,
        max_output_tokens:700
      })
    });
    const data=await upstream.json();
    if(!upstream.ok)return res.status(upstream.status).json({error:"AI provider request failed"});
    const reply=data.output?.flatMap(item=>item.content||[]).filter(part=>part.type==="output_text").map(part=>part.text).join("\n")||"No response returned.";
    res.json({reply});
  }catch(err){console.error("Chat error:",err.message);res.status(500).json({error:"Internal server error"});}
});
app.get("/health",(_,res)=>res.json({ok:true,service:"GADGET AI API"}));
const port=Number(process.env.PORT||3000);
app.listen(port,()=>console.log(`GADGET AI API listening on ${port}`));
