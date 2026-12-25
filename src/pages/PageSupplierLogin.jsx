import React from 'react';
import {Link} from 'react-router-dom';


export default function PageSupplierLogin(){
  return (
    <div style={{"position":"relative","width":1440,"height":1024,"margin":"0 auto","overflow":"hidden","background":"rgba(251,246,236,1)","borderRadius":"0px 0px 0px 0px"}}>
      <div style={{"position":"absolute","left":440,"top":210,"width":560,"height":600,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px","boxShadow":"inset 0 0 0 1px rgba(168,132,58,1)"}}></div>
      <div style={{"position":"absolute","left":440,"top":260,"width":560,"height":62,"fontSize":44,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
        {"Noor Bridal"}
      </div>
      <div style={{"position":"absolute","left":440,"top":340,"width":560,"height":34,"fontSize":24,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
        {"Clothing Business login"}
      </div>
      <div style={{"position":"absolute","left":500,"top":410,"width":440,"height":60,"background":"rgba(251,246,236,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":524,"top":430,"width":46,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Email"}
      </div>
      <div style={{"position":"absolute","left":500,"top":490,"width":440,"height":60,"background":"rgba(251,246,236,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":524,"top":510,"width":83,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Password"}
      </div>
      <Link to="/supplier-dashboard" aria-label={"Log in"} style={{"position":"absolute","left":500,"top":600,"width":440,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":440,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":440,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Log in"}
        </div>
      </div>
      </Link>
    </div>
  );
}
