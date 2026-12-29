"use client";
import Link from "next/link";
import {useState,type FormEvent} from "react";

export function ConsultationForm(){
 const [submitting,setSubmitting]=useState(false);
 const [sent,setSent]=useState(false);
 const [error,setError]=useState("");

 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(submitting)return;
  setSubmitting(true);
  setSent(false);
  setError("");
  const form=event.currentTarget;
  const data=new FormData(form);
  const payload={
   name:String(data.get("name")||"").trim(),
   email:String(data.get("email")||"").trim(),
   company:String(data.get("company")||"").trim(),
   focus:String(data.get("focus")||""),
   message:String(data.get("message")||"").trim(),
   consent:data.get("consent")==="on",
   website:String(data.get("website")||"")
  };
  try{
   const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
   const result=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(typeof result.error==="string"?result.error:"Your enquiry could not be sent. Please try again.");
   setSent(true);
   form.reset();
  }catch(cause){
   setError(cause instanceof Error?cause.message:"A connection issue prevented your enquiry from being sent. Please try again.");
  }finally{
   setSubmitting(false);
  }
 }

 return <form className="consultation-form" onSubmit={submit}>
  <div className="form-grid">
   <label><span>Your name *</span><input name="name" autoComplete="name" maxLength={100} required placeholder="Full name"/></label>
   <label><span>Business email *</span><input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com"/></label>
   <label><span>Company</span><input name="company" autoComplete="organization" maxLength={140} placeholder="Company name"/></label>
   <label><span>What are you planning? *</span><select name="focus" required defaultValue=""><option value="" disabled>Select a project focus</option><option>New brokerage launch</option><option>Platform or CRM setup</option><option>Liquidity and bridge integration</option><option>Website or mobile application</option><option>Company formation coordination</option><option>Existing brokerage review</option><option>Other technology consultation</option></select></label>
   <label className="form-field-full"><span>Tell us about your project *</span><textarea name="message" rows={5} minLength={20} maxLength={5000} required placeholder="Your current setup, target markets, timeline and the decision you need help with..."/></label>
  </div>
  <label className="form-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
  <label className="form-checkbox"><input name="consent" type="checkbox" required/><span>I agree that Sunny Fintech may use these details to review and respond to this enquiry. I will not include passwords, account credentials or confidential client records. Read the <Link href="/privacy-policy">Privacy Notice</Link>.</span></label>
  <div className="form-submit-row"><button className="button button-primary" type="submit" disabled={submitting}>{submitting?"Sending enquiry…":"Send enquiry"} <span aria-hidden="true">↗</span></button><p>Your details are sent securely to the Sunny Fintech enquiry address configured by the site owner. Please share only information relevant to your project.</p></div>
  {sent?<p className="form-feedback" role="status">Thank you. Your enquiry has been sent successfully. The Sunny Fintech team can now review your project details.</p>:null}
  {error?<p className="form-error" role="alert">{error}</p>:null}
 </form>;
}
