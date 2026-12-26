import React from 'react';
import {Link} from 'react-router-dom';
import a1_jpg from '../assets/a1.jpg';
import a2_jpg from '../assets/a2.jpg';
import a4_jpg from '../assets/a4.jpg';

export default function PageDressDetails(){
  return (
    <div style={{"position":"relative","width":1440,"height":1024,"margin":"0 auto","overflow":"hidden","background":"rgba(251,246,236,1)","borderRadius":"0px 0px 0px 0px"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":1440,"height":34,"background":"rgba(168,132,58,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":560,"top":9,"width":299,"height":16,"fontSize":13,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Bridal dress rental across Pakistan, prices in PKR"}
      </div>
      <div style={{"position":"absolute","left":0,"top":34,"width":1440,"height":76,"background":"rgba(110,20,35,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <Link to="/home" aria-label={"Noor Bridal"} style={{"position":"absolute","left":48,"top":52,"width":152,"height":39,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":152,"height":39,"fontSize":32,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noor Bridal"}
      </div>
      </Link>
      <Link to="/home" aria-label={"Home"} style={{"position":"absolute","left":720,"top":64,"width":42,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":42,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Home"}
      </div>
      </Link>
      <Link to="/collection" aria-label={"Collection"} style={{"position":"absolute","left":820,"top":64,"width":71,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":71,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Collection"}
      </div>
      </Link>
      <Link to="/wishlist" aria-label={"Wishlist"} style={{"position":"absolute","left":920,"top":64,"width":55,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":55,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Wishlist"}
      </div>
      </Link>
      <Link to="/dashboard" aria-label={"My account"} style={{"position":"absolute","left":1020,"top":64,"width":84,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":84,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"My account"}
      </div>
      </Link>
      <Link to="/log-in" aria-label={"Log in"} style={{"position":"absolute","left":1120,"top":64,"width":44,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":44,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Log in"}
      </div>
      </Link>
      <Link to="/sign-up" aria-label={"Sign up"} style={{"position":"absolute","left":1220,"top":64,"width":54,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":54,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Sign up"}
      </div>
      </Link>
      <Link to="/admin-login" aria-label={"Admin"} style={{"position":"absolute","left":1320,"top":64,"width":45,"height":18,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":45,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Admin"}
      </div>
      </Link>
      <div style={{"position":"absolute","left":0,"top":964,"width":1440,"height":60,"background":"rgba(46,36,36,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":48,"top":986,"width":285,"height":16,"fontSize":13,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noor Bridal  |  Rental policy  |  Contact  |  FAQs"}
      </div>
      <div style={{"position":"absolute","left":48,"top":140,"width":520,"height":660,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a1_jpg})`}}></div>
      <div style={{"position":"absolute","left":48,"top":816,"width":164,"height":130,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a2_jpg})`}}></div>
      <div style={{"position":"absolute","left":226,"top":816,"width":164,"height":130,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a4_jpg})`}}></div>
      <div style={{"position":"absolute","left":404,"top":816,"width":164,"height":130,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a1_jpg})`}}></div>
      <div style={{"position":"absolute","left":640,"top":150,"width":332,"height":58,"fontSize":48,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Zarnigar Lehenga"}
      </div>
      <div style={{"position":"absolute","left":640,"top":235,"width":128,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rent Rs 12,000"}
      </div>
      <div style={{"position":"absolute","left":640,"top":273,"width":154,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Deposit Rs 10,000"}
      </div>
      <div style={{"position":"absolute","left":640,"top":311,"width":249,"height":22,"fontSize":18,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Raw silk, zardozi work, size S"}
      </div>
      <Link to="/availability" aria-label={"Check availability"} style={{"position":"absolute","left":640,"top":380,"width":360,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":360,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":360,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(255,255,255,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Check availability"}
        </div>
      </div>
      </Link>
      <Link to="/wishlist" aria-label={"Add to wishlist"} style={{"position":"absolute","left":640,"top":444,"width":360,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":360,"height":48,"background":"rgba(255,255,255,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":360,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Add to wishlist"}
        </div>
      </div>
      </Link>
      <Link to="/collection" aria-label={"Back"} style={{"position":"absolute","left":640,"top":508,"width":360,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":360,"height":48,"background":"rgba(255,255,255,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":360,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Back"}
        </div>
      </div>
      </Link>
    </div>
  );
}
