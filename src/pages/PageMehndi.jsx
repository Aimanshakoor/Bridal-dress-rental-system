import React from 'react';
import PageCategory from './PageCategory';
import img0 from '../assets/a15.jpg';
import img1 from '../assets/a16.jpg';
import img2 from '../assets/a17.jpg';
import img3 from '../assets/a18.jpg';
import img4 from '../assets/a19.jpg';

export default function PageMehndi() {
 return <PageCategory category='Mehndi' dresses={[
  ['Basanti','15,000',img0,'/dress-details'],
  ['Gulmohar','19,000',img1,'/dress-details'],
  ['Sabz Pari','23,000',img2,'/dress-details'],
  ['Kesar Rang','27,000',img3,'/dress-details'],
  ['Dholki','31,000',img4,'/dress-details']
 ]} />;
}
