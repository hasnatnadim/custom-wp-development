"use client";
import {useRef,type ReactNode,type PointerEvent} from "react";
export function TiltCard({children,className=""}:{children:ReactNode;className?:string}){
 const ref=useRef<HTMLDivElement>(null);
 const move=(e:PointerEvent<HTMLDivElement>)=>{const n=ref.current;if(!n||e.pointerType!=="mouse")return;const r=n.getBoundingClientRect();const x=(e.clientX-r.left)/r.width;const y=(e.clientY-r.top)/r.height;n.style.setProperty("--tilt-x",((.5-y)*7).toFixed(2)+"deg");n.style.setProperty("--tilt-y",((x-.5)*7).toFixed(2)+"deg");n.style.setProperty("--tilt-scale","1.015");};
 const reset=()=>{const n=ref.current;if(!n)return;n.style.setProperty("--tilt-x","0deg");n.style.setProperty("--tilt-y","0deg");n.style.setProperty("--tilt-scale","1");};
 return <div ref={ref} className={"tilt-card "+className} onPointerMove={move} onPointerLeave={reset} onBlur={reset}>{children}</div>;
}
