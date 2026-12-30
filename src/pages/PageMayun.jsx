import React from 'react';
import PageCategory from './PageCategory';
import img0 from '../assets/a25.jpg';
import img1 from '../assets/a26.jpg';
import img2 from '../assets/a27.jpg';
import img3 from '../assets/a28.jpg';
import img4 from '../assets/a29.jpg';

export default function PageMayun() {
 return <PageCategory category='Mayun' dresses={[
  ['Haldi Kiran','15,000',img0,'/dress-details'],
  ['Champa','19,000',img1,'/dress-details'],
  ['Zard Gulab','23,000',img2,'/dress-details'],
  ['Sunehri Dhoop','27,000',img3,'/dress-details'],
  ['Amaltas','31,000',img4,'/dress-details']
 ]} />;
}
