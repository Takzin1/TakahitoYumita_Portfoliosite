
import { ImageResponse } from "next/og"; export const size={width:1200,height:630}; export const contentType="image/png";
export default async function OG(){ return new ImageResponse(<div style={{width:"100%",height:"100%",background:"#FAFAF7",color:"#171717",display:"flex",flexDirection:"column",justifyContent:"center",padding:64}}><div style={{fontSize:28,color:"#8B2332"}}>PROJECT AUTONOMIA</div><div style={{fontSize:56,marginTop:16}}>Research in the field. Build for humanity.</div><div style={{fontSize:28,marginTop:16}}>Takahito Yumita</div></div>, size); }
