import { ImageResponse } from "next/og"
export const size={width:1200,height:630}
export const contentType="image/png"
export default function OpenGraphImage(){return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:"96px",background:"#050505",color:"#FAFAFA",fontFamily:"sans-serif"}}><div style={{fontSize:64,fontWeight:500,letterSpacing:"-3px"}}>Sainath Manda</div><div style={{marginTop:24,fontSize:24,fontFamily:"monospace",color:"#A1A1A1"}}>Backend &amp; Systems Engineer</div></div>,size)}
