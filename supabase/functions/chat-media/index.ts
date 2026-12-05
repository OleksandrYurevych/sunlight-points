import { createClient } from "npm:@supabase/supabase-js@2";
const origin="https://oleksandryurevych.github.io";
const cors={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 const url=Deno.env.get("SUPABASE_URL")!,key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const token=req.headers.get("Authorization")?.match(/^Bearer (.+)$/i)?.[1];
 if(!token)return reply({error:"Sign in required"},401);
 const {data:{user},error:authError}=await db.auth.getUser(token);
 if(authError||!user)return reply({error:"Sign in required"},401);
 const length=Number(req.headers.get("content-length")||0);
 if(length>5242880)return reply({error:"File too large"},413);
 const kind=new URL(req.url).searchParams.get("kind");
 if(kind!=="photo"&&kind!=="voice")return reply({error:"Invalid media kind"},400);
 let path:string|undefined;
 try{
  const reader=req.body?.getReader();if(!reader)throw Error("Empty file");
  const chunks:Uint8Array[]=[];let size=0;
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>5242880){await reader.cancel();return reply({error:"File too large"},413)}chunks.push(value)}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
  let duration=0;
  if(kind==="photo"){
   // Browser converts selected images to JPEG. Check JPEG structure and dimensions.
   if(size<20||bytes[0]!==255||bytes[1]!==216||bytes[size-2]!==255||bytes[size-1]!==217)throw Error("JPEG required");
   let i=2,dimensions=false;
   while(i+4<size){if(bytes[i++]!==255)throw Error("Invalid JPEG");while(bytes[i]===255)i++;const marker=bytes[i++];if(marker===218)break;const n=bytes[i]*256+bytes[i+1];if(n<2||i+n>size)throw Error("Invalid JPEG");if([192,193,194].includes(marker)){if(n<8)throw Error("Invalid JPEG");const h=bytes[i+3]*256+bytes[i+4],w=bytes[i+5]*256+bytes[i+6];if(!w||!h||w>4096||h>4096)throw Error("Image dimensions exceed limit");dimensions=true}i+=n}
   if(!dimensions)throw Error("Invalid JPEG dimensions");
  }else{
   // Accept exactly canonical PCM WAV, mono, 16-bit, 16 kHz. Duration derives from actual sample bytes.
   const v=new DataView(bytes.buffer),tag=(i:number,n:number)=>String.fromCharCode(...bytes.slice(i,i+n));
   if(size<46||tag(0,4)!=="RIFF"||tag(8,8)!=="WAVEfmt "||tag(36,4)!=="data"||v.getUint32(4,true)!==size-8||v.getUint32(16,true)!==16||v.getUint16(20,true)!==1||v.getUint16(22,true)!==1||v.getUint32(24,true)!==16000||v.getUint32(28,true)!==32000||v.getUint16(32,true)!==2||v.getUint16(34,true)!==16||v.getUint32(40,true)!==size-44||(size-44)%2)throw Error("Invalid PCM audio");
   duration=Math.ceil((size-44)/32);
   if(duration>60000)throw Error("Voice exceeds 60 seconds");
  }
  path=user.id+"/"+crypto.randomUUID()+(kind==="photo"?".jpg":".wav");
  const upload=await db.storage.from("sun-chat-media").upload(path,bytes,{contentType:kind==="photo"?"image/jpeg":"audio/wav",upsert:false});
  if(upload.error){path=undefined;throw Error(upload.error.message)}
  const published=await db.rpc("lp_chat_media_publish",{p_uid:user.id,p_kind:kind,p_path:path,p_duration_ms:duration});
  if(published.error){await db.storage.from("sun-chat-media").remove([path]);path=undefined;return reply({error:published.error.message},400)}
  return reply({id:published.data});
 }catch(e){if(path)await db.storage.from("sun-chat-media").remove([path]);return reply({error:e instanceof Error?e.message:"Upload failed"},400)}
});