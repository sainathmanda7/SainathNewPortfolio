"use client"
import { useEffect } from "react"
export function HashOpener(){useEffect(()=>{const openFromHash=()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const row=document.getElementById(id);const details=row?.querySelector("details");if(details)details.open=true;row?.scrollIntoView({block:"start",behavior:"auto"})};openFromHash();window.addEventListener("hashchange",openFromHash);return()=>window.removeEventListener("hashchange",openFromHash)},[]);return null}
