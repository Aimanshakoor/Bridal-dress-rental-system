import React from 'react';
import {Link} from 'react-router-dom';


export default function PageStaffHandover(){
  return (
    <div style={{"position":"relative","width":1440,"height":1024,"margin":"0 auto","overflow":"hidden","background":"rgba(251,246,236,1)","borderRadius":"0px 0px 0px 0px"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":1440,"height":110,"background":"rgba(110,20,35,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":60,"top":36,"width":169,"height":39,"fontSize":32,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noor Bridal"}
      </div>
      <Link to="/staff-dashboard" aria-label={"Today"} style={{"position":"absolute","left":520,"top":27,"width":210,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":210,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":210,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Today"}
        </div>
      </div>
      </Link>
      <div style={{"position":"absolute","left":750,"top":27,"width":210,"height":56,"background":"rgba(168,132,58,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":210,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Handover and return"}
        </div>
      </div>
      <Link to="/staff-dress-care" aria-label={"Dress care"} style={{"position":"absolute","left":980,"top":27,"width":210,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":210,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":210,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Dress care"}
        </div>
      </div>
      </Link>
      <Link to="/staff-login" aria-label={"Log out"} style={{"position":"absolute","left":1240,"top":27,"width":150,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":150,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":150,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Log out"}
        </div>
      </div>
      </Link>
      <div style={{"position":"absolute","left":100,"top":160,"width":429,"height":53,"fontSize":44,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Handover and return"}
      </div>
      <div style={{"position":"absolute","left":100,"top":250,"width":1240,"height":76,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":100,"top":250,"width":10,"height":76,"background":"rgba(168,132,58,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":140,"top":276,"width":275,"height":25,"fontSize":21,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Check customer booking ID"}
      </div>
      <div style={{"position":"absolute","left":100,"top":342,"width":1240,"height":76,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":100,"top":342,"width":10,"height":76,"background":"rgba(168,132,58,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":140,"top":368,"width":291,"height":25,"fontSize":21,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Check dress and accessories"}
      </div>
      <div style={{"position":"absolute","left":100,"top":434,"width":1240,"height":76,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":100,"top":434,"width":10,"height":76,"background":"rgba(168,132,58,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":140,"top":460,"width":176,"height":25,"fontSize":21,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Note any damage"}
      </div>
      <Link to="/staff-dashboard" aria-label={"Dress handed over"} style={{"position":"absolute","left":100,"top":556,"width":300,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":300,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":300,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Dress handed over"}
        </div>
      </div>
      </Link>
      <Link to="/staff-dress-care" aria-label={"Dress returned"} style={{"position":"absolute","left":420,"top":556,"width":300,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":300,"height":56,"background":"rgba(168,132,58,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":300,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Dress returned"}
        </div>
      </div>
      </Link>
    </div>
  );
}
