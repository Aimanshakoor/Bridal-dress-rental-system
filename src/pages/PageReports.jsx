import React from 'react';
import {Link} from 'react-router-dom';
import a2_jpg from '../assets/a2.jpg';
import a4_jpg from '../assets/a4.jpg';
import a1_jpg from '../assets/a1.jpg';
import a3_jpg from '../assets/a3.jpg';

export default function PageReports(){
  return (
    <div style={{"position":"relative","width":1440,"height":1024,"margin":"0 auto","overflow":"hidden","background":"rgba(251,246,236,1)","borderRadius":"0px 0px 0px 0px"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":260,"height":1024,"background":"rgba(110,20,35,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <Link to="/admin-dashboard" aria-label={"Noor Bridal"} style={{"position":"absolute","left":32,"top":36,"width":133,"height":34,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":133,"height":34,"fontSize":28,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(251,246,236,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noor Bridal"}
      </div>
      </Link>
      <Link to="/admin-dashboard" aria-label={"Dashboard"} style={{"position":"absolute","left":20,"top":110,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Dashboard"}
        </div>
      </div>
      </Link>
      <Link to="/inventory" aria-label={"Inventory"} style={{"position":"absolute","left":20,"top":168,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Inventory"}
        </div>
      </div>
      </Link>
      <Link to="/returns" aria-label={"Returns"} style={{"position":"absolute","left":20,"top":226,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Returns"}
        </div>
      </div>
      </Link>
      <div style={{"position":"absolute","left":20,"top":284,"width":220,"height":48,"background":"rgba(168,132,58,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Reports"}
        </div>
      </div>
      <Link to="/admin-login" aria-label={"Log out"} style={{"position":"absolute","left":20,"top":342,"width":220,"height":48,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":220,"height":48,"background":"rgba(110,20,35,1)","borderRadius":"24px 24px 24px 24px","overflow":"hidden"}}>
        <div style={{"position":"absolute","left":0,"top":15,"width":220,"height":18,"fontSize":15,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(251,246,236,1)","textAlign":"center","whiteSpace":"pre-wrap","lineHeight":1.21}}>
          {"Log out"}
        </div>
      </div>
      </Link>
      <div style={{"position":"absolute","left":310,"top":44,"width":126,"height":48,"fontSize":40,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Reports"}
      </div>
      <div style={{"position":"absolute","left":310,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":332,"top":152,"width":89,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Total dresses"}
      </div>
      <div style={{"position":"absolute","left":332,"top":182,"width":26,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"15"}
      </div>
      <div style={{"position":"absolute","left":585,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":607,"top":152,"width":61,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Bookings"}
      </div>
      <div style={{"position":"absolute","left":607,"top":182,"width":23,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"11"}
      </div>
      <div style={{"position":"absolute","left":860,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":882,"top":152,"width":54,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Pending"}
      </div>
      <div style={{"position":"absolute","left":882,"top":182,"width":16,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"4"}
      </div>
      <div style={{"position":"absolute","left":1135,"top":130,"width":250,"height":120,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":1157,"top":152,"width":119,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(122,106,102,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Revenue (sample)"}
      </div>
      <div style={{"position":"absolute","left":1157,"top":182,"width":99,"height":41,"fontSize":34,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rs 215k"}
      </div>
      <div style={{"position":"absolute","left":310,"top":290,"width":1075,"height":260,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":340,"top":310,"width":66,"height":29,"fontSize":24,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Details"}
      </div>
      <div style={{"position":"absolute","left":340,"top":356,"width":1015,"height":1,"background":"rgba(234,223,207,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":340,"top":376,"width":127,"height":19,"fontSize":16,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Monthly revenue"}
      </div>
      <div style={{"position":"absolute","left":340,"top":416,"width":1015,"height":1,"background":"rgba(234,223,207,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":340,"top":436,"width":132,"height":19,"fontSize":16,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Security deposits"}
      </div>
      <div style={{"position":"absolute","left":340,"top":476,"width":1015,"height":1,"background":"rgba(234,223,207,1)","borderRadius":"0px 0px 0px 0px"}}></div>
      <div style={{"position":"absolute","left":340,"top":496,"width":92,"height":19,"fontSize":16,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Late returns"}
      </div>
      <div style={{"position":"absolute","left":310,"top":580,"width":250,"height":350,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":320,"top":590,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a2_jpg})`}}></div>
      <div style={{"position":"absolute","left":326,"top":832,"width":152,"height":27,"fontSize":22,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Zarnigar Lehenga"}
      </div>
      <div style={{"position":"absolute","left":326,"top":866,"width":133,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rs 12,000 per rental"}
      </div>
      <Link to="/dress-details" aria-label={"View details"} style={{"position":"absolute","left":326,"top":896,"width":81,"height":17,"display":"block","color":"inherit","textDecoration":"none","cursor":"pointer"}}>
      <div style={{"position":"absolute","left":0,"top":0,"width":81,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(168,132,58,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"View details"}
      </div>
      </Link>
      <div style={{"position":"absolute","left":584,"top":580,"width":250,"height":350,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":594,"top":590,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a4_jpg})`}}></div>
      <div style={{"position":"absolute","left":600,"top":832,"width":141,"height":27,"fontSize":22,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Mehrunisa Maxi"}
      </div>
      <div style={{"position":"absolute","left":600,"top":866,"width":131,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rs 17,000 per rental"}
      </div>
      <div style={{"position":"absolute","left":600,"top":896,"width":81,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(168,132,58,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"View details"}
      </div>
      <div style={{"position":"absolute","left":858,"top":580,"width":250,"height":350,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":868,"top":590,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a1_jpg})`}}></div>
      <div style={{"position":"absolute","left":874,"top":832,"width":140,"height":27,"fontSize":22,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Basanti Gharara"}
      </div>
      <div style={{"position":"absolute","left":874,"top":866,"width":135,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rs 22,000 per rental"}
      </div>
      <div style={{"position":"absolute","left":874,"top":896,"width":81,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(168,132,58,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"View details"}
      </div>
      <div style={{"position":"absolute","left":1132,"top":580,"width":250,"height":350,"background":"rgba(255,255,255,1)","borderRadius":"12px 12px 12px 12px"}}></div>
      <div style={{"position":"absolute","left":1142,"top":590,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a2_jpg})`}}></div>
      <div style={{"position":"absolute","left":1148,"top":832,"width":169,"height":27,"fontSize":22,"fontFamily":"'Cormorant Garamond', sans-serif","fontWeight":600,"color":"rgba(46,36,36,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Noorjahan Peshwas"}
      </div>
      <div style={{"position":"absolute","left":1148,"top":866,"width":133,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(110,20,35,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"Rs 27,000 per rental"}
      </div>
      <div style={{"position":"absolute","left":1148,"top":896,"width":81,"height":17,"fontSize":14,"fontFamily":"'Inter', sans-serif","fontWeight":400,"color":"rgba(168,132,58,1)","textAlign":"left","whiteSpace":"pre","lineHeight":1.21}}>
        {"View details"}
      </div>
      <div style={{"position":"absolute","left":321,"top":593,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a1_jpg})`}}></div>
      <div style={{"position":"absolute","left":1141,"top":589,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a4_jpg})`}}></div>
      <div style={{"position":"absolute","left":862,"top":590,"width":241,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a3_jpg})`}}></div>
      <div style={{"position":"absolute","left":594,"top":589,"width":230,"height":230,"backgroundSize":"cover","backgroundPosition":"center","backgroundRepeat":"no-repeat","borderRadius":"12px 12px 12px 12px","backgroundImage":`url(${a2_jpg})`}}></div>
    </div>
  );
}
