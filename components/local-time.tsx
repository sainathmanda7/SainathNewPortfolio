"use client"
import { useEffect, useState } from "react"
export function LocalClock() { const [time,setTime]=useState("--:--"); useEffect(()=>{const format=()=>setTime(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date())+" IST"); format(); const timer=window.setInterval(format,30000); return ()=>window.clearInterval(timer)},[]); return <span suppressHydrationWarning>{time}</span> }
