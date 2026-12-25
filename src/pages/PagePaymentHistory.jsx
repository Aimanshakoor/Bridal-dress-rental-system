import React from 'react';
import {Link} from 'react-router-dom';


export default function PagePaymentHistory(){
  return (
    <div style={{"position":"relative","width":1440,"height":1024,"margin":"0 auto","overflow":"hidden","background":"rgba(251,246,236,1)","borderRadius":"0px 0px 0px 0px"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":260,"height":1024,"background":"rgba(110,20,35,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <Link to="/dashboard" aria-label={"Noor Bridal"} style={{"position":"absolute","left":32,"top":36,"width":133,"height":34,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":133,"height":34,"fontSize":28,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noor Bridal"}
      </div>
      </Link>
      <Link to="/dashboard" aria-label={"Dashboard"} style={{"position":"absolute","left":20,"top":110,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Dashboard"}
        </div>
      </div>
      </Link>
      <Link to="/collection" aria-label={"Browse dresses"} style={{"position":"absolute","left":20,"top":168,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Browse dresses"}
        </div>
      </div>
      </Link>
      <Link to="/my-bookings" aria-label={"My bookings"} style={{"position":"absolute","left":20,"top":226,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"My bookings"}
        </div>
      </div>
      </Link>
      <Link to="/wishlist" aria-label={"Wishlist"} style={{"position":"absolute","left":20,"top":284,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Wishlist"}
        </div>
      </div>
      </Link>
      <div style={{"position":"absolute","left":20,"top":342,"width":220,"height":48,"background":"rgba(168,132,58,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Payments"}
        </div>
      </div>
      <Link to="/profile" aria-label={"My profile"} style={{"position":"absolute","left":20,"top":400,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"My profile"}
        </div>
      </div>
      </Link>
      <Link to="/log-in" aria-label={"Log out"} style={{"position":"absolute","left":20,"top":458,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Log out"}
        </div>
      </div>
      </Link>
      <div style={{"position":"absolute","left":310,"top":44,"width":256,"height":48,"fontSize":40,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Payment history"}
      </div>
      <div style={{"position":"absolute","left":310,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":332,"top":152,"width":85,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"My bookings"}
      </div>
      <div style={{"position":"absolute","left":332,"top":182,"width":12,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"1"}
      </div>
      <div style={{"position":"absolute","left":585,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":607,"top":152,"width":97,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Saved dresses"}
      </div>
      <div style={{"position":"absolute","left":607,"top":182,"width":14,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"2"}
      </div>
      <div style={{"position":"absolute","left":860,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":882,"top":152,"width":84,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Amount paid"}
      </div>
      <div style={{"position":"absolute","left":882,"top":182,"width":127,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rs 22,000"}
      </div>
      <div style={{"position":"absolute","left":1135,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":1157,"top":152,"width":43,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Status"}
      </div>
      <div style={{"position":"absolute","left":1157,"top":182,"width":110,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Pending"}
      </div>
      <div style={{"position":"absolute","left":310,"top":290,"width":1075,"height":140,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":340,"top":310,"width":66,"height":29,"fontSize":24,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Details"}
      </div>
      <div style={{"position":"absolute","left":340,"top":356,"width":1015,"height":1,"background":"rgba(234,223,207,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":340,"top":376,"width":226,"height":19,"fontSize":16,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"BK-1011, Rs 22,000, JazzCash"}
      </div>
    </div>
  );
}
