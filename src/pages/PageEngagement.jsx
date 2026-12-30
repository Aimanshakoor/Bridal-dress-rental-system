import React from 'react';
import PageCategory from './PageCategory';
import img0 from '../assets/a30.jpg';
import img1 from '../assets/a31.jpg';
import img2 from '../assets/a32.jpg';
import img3 from '../assets/a33.jpg';
import img4 from '../assets/a34.jpg';

export default function PageEngagement() {
 return <PageCategory category='Engagement' dresses={[
  ['Mahpara','15,000',img0,'/dress-details'],
  ['Dil Ara','19,000',img1,'/dress-details'],
  ['Rukhsar','23,000',img2,'/dress-details'],
  ['Anaya','27,000',img3,'/dress-details'],
  ['Zoya','31,000',img4,'/dress-details']
 ]} />;
}
