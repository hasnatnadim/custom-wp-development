import {NextResponse} from "next/server";

export const runtime = "nodejs";

const allowedFocus = new Set([
  "New brokerage launch",
  "Platform or CRM setup",
  "Liquidity and bridge integration",
  "Website or mobile application",
  "Company formation coordination",
  "Existing brokerage review",
  "Other technology consultation"
]);

function clean(value:unknown,max:number){
  return typeof value==="string"?value.trim().replace(/\r/g,"").slice(0,max):"";
}
function escapeHtml(value:string){
  const entities:Record<string,string>={
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  };
  return value.replace(/[&<>"']/g,char=>entities[char]||char);
}

export async function POST(request:Request){
  const declaredLength=Number(request.headers.get("content-length")||0);
  if(Number.isFinite(declaredLength)&&declaredLength>12000){
    return NextResponse.json({error:"Your enquiry is too large. Please shorten the project description."},{status:413});
  }

  let payload:Record<string,unknown>;
  try{
    const rawBody=await request.text();
    if(new TextEncoder().encode(rawBody).byteLength>12000){
      return NextResponse.json({error:"Your enquiry is too large. Please shorten the project description."},{status:413});
    }
    const value:unknown=JSON.parse(rawBody);
    if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Invalid request");
    payload=value as Record<string,unknown>;
  }catch{
    return NextResponse.json({error:"Please check the enquiry form and try again."},{status:400});
  }

  // Quietly accept bot submissions caught by the off-screen honeypot.
  if(clean(payload.website,200)){
    return NextResponse.json({ok:true});
  }

  const name=clean(payload.name,100);
  const email=clean(payload.email,254);
  const company=clean(payload.company,140);
  const focus=clean(payload.focus,80);
  const message=clean(payload.message,5000);
  const consent=payload.consent===true;

  if(name.length<2||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!allowedFocus.has(focus)||message.length<20||!consent){
    return NextResponse.json({error:"Please complete the required fields, provide a valid business email and agree to the enquiry notice."},{status:400});
  }

  const apiKey=process.env.RESEND_API_KEY;
  const inbox=process.env.CONTACT_INBOX;
  const from=process.env.CONTACT_FROM;
  if(!apiKey||!inbox||!from){
    return NextResponse.json({error:"The enquiry service is not fully configured yet. Please contact the site owner to complete the email setup."},{status:503});
  }

  const textBody=[
    "New Sunny Fintech website enquiry",
    "",
    "Name: "+name,
    "Email: "+email,
    "Company: "+(company||"Not supplied"),
    "Project focus: "+focus,
    "",
    "Project details:",
    message,
    "",
    "Consent: Visitor agreed to use of these details to review and respond to this enquiry."
  ].join("\n");
  const htmlBody=[
    "<h2>New Sunny Fintech website enquiry</h2>",
    "<p><strong>Name:</strong> "+escapeHtml(name)+"</p>",
    "<p><strong>Email:</strong> "+escapeHtml(email)+"</p>",
    "<p><strong>Company:</strong> "+escapeHtml(company||"Not supplied")+"</p>",
    "<p><strong>Project focus:</strong> "+escapeHtml(focus)+"</p>",
    "<h3>Project details</h3>",
    "<p>"+escapeHtml(message).replace(/\n/g,"<br>")+"</p>",
    "<p><small>Visitor consent was provided through the website form.</small></p>"
  ].join("");

  try{
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",
      headers:{"Authorization":"Bearer "+apiKey,"Content-Type":"application/json"},
      body:JSON.stringify({
        from,
        to:[inbox],
        reply_to:email,
        subject:"Sunny Fintech enquiry — "+focus,
        text:textBody,
        html:htmlBody
      }),
      cache:"no-store"
    });
    if(!response.ok){
      return NextResponse.json({error:"The email service could not accept your enquiry. Please try again later."},{status:502});
    }
    return NextResponse.json({ok:true});
  }catch{
    return NextResponse.json({error:"A temporary delivery issue prevented your enquiry from being sent. Please try again later."},{status:502});
  }
}
