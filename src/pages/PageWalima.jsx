import React from 'react';
import PageCategory from './PageCategory';
import img0 from '../assets/a10.jpg';
import img1 from '../assets/a11.jpg';
import img2 from '../assets/a12.jpg';
import img3 from '../assets/a13.jpg';
import img4 from '../assets/a14.jpg';

export default function PageWalima() {
 return <PageCategory category='Walima' dresses={[
  ['Seher','15,000',img0,'/dress-details'],
  ['Chandni','19,000',img1,'/dress-details'],
  ['Roshanara','23,000',img2,'/dress-details'],
  ['Moti Bagh','27,000',img3,'/dress-details'],
  ['Falak','31,000',img4,'/dress-details']
 ]} />;
}
