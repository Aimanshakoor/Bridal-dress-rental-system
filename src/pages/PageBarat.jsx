import React from 'react';
import PageCategory from './PageCategory';
import img0 from '../assets/a5.jpg';
import img1 from '../assets/a6.jpg';
import img2 from '../assets/a7.jpg';
import img3 from '../assets/a8.jpg';
import img4 from '../assets/a9.jpg';

export default function PageBarat() {
 return <PageCategory category='Barat' dresses={[
  ['Shahana','15,000',img0,'/dress-details'],
  ['Mehr-un-Jahan','19,000',img1,'/dress-details'],
  ['Gul-e-Rana','23,000',img2,'/dress-details'],
  ['Sultanat','27,000',img3,'/dress-details'],
  ['Noor Mahal','31,000',img4,'/dress-details']
 ]} />;
}
