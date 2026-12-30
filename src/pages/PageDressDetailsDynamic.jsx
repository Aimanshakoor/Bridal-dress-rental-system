import React from 'react';
import {Link, useLocation, useParams} from 'react-router-dom';
const assetUrls = import.meta.glob('../assets/*', {eager:true, query:'?url', import:'default'});

const categories = {
  barat: [
    ['Shahana','15,000','../assets/a5.jpg'],['Mehr-un-Jahan','19,000','../assets/a6.jpg'],['Gul-e-Rana','23,000','../assets/a7.jpg'],['Sultanat','27,000','../assets/a8.jpg'],['Noor Mahal','31,000','../assets/a9.jpg']
  ],
  walima: [
    ['Seher','15,000','../assets/a10.jpg'],['Chandni','19,000','../assets/a11.jpg'],['Roshanara','23,000','../assets/a12.jpg'],['Moti Bagh','27,000','../assets/a13.jpg'],['Falak','31,000','../assets/a14.jpg']
  ],
  mehndi: [
    ['Basanti','15,000','../assets/a15.jpg'],['Gulmohar','19,000','../assets/a16.jpg'],['Sabz Pari','23,000','../assets/a17.jpg'],['Kesar Rang','27,000','../assets/a18.jpg'],['Dholki','31,000','../assets/a19.jpg']
  ],
  nikkah: [
    ['Ayat','15,000','../assets/a20.jpg'],['Parizad','19,000','../assets/a21.jpg'],['Safiya','23,000','../assets/a22.jpg'],['Inaya','27,000','../assets/a23.png'],['Haya','31,000','../assets/a24.jpg']
  ],
  mayun: [
    ['Haldi Kiran','15,000','../assets/a25.jpg'],['Champa','19,000','../assets/a26.jpg'],['Zard Gulab','23,000','../assets/a27.jpg'],['Sunehri Dhoop','27,000','../assets/a28.jpg'],['Amaltas','31,000','../assets/a29.jpg']
  ],
  engagement: [
    ['Mahpara','15,000','../assets/a30.jpg'],['Dil Ara','19,000','../assets/a31.jpg'],['Rukhsar','23,000','../assets/a32.jpg'],['Anaya','27,000','../assets/a33.jpg'],['Zoya','31,000','../assets/a34.jpg']
  ]
};
const categoryNames = {barat:'Barat',walima:'Walima',mehndi:'Mehndi',nikkah:'Nikkah',mayun:'Mayun',engagement:'Engagement'};

export default function PageDressDetailsDynamic(){
  const {slug=''} = useParams();
  const location = useLocation();
  const passed = location.state?.dress;
  let dress = passed;
  if (!dress) {
    for (const [key, list] of Object.entries(categories)) {
      for (const [name, price, image] of list) {
        const makeSlug = `${key}-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`;
        if (makeSlug === slug) dress = {name,price,image,category:categoryNames[key],slug};
      }
    }
  }
  if (!dress) return <main className="nb-page"><div className="nb-content"><h1 className="nb-title">Dress not found</h1><Link to="/collection">Back to collection</Link></div></main>;
  const image = typeof dress.image === 'string' && dress.image.startsWith('../assets/') ? assetUrls[dress.image] : dress.image;
  return <main className="nb-page">
    <header className="nb-header"><Link className="nb-brand" to="/home">Noor Bridal</Link><nav className="nb-nav"><Link to="/home">Home</Link><Link to="/collection">Collection</Link><Link to="/wishlist">Wishlist</Link><Link to="/log-in">Log in</Link></nav></header>
    <section className="nb-detail">
      <div className="nb-detail-image"><img src={image} alt={dress.name}/></div>
      <div className="nb-detail-info"><p className="nb-detail-category">{dress.category} collection</p><h1 className="nb-title">{dress.name}</h1><p className="nb-detail-price">Rental price: Rs {dress.price}</p><p>Deposit: To be confirmed at booking</p><p>Original {dress.category} collection dress. Please contact the boutique for size and availability details.</p>
        <Link className="nb-button" to={`/availability?dress=${encodeURIComponent(dress.name)}&category=${encodeURIComponent(dress.category)}`}>Check availability / Book</Link>
        <Link className="nb-detail-back" to={`/${dress.category.toLowerCase()}`}>Back to {dress.category} collection</Link>
      </div>
    </section>
    <footer className="nb-footer">Noor Bridal · Bridal dress rental across Pakistan</footer>
  </main>;
}
