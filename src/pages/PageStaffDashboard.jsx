import React from 'react';
import {Link} from 'react-router-dom';


export default function PageStaffDashboard(){
  return (
    <div style={{"position":"relative","width":1440,"height":1024,"margin":"0 auto","overflow":"hidden","background":"rgba(251,246,236,1)","borderRadius":"0px 0px 0px 0px"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":1440,"height":110,"background":"rgba(110,20,35,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":60,"top":36,"width":169,"height":39,"fontSize":32,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noor Bridal"}
      </div>
      <div style={{"position":"absolute","left":520,"top":27,"width":210,"height":56,"background":"rgba(168,132,58,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":210,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Today"}
        </div>
      </div>
      <Link to="/staff-handover" aria-label={"Handover and return"} style={{"position":"absolute","left":750,"top":27,"width":210,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":210,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":210,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Handover and return"}
        </div>
      </div>
      </Link>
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
      <div style={{"position":"absolute","left":100,"top":160,"width":127,"height":53,"fontSize":44,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Today"}
      </div>
      <div style={{"position":"absolute","left":100,"top":240,"width":400,"height":150,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":132,"top":268,"width":92,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Handovers"}
      </div>
      <div style={{"position":"absolute","left":132,"top":310,"width":32,"height":63,"fontSize":52,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"2"}
      </div>
      <div style={{"position":"absolute","left":520,"top":240,"width":400,"height":150,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":552,"top":268,"width":66,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Returns"}
      </div>
      <div style={{"position":"absolute","left":552,"top":310,"width":25,"height":63,"fontSize":52,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"1"}
      </div>
      <div style={{"position":"absolute","left":940,"top":240,"width":400,"height":150,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":972,"top":268,"width":72,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"To clean"}
      </div>
      <div style={{"position":"absolute","left":972,"top":310,"width":34,"height":63,"fontSize":52,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"3"}
      </div>
      <div style={{"position":"absolute","left":100,"top":430,"width":1240,"height":76,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":100,"top":430,"width":10,"height":76,"background":"rgba(168,132,58,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":140,"top":456,"width":375,"height":25,"fontSize":21,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"BK-1011, Shahana, ready for handover"}
      </div>
      <div style={{"position":"absolute","left":100,"top":522,"width":1240,"height":76,"background":"rgba(255,255,255,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":100,"top":522,"width":10,"height":76,"background":"rgba(168,132,58,1)","borderRadius":"16px 16px 16px 16px"}}></div>
      <div style={{"position":"absolute","left":140,"top":548,"width":323,"height":25,"fontSize":21,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"BK-1002, Seher, return expected"}
      </div>
      <Link to="/staff-handover" aria-label={"Start handover"} style={{"position":"absolute","left":100,"top":644,"width":300,"height":56,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":300,"height":56,"background":"rgba(110,20,35,1)","borderRadius":"28px 28px 28px 28px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":17,"width":300,"height":25,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Start handover"}
        </div>
      </div>
      </Link>
    </div>
  );
}
