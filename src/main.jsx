import React from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,Link,Navigate} from 'react-router-dom';
import PageHome from './pages/PageHome';
import PageSignUp from './pages/PageSignUp';
import PageLogIn from './pages/PageLogIn';
import PageForgotPassword from './pages/PageForgotPassword';
import PageDashboard from './pages/PageDashboard';
import PageCollection from './pages/PageCollection';
import PageDressDetails from './pages/PageDressDetails';
import PageAvailability from './pages/PageAvailability';
import PageBooking from './pages/PageBooking';
import PagePayment from './pages/PagePayment';
import PageConfirmation from './pages/PageConfirmation';
import PageMyBookings from './pages/PageMyBookings';
import PageWishlist from './pages/PageWishlist';
import PagePaymentHistory from './pages/PagePaymentHistory';
import PageProfile from './pages/PageProfile';
import PageAdminLogin from './pages/PageAdminLogin';
import PageAdminDashboard from './pages/PageAdminDashboard';
import PageInventory from './pages/PageInventory';
import PageReturns from './pages/PageReturns';
import PageReports from './pages/PageReports';
import PageBarat from './pages/PageBarat';
import PageWalima from './pages/PageWalima';
import PageMehndi from './pages/PageMehndi';
import PageNikkah from './pages/PageNikkah';
import PageMayun from './pages/PageMayun';
import PageEngagement from './pages/PageEngagement';
import PageDressDetailsMehrunisaMaxi from './pages/PageDressDetailsMehrunisaMaxi';
import PageDressDetailsBasantiGharara from './pages/PageDressDetailsBasantiGharara';
import PageDressDetailsNoorjahanPeshwas from './pages/PageDressDetailsNoorjahanPeshwas';
import PageSupplierLogin from './pages/PageSupplierLogin';
import PageSupplierDashboard from './pages/PageSupplierDashboard';
import PageSupplyDress from './pages/PageSupplyDress';
import PageSuppliedDresses from './pages/PageSuppliedDresses';
import PageDeliveryLogin from './pages/PageDeliveryLogin';
import PageDeliveryOrders from './pages/PageDeliveryOrders';
import PageDeliveryStatus from './pages/PageDeliveryStatus';
import PageStaffLogin from './pages/PageStaffLogin';
import PageStaffDashboard from './pages/PageStaffDashboard';
import PageStaffHandover from './pages/PageStaffHandover';
import PageStaffDressCare from './pages/PageStaffDressCare';
const screens=[["home","Home"],["sign-up","Sign up"],["log-in","Log in"],["forgot-password","Forgot password"],["dashboard","Dashboard"],["collection","Collection"],["dress-details","Dress details"],["availability","Availability"],["booking","Booking"],["payment","Payment"],["confirmation","Confirmation"],["my-bookings","My bookings"],["wishlist","Wishlist"],["payment-history","Payment history"],["profile","Profile"],["admin-login","Admin login"],["admin-dashboard","Admin dashboard"],["inventory","Inventory"],["returns","Returns"],["reports","Reports"],["barat","Barat"],["walima","Walima"],["mehndi","Mehndi"],["nikkah","Nikkah"],["mayun","Mayun"],["engagement","Engagement"],["dress-details-mehrunisa-maxi","Dress details · Mehrunisa Maxi"],["dress-details-basanti-gharara","Dress details · Basanti Gharara"],["dress-details-noorjahan-peshwas","Dress details · Noorjahan Peshwas"],["supplier-login","Supplier login"],["supplier-dashboard","Supplier dashboard"],["supply-dress","Supply dress"],["supplied-dresses","Supplied dresses"],["delivery-login","Delivery login"],["delivery-orders","Delivery orders"],["delivery-status","Delivery status"],["staff-login","Staff login"],["staff-dashboard","Staff dashboard"],["staff-handover","Staff handover"],["staff-dress-care","Staff dress care"]];
function All(){return <div style={{padding:20}}><h1>All screens</h1>{screens.map(([p,n])=><p key={p}><Link to={'/'+p}>{n}</Link></p>)}</div>}
createRoot(document.getElementById('root')).render(<HashRouter><Routes>
  <Route path="/home" element={<PageHome/>}/>
  <Route path="/sign-up" element={<PageSignUp/>}/>
  <Route path="/log-in" element={<PageLogIn/>}/>
  <Route path="/forgot-password" element={<PageForgotPassword/>}/>
  <Route path="/dashboard" element={<PageDashboard/>}/>
  <Route path="/collection" element={<PageCollection/>}/>
  <Route path="/dress-details" element={<PageDressDetails/>}/>
  <Route path="/availability" element={<PageAvailability/>}/>
  <Route path="/booking" element={<PageBooking/>}/>
  <Route path="/payment" element={<PagePayment/>}/>
  <Route path="/confirmation" element={<PageConfirmation/>}/>
  <Route path="/my-bookings" element={<PageMyBookings/>}/>
  <Route path="/wishlist" element={<PageWishlist/>}/>
  <Route path="/payment-history" element={<PagePaymentHistory/>}/>
  <Route path="/profile" element={<PageProfile/>}/>
  <Route path="/admin-login" element={<PageAdminLogin/>}/>
  <Route path="/admin-dashboard" element={<PageAdminDashboard/>}/>
  <Route path="/inventory" element={<PageInventory/>}/>
  <Route path="/returns" element={<PageReturns/>}/>
  <Route path="/reports" element={<PageReports/>}/>
  <Route path="/barat" element={<PageBarat/>}/>
  <Route path="/walima" element={<PageWalima/>}/>
  <Route path="/mehndi" element={<PageMehndi/>}/>
  <Route path="/nikkah" element={<PageNikkah/>}/>
  <Route path="/mayun" element={<PageMayun/>}/>
  <Route path="/engagement" element={<PageEngagement/>}/>
  <Route path="/dress-details-mehrunisa-maxi" element={<PageDressDetailsMehrunisaMaxi/>}/>
  <Route path="/dress-details-basanti-gharara" element={<PageDressDetailsBasantiGharara/>}/>
  <Route path="/dress-details-noorjahan-peshwas" element={<PageDressDetailsNoorjahanPeshwas/>}/>
  <Route path="/supplier-login" element={<PageSupplierLogin/>}/>
  <Route path="/supplier-dashboard" element={<PageSupplierDashboard/>}/>
  <Route path="/supply-dress" element={<PageSupplyDress/>}/>
  <Route path="/supplied-dresses" element={<PageSuppliedDresses/>}/>
  <Route path="/delivery-login" element={<PageDeliveryLogin/>}/>
  <Route path="/delivery-orders" element={<PageDeliveryOrders/>}/>
  <Route path="/delivery-status" element={<PageDeliveryStatus/>}/>
  <Route path="/staff-login" element={<PageStaffLogin/>}/>
  <Route path="/staff-dashboard" element={<PageStaffDashboard/>}/>
  <Route path="/staff-handover" element={<PageStaffHandover/>}/>
  <Route path="/staff-dress-care" element={<PageStaffDressCare/>}/>
  <Route path="/screens" element={<All/>}/>
  <Route path="*" element={<Navigate to="/home"/>}/>
</Routes></HashRouter>);
document.addEventListener('click', e => {
  const el = e.target;
  if (el.textContent !== 'View details' || el.closest('a')) return;
  const pages = {
    'Zarnigar Lehenga': '/dress-details',
    'Mehrunisa Maxi': '/dress-details-mehrunisa-maxi',
    'Basanti Gharara': '/dress-details-basanti-gharara',
    'Noorjahan Peshwas': '/dress-details-noorjahan-peshwas',
  };
  const name = [...el.parentElement.children].find(c => pages[c.textContent] && c.style.left === el.style.left);
  if (name) window.location.hash = pages[name.textContent];
});
document.addEventListener('click', e => {
  if (e.target.textContent !== 'Check availability') return;
  e.preventDefault();
  e.stopPropagation();
  const names = {'mehrunisa': 'Mehrunisa Maxi', 'basanti': 'Basanti Gharara', 'noorjahan': 'Noorjahan Peshwas'};
  const key = Object.keys(names).find(k => window.location.hash.includes(k));
  window.location.hash = '/availability?dress=' + encodeURIComponent(names[key] || 'Zarnigar Lehenga');
}, true);