import React from 'react';
import PageCategory from './PageCategory';
import img0 from '../assets/a20.jpg';
import img1 from '../assets/a21.jpg';
import img2 from '../assets/a22.jpg';
import img3 from '../assets/a23.png';
import img4 from '../assets/a24.jpg';

export default function PageNikkah() {
 return <PageCategory category='Nikkah' dresses={[
  ['Ayat','15,000',img0,'/dress-details'],
  ['Parizad','19,000',img1,'/dress-details'],
  ['Safiya','23,000',img2,'/dress-details'],
  ['Inaya','27,000',img3,'/dress-details'],
  ['Haya','31,000',img4,'/dress-details']
 ]} />;
}
