const translations = {
fr:{
navTools:"Outils",navPricing:"Tarifs",navHow:"Comment ça marche",navTry:"Essayer",eyebrow:"L'IA qui transforme vos idées en actions",
heroTitle:'Votre prochain projet<br><span>commence ici.</span>',heroCopy:"Créez du contenu, explorez des idées de business et avancez plus vite avec un assistant IA conçu pour passer à l'action.",startFree:"Commencer gratuitement",discover:"Découvrir les outils",noCard:"Aucune carte bancaire requise pour la démo",bilingual:"Français / English",
statOne:"Un espace pour vos idées",statTwo:"Disponible à tout moment",statThree:"Une expérience bilingue",toolsTitle:"Tout commence par une idée.",toolsCopy:"Des outils simples pour transformer vos objectifs en prochaines étapes concrètes.",tool1Title:"Idées de business",tool1Copy:"Explorez des pistes adaptées à vos moyens.",tool2Title:"Textes qui vendent",tool2Copy:"Annonces, descriptions et messages clients.",tool3Title:"Contenu social",tool3Copy:"Scripts TikTok et publications Instagram.",tool4Title:"Calcul de rentabilité",tool4Copy:"Comprenez vos coûts, marges et prix.",
assistantTitle:'Une question.<br><span>Un plan pour avancer.</span>',assistantCopy:"Décrivez votre objectif. GADGET AI vous aide à structurer la suite.",demoNote:"Mode aperçu activé : les réponses de démonstration sont générées localement. Connectez un fournisseur IA pour des réponses réelles.",ready:"Prêt à vous aider",welcome:"Bonjour ! Je suis GADGET AI. Parlez-moi de votre projet et je vous aiderai à trouver les prochaines étapes.",chatFoot:"GADGET AI peut faire des erreurs. Vérifiez les informations importantes.",pricingTitle:"Choisissez votre rythme.",pricingCopy:"Commencez gratuitement. Passez à une formule supérieure quand vous en avez besoin.",perMonth:"/ mois",freeDesc:"Pour découvrir GADGET AI.",free1:"5 demandes par jour (démo)",free2:"Outils de création essentiels",free3:"Interface bilingue",chooseFree:"Essayer gratuitement",popular:"POPULAIRE",starterDesc:"Pour passer à la vitesse supérieure.",starter1:"Quota étendu à définir",starter2:"Historique des conversations",starter3:"Accès prioritaire aux outils",premiumDesc:"Pour les utilisateurs intensifs.",premium1:"Quota supérieur à définir",premium2:"Outils avancés à venir",premium3:"Support prioritaire",soon:"Bientôt disponible",pricingDisclaimer:"Tarifs indicatifs. Les paiements et abonnements ne sont pas encore activés dans cette version.",ctaTitle:"Vos idées méritent<br>de devenir réelles.",tryAssistant:"Parler à GADGET AI",rights:"Tous droits réservés.",contact:"Contact",privacy:"Confidentialité (à compléter)",placeholder:"Écrivez votre message...",empty:"Écrivez une question pour commencer.",demoPrefix:"Réponse de démonstration",demoWarning:"Cette réponse est un aperçu local, pas une réponse produite par un grand modèle d'IA.",clear:"Conversation effacée.",plan:"Les abonnements seront activés après la connexion d'un système de paiement et la configuration des quotas.",tooLong:"Votre message est trop long."
},
en:{
navTools:"Tools",navPricing:"Pricing",navHow:"How it works",navTry:"Try it",eyebrow:"AI that turns your ideas into action",
heroTitle:'Your next project<br><span>starts here.</span>',heroCopy:"Create content, explore business ideas and move faster with an AI assistant built to help you take action.",startFree:"Get started for free",discover:"Explore the tools",noCard:"No credit card required for the demo",bilingual:"English / Français",
statOne:"One space for your ideas",statTwo:"Available anytime",statThree:"A bilingual experience",toolsTitle:"Every great thing starts with an idea.",toolsCopy:"Simple tools to turn your goals into practical next steps.",tool1Title:"Business ideas",tool1Copy:"Explore opportunities that fit your resources.",tool2Title:"Words that sell",tool2Copy:"Ads, product descriptions and customer messages.",tool3Title:"Social content",tool3Copy:"TikTok scripts and Instagram posts.",tool4Title:"Profit calculator",tool4Copy:"Understand costs, margins and pricing.",
assistantTitle:'One question.<br><span>A plan to move forward.</span>',assistantCopy:"Describe your goal. GADGET AI helps you map out what comes next.",demoNote:"Preview mode: demo answers are generated locally. Connect an AI provider for real AI responses.",ready:"Ready to help",welcome:"Hello! I'm GADGET AI. Tell me about your project and I'll help you find the next steps.",chatFoot:"GADGET AI can make mistakes. Check important information.",pricingTitle:"Choose your pace.",pricingCopy:"Start for free. Upgrade when you need more.",perMonth:"/ month",freeDesc:"Explore GADGET AI.",free1:"5 requests per day (demo)",free2:"Essential creation tools",free3:"Bilingual interface",chooseFree:"Try for free",popular:"POPULAR",starterDesc:"For taking the next step.",starter1:"Higher usage quota to be set",starter2:"Conversation history",starter3:"Priority access to tools",premiumDesc:"For intensive users.",premium1:"Higher quota to be set",premium2:"Advanced tools coming soon",premium3:"Priority support",soon:"Coming soon",pricingDisclaimer:"Indicative pricing. Payments and subscriptions are not enabled in this version.",ctaTitle:"Your ideas deserve<br>to become real.",tryAssistant:"Chat with GADGET AI",rights:"All rights reserved.",contact:"Contact",privacy:"Privacy (to be completed)",placeholder:"Write your message...",empty:"Write a question to get started.",demoPrefix:"Demo response",demoWarning:"This is a local preview, not a response generated by a large AI model.",clear:"Conversation cleared.",plan:"Subscriptions will be enabled after connecting a payment system and configuring usage limits.",tooLong:"Your message is too long."
}}; translations.fr.demoNote="Réponses générées par une IA. Ne partagez pas d’informations sensibles.";
translations.en.demoNote="Answers are AI-generated. Do not share sensitive information.";
let lang = localStorage.getItem("gadgetai-lang") || "fr";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function applyLanguage(){
 document.documentElement.lang=lang;
 $$("[data-i18n]").forEach(el=>{const v=translations[lang][el.dataset.i18n];if(v)el[v.includes("<")?"innerHTML":"textContent"]=v});
 $$("[data-i18n-html]").forEach(el=>{const k=el.dataset.i18nHtml;if(translations[lang][k])el.innerHTML=translations[lang][k]});
 $("#langToggle").textContent=lang==="fr"?"EN":"FR";
 $("#userInput").placeholder=translations[lang].placeholder;
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function addMessage(text,who="assistant"){
 const wrap=document.createElement("div");wrap.className="message "+(who==="user"?"user-message":"assistant-message");
 if(who!=="user"){const avatar=document.createElement("div");avatar.className="mini-avatar";avatar.textContent="G";wrap.append(avatar)}
 const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;wrap.append(bubble);$("#chatMessages").append(wrap);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
}
function demoAnswer(q){
 const s=q.toLowerCase(); const en=lang==="en";
 let out;
 if(/business|argent|money|revenu|income|idée|idea|budget/.test(s)){
  out=en?"Here is a practical starting plan:\n\n1. Pick one audience and one problem to solve.\n2. Choose a simple service you can deliver without inventory (for example, short-form content or product listing copy).\n3. Talk to 5 potential customers before building anything.\n4. Create one clear offer with a fixed price and delivery time.\n5. Track time, expenses and customer feedback; improve after the first sale.\n\nTell me your skills, available time and target audience so I can make this more specific.":"Voici un plan de départ concret :\n\n1. Choisis un public et un problème précis à résoudre.\n2. Propose un service simple sans stock (par exemple, création de contenus courts ou rédaction de fiches produits).\n3. Échange avec 5 clients potentiels avant de tout construire.\n4. Crée une offre claire avec un prix et un délai de livraison.\n5. Suis ton temps, tes dépenses et les retours clients ; améliore ton offre après les premières ventes.\n\nDis-moi tes compétences, ton temps disponible et le public visé pour que je personnalise ce plan.";
 }else if(/tiktok|instagram|script|post|publication|contenu|content|bio/.test(s)){
  out=en?"Here is a reusable content structure:\n\nHOOK (0–3s): Ask a question that speaks to your audience's problem.\nVALUE (3–20s): Share 2 or 3 useful, specific tips.\nPROOF (20–25s): Show an example or a short demonstration.\nCTA (last seconds): Invite viewers to comment or visit your profile.\n\nKeep the language natural and make one clear point per video.":"Voici une structure de contenu réutilisable :\n\nACCROCHE (0–3 s) : pose une question qui touche le problème de ton public.\nVALEUR (3–20 s) : partage 2 ou 3 conseils utiles et précis.\nEXEMPLE (20–25 s) : montre un exemple ou une courte démonstration.\nAPPEL À L'ACTION : invite les personnes à commenter ou visiter ton profil.\n\nGarde un ton naturel et une seule idée principale par vidéo.";
 }else if(/marge|profit|prix|coût|cost|margin/.test(s)){
  out=en?"Use this simple calculation:\n\nGross profit = selling price − direct cost.\nGross margin (%) = gross profit ÷ selling price × 100.\n\nExample: selling price €30, direct cost €12 → gross profit €18 and gross margin 60% (before fees, tax, shipping and other overheads).\n\nShare your purchase cost, selling price and extra fees and I'll calculate it.":"Utilise ce calcul simple :\n\nMarge brute en euros = prix de vente − coût direct.\nTaux de marge brute (%) = marge brute ÷ prix de vente × 100.\n\nExemple : prix de vente 30 €, coût direct 12 € → marge brute 18 € et taux de marge brute 60 % (avant frais, taxes, livraison et autres charges).\n\nDonne-moi ton coût d'achat, ton prix de vente et tes frais supplémentaires pour faire le calcul.";
 }else{
  out=en?"I can help you turn that into a clear action plan. To give you a useful answer, tell me:\n\n• What result are you aiming for?\n• Who is it for?\n• What budget and time do you have?\n\nI'll then suggest practical next steps and point out assumptions to verify.":"Je peux t'aider à transformer ça en plan d'action clair. Pour te répondre utilement, précise-moi :\n\n• Quel résultat souhaites-tu obtenir ?\n• À qui s'adresse ton projet ?\n• Quel budget et combien de temps as-tu ?\n\nJe te proposerai ensuite des étapes concrètes et les points à vérifier.";
 }
 return out+"\n\n— "+(en?"GADGET AI · Demo":"GADGET AI · Démo");
}
async function sendMessage(text){
 const q=text.trim();if(!q){toast(translations[lang].empty);return}
 if(q.length>2000){toast(translations[lang].tooLong);return}
 addMessage(q,"user");$("#userInput").value="";$("#charCount").textContent="0 / 2000";
 const endpoint=window.GADGET_AI_CONFIG?.apiEndpoint||"https://gadget-ai-api.onrender.com/api/chat";
 if(endpoint){
  try{const r=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q,language:lang})});if(!r.ok)throw new Error("API error");const data=await r.json();addMessage(data.reply||"No response.");return}catch(e){addMessage((lang==="fr"?"La connexion IA a échoué. Voici une réponse de démonstration :\n\n":"AI connection failed. Here is a demo response:\n\n")+demoAnswer(q));return}
 }
 addMessage(demoAnswer(q));
}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();sendMessage($("#userInput").value)});
$("#userInput").addEventListener("input",e=>{$("#charCount").textContent=e.target.value.length+" / 2000"});
$("#userInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("#chatForm").requestSubmit()}});
$$("[data-suggestion]").forEach(b=>b.addEventListener("click",()=>sendMessage(b.dataset.suggestion)));
$$(".tool-card").forEach(b=>b.addEventListener("click",()=>{location.hash="assistant";sendMessage(b.dataset.prompt)}));
$("#langToggle").addEventListener("click",()=>{lang=lang==="fr"?"en":"fr";localStorage.setItem("gadgetai-lang",lang);applyLanguage()});
$("#clearChat").addEventListener("click",()=>{$("#chatMessages").innerHTML="";addMessage(translations[lang].welcome);toast(translations[lang].clear)});
$$("[data-plan]").forEach(b=>b.addEventListener("click",()=>toast(translations[lang].plan)));
$("#year").textContent=new Date().getFullYear();applyLanguage();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("/sw.js").catch(()=>{});
