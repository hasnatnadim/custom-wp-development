"use client";
import {useState,type FormEvent} from "react";
export function ConsultationForm(){
 const [copied,setCopied]=useState(false);const [error,setError]=useState("");
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setError("");setCopied(false);const fd=new FormData(e.currentTarget);const brief=["FOREX BROKER TECHNOLOGY — CONSULTATION BRIEF","", "Name: "+fd.get("name"),"Business email: "+fd.get("email"),"Company: "+(fd.get("company")||"Not supplied"),"Project focus: "+fd.get("focus"),"","Project details:",String(fd.get("message")||"")].join("\n");try{await navigator.clipboard.writeText(brief);setCopied(true);e.currentTarget.reset();}catch{setError("Clipboard access was unavailable. Please select and copy your enquiry details manually.");}}
 return <form className="consultation-form" onSubmit={submit}><div className="form-grid">
  <label><span>Your name *</span><input name="name" autoComplete="name" required placeholder="Full name"/></label>
  <label><span>Business email *</span><input name="email" type="email" autoComplete="email" required placeholder="you@company.com"/></label>
  <label><span>Company</span><input name="company" autoComplete="organization" placeholder="Company name"/></label>
  <label><span>What are you planning? *</span><select name="focus" required defaultValue=""><option value="" disabled>Select a project focus</option><option>New brokerage launch</option><option>Platform or CRM setup</option><option>Liquidity and bridge integration</option><option>Website or mobile application</option><option>Company formation coordination</option><option>Existing brokerage review</option><option>Other technology consultation</option></select></label>
  <label className="form-field-full"><span>Tell us about your project *</span><textarea name="message" rows={5} required placeholder="Your current setup, target markets, timeline and the decision you need help with..."/></label>
 </div><div className="form-submit-row"><button className="button button-primary" type="submit">Prepare enquiry brief <span aria-hidden="true">↗</span></button><p>Nothing is sent or stored by this demo form. It prepares a brief and copies it to your clipboard.</p></div>{copied?<p className="form-feedback" role="status">Your consultation brief has been copied. You can now paste it into your preferred email or messaging channel.</p>:null}{error?<p className="form-error" role="alert">{error}</p>:null}</form>;
}
