window.onerror = function(message, source, lineno, colno, error){
  var box = document.getElementById('errorBanner');
  if(box){
    box.style.display = 'block';
    box.textContent = 'A JavaScript error stopped the page from loading properly:\n\n' +
      'Message: ' + message + '\n' +
      'Line: ' + lineno + ', Column: ' + colno + '\n\n' +
      (error && error.stack ? 'Stack:\n' + error.stack : '') +
      '\n\nPlease screenshot this whole screen and send it back.';
  }
  return false;
};
function icon(name, cls){
  const paths = {
    scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8.5 21 21M8.5 15.5 21 3"/>',
    plate:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    bag:'<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    car:'<path d="M3 13l1.5-5A2 2 0 0 1 6.4 6.5h11.2A2 2 0 0 1 19.5 8l1.5 5"/><rect x="2" y="13" width="20" height="6" rx="2"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
    wrench:'<path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2-2z"/>',
    bolt:'<path d="M13 2 3 14h7l-1 8 10-12h-7z"/>',
    book:'<path d="M4 4h11a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M18 4v16"/>',
    sparkle:'<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>',
    camera:'<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    shirt:'<path d="M8 3 4 6l2 3 2-1v11h8V8l2 1 2-3-4-3-2 2h-4z"/>',
    wifi:'<path d="M2 8.5a16 16 0 0 1 20 0"/><path d="M5.5 12a11 11 0 0 1 13 0"/><path d="M9 15.5a6 6 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',
    printer:'<path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="1"/><path d="M6 17v4h12v-4"/>',
    pharmacy:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 7v10M7 12h10"/>',
    store:'<path d="M4 8 5 3h14l1 5"/><path d="M4 8h16v13H4z"/><path d="M9 21v-6h6v6"/>',
    heart:'<path d="M12 21s-7-4.4-9.5-8.8C1 8.5 2.5 5 6 5c2 0 3.3 1.1 4 2 .7-.9 2-2 4-2 3.5 0 5 3.5 3.5 7.2C19 16.6 12 21 12 21z"/>',
    star:'<path d="M12 2l3 6.5 7 .7-5.3 4.8 1.6 6.9L12 17.8 5.7 21 7.3 14 2 9.2l7-.7z"/>',
    share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.7 15.8 6.3M8.2 13.3l7.6 4.4"/>',
    flag:'<path d="M5 21V4"/><path d="M5 4h13l-3 4 3 4H5"/>',
    moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    map:'<path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .7 3a2 2 0 0 1-.4 2.1L8 10.3a16 16 0 0 0 6 6l1.5-1.5a2 2 0 0 1 2-.4c1 .3 2 .5 3 .7a2 2 0 0 1 1.7 2z"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    trash:'<path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>',
    shield:'<path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/>',
    truck:'<rect x="1" y="7" width="14" height="10" rx="1"/><path d="M15 10h4l3 3v4h-7z"/><circle cx="6" cy="19" r="1.6"/><circle cx="17.5" cy="19" r="1.6"/>',
    briefcase:'<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M2 12h20"/>',
    dumbbell:'<path d="M6.5 6.5 17.5 17.5"/><path d="M4 4l3 3M17 17l3 3M2 8l4-4M20 16l4 4"/><rect x="3" y="9" width="4" height="6" rx="1"/><rect x="17" y="9" width="4" height="6" rx="1"/>'
  };
  return '<svg class="' + (cls||'ic') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (paths[name]||paths.store) + '</svg>';
}

const CATEGORY_GROUPS = [
  {group:'Automotive', icon:'car', subs:['Car Wash','Mechanics','Tyre Shops','Panel Beaters','Auto Electrical','Car Rentals','Towing Services','Car Detailing','Windscreen Repair']},
  {group:'Beauty', icon:'scissors', subs:['Barber','Hair Salon','Nail Technician','Beauty Spa','Massage Therapy','Makeup Artists','Eyelash Extensions','Tattoo Studios','Piercing','Skincare']},
  {group:'Community', icon:'shield', subs:['Security','Churches','NGOs','Funeral Services','Emergency Services']},
  {group:'Creative', icon:'camera', subs:['Photography','Videography','Graphic Design','Printing','Branding','Web Design','Digital Marketing']},
  {group:'Education', icon:'book', subs:['Tutoring','Daycare','Preschools','Driving Schools','Computer Training','Music Lessons']},
  {group:'Events', icon:'calendar', subs:['DJs','MCs','Event Planners','Decor','Event Catering','Sound Hire','Tent Hire','Chairs & Tables Hire','Photobooths']},
  {group:'Food & Drinks', icon:'plate', subs:['Restaurants','Fast Food','Kota Shops','Spaza Shops','Grocery Stores','Bakeries','Cafes','Butcheries','Fruit & Veg','Catering','Ice Cream','Street Food']},
  {group:'Health', icon:'pharmacy', subs:['Doctors','Clinics','Pharmacies','Dentists','Optometrists','Physiotherapists','Mental Health','Veterinary Services']},
  {group:'Home Services', icon:'wrench', subs:['Plumbing','Electrical','Painting','Building & Renovation','Roofing','Tiling','Ceiling Installation','Paving','Welding','Aluminium & Glass','Borehole Services','Pest Control','Appliance Repair','Locksmiths','Gardening','Domestic Services','Cleaning']},
  {group:'Lifestyle', icon:'dumbbell', subs:['Gyms','Personal Trainers','Sports Coaches','Dance Studios','Swimming Lessons']},
  {group:'Logistics', icon:'truck', subs:['Moving & Relocation','Courier Services','Delivery Services','Transport','Taxi Services']},
  {group:'Professional', icon:'briefcase', subs:['Lawyers','Accountants','Tax Services','Insurance','Financial Advisors','Real Estate Agents']},
  {group:'Shopping', icon:'bag', subs:['Clothing Stores','Sneaker Stores','Shoe Stores','Boutiques','Cosmetics','Perfume','Jewellery','Phone Accessories','Furniture','Home Decor']}
];
const CATS = [];
CATEGORY_GROUPS.forEach(function(g){
  g.subs.forEach(function(s){ CATS.push({key:s, icon:g.icon, group:g.group}); });
});
function groupOf(subKey){
  const c = CATS.find(function(x){ return x.key === subKey; });
  return c ? c.group : null;
}

const REVIEW_NAMES = ['Naledi M.','Kagiso T.','Bongani S.','Precious N.','Tumi K.','Ayanda P.','Refilwe L.','Sipho D.'];
const REVIEW_TEXTS = ['Great service, highly recommend!','Very professional and friendly.','Quick response on WhatsApp.','Good value for money.','Will definitely use again.','Exceeded my expectations.'];
function seedReviews(n, ratingBase){
  const arr = [];
  for(let i=0;i<n;i++){
    arr.push({id:i+1, user:REVIEW_NAMES[(i*3)%REVIEW_NAMES.length], rating:Math.max(3,Math.min(5, ratingBase - (i%2))), text:REVIEW_TEXTS[(i*2)%REVIEW_TEXTS.length], date:(i+1)+' weeks ago', reply:null});
  }
  return arr;
}
function P(o){
  return Object.assign({
    id:0, name:'', category:'', catKey:'', icon:'store', avatar:'?', avatarBg:'#111', photo:null, cover:null,
    status:'Open', rating:4.5, location:'Cosmo City', whatsapp:'0610383954',
    approved:true, featured:false, verified:true, date:'Recently', website:'-',
    description:'Quality local service you can trust, based right here in Cosmo City.',
    hours:[['Mon - Fri','08:00 - 18:00'],['Saturday','08:00 - 15:00'],['Sunday','Closed']],
    coords:'-26.0300, 27.9300', workPhotos:[], visits:12, isNew:false, deal:null, reviewsList:[],
    services:[{id:1,name:'Standard Service',price:100,time:30,desc:'',active:true}]
  }, o);
}

const providers = [
  P({id:1,name:"Malume's Kota",category:'Kota Shops',catKey:'Kota Shops',icon:'plate',avatar:'M',avatarBg:'#e2662b',location:'7 Port Louis Crescent',featured:true,rating:4.6,reviewsList:seedReviews(4,5),visits:41,date:'Jul 12',
    services:[{id:1,name:'Kota',price:20,time:10,desc:'Russian, Vienna, polony',active:true}]}),
  P({id:2,name:'DJ BaberShop',category:'Barber',catKey:'Barber',icon:'scissors',avatar:'D',avatarBg:'#9b3ff0',location:'Cosmo Ext 6',featured:true,rating:4.8,reviewsList:seedReviews(6,5),visits:63,date:'Jul 7',
    services:[{id:1,name:'Haircut',price:60,time:30,desc:'Skin fade, line up',active:true}]}),
  P({id:3,name:'M&M Renovations',category:'Building & Renovation',catKey:'Building & Renovation',icon:'wrench',avatar:'MM',avatarBg:'#111',location:'Cosmo City',featured:true,rating:4.4,reviewsList:seedReviews(3,4),visits:28,date:'Jul 4',
    services:[{id:1,name:'Wall Painting',price:350,time:120,desc:'Per room, paint included',active:true}]}),
  P({id:4,name:"Thandi's Braids & Weaves",category:'Hair Salon',catKey:'Hair Salon',icon:'scissors',avatar:'T',avatarBg:'#d6336c',location:'Ext 2, Cosmo City',rating:4.7,reviewsList:seedReviews(5,5),isNew:true,visits:19,
    services:[{id:1,name:'Box Braids',price:250,time:180,desc:'Medium length',active:true}]}),
  P({id:5,name:'Glow Nails Studio',category:'Nail Technician',catKey:'Nail Technician',icon:'scissors',avatar:'G',avatarBg:'#ec4899',location:'Ext 3, Cosmo City',rating:4.5,reviewsList:seedReviews(3,4),isNew:true,visits:15,
    services:[{id:1,name:'Gel Manicure',price:150,time:60,desc:'',active:true}]}),
  P({id:6,name:"Mama Joy's Kitchen",category:'Restaurants',catKey:'Restaurants',icon:'plate',avatar:'MJ',avatarBg:'#e08e0b',location:'Main Road, Cosmo City',rating:4.6,reviewsList:seedReviews(8,5),featured:true,visits:87,
    deal:{title:'10% off orders over R100',code:'COSMO10'},
    services:[{id:1,name:'Sunday Special (7-course)',price:90,time:20,desc:'',active:true}]}),
  P({id:7,name:'Cosmo Fast Bites',category:'Fast Food',catKey:'Fast Food',icon:'plate',avatar:'CF',avatarBg:'#dc2626',location:'Ext 6, Cosmo City',rating:4.2,reviewsList:seedReviews(4,4),visits:34,
    services:[{id:1,name:'Burger & Chips',price:45,time:10,desc:'',active:true}]}),
  P({id:8,name:"Sipho's Spaza",category:'Spaza Shops',catKey:'Spaza Shops',icon:'plate',avatar:'S',avatarBg:'#0891b2',location:'Ext 4, Cosmo City',rating:4.3,reviewsList:seedReviews(3,4),visits:22,
    services:[{id:1,name:'Airtime & Data',price:0,time:1,desc:'All networks',active:true}]}),
  P({id:9,name:'FixIt Motors',category:'Mechanics',catKey:'Mechanics',icon:'car',avatar:'F',avatarBg:'#334155',location:'Cosmo City',rating:4.5,reviewsList:seedReviews(5,5),visits:29,
    services:[{id:1,name:'Full Service',price:850,time:120,desc:'',active:true}]}),
  P({id:10,name:'Sparkle Car Wash',category:'Car Wash',catKey:'Car Wash',icon:'car',avatar:'SC',avatarBg:'#0ea5e9',location:'Ext 6, Cosmo City',rating:4.4,reviewsList:seedReviews(4,4),visits:33,
    deal:{title:'Wash + Vacuum for R60 this weekend',code:'WASH60'},
    services:[{id:1,name:'Full Wash & Vacuum',price:80,time:30,desc:'',active:true}]}),
  P({id:11,name:'PowerFix Electrical',category:'Electrical',catKey:'Electrical',icon:'wrench',avatar:'P',avatarBg:'#eab308',location:'Cosmo City',rating:4.7,reviewsList:seedReviews(6,5),visits:26,
    services:[{id:1,name:'Call-out & Diagnosis',price:300,time:60,desc:'',active:true}]}),
  P({id:12,name:'FlowRight Plumbing',category:'Plumbing',catKey:'Plumbing',icon:'wrench',avatar:'FR',avatarBg:'#2563eb',location:'Cosmo City',rating:4.5,reviewsList:seedReviews(4,4),visits:24,
    services:[{id:1,name:'Leak Repair',price:250,time:45,desc:'',active:true}]}),
  P({id:13,name:'Bright Minds Tutoring',category:'Tutoring',catKey:'Tutoring',icon:'book',avatar:'B',avatarBg:'#7c3aed',location:'Ext 2, Cosmo City',rating:4.9,reviewsList:seedReviews(7,5),isNew:true,visits:38,
    services:[{id:1,name:'Maths & Science (Gr 8-12)',price:150,time:60,desc:'Per session',active:true}]}),
  P({id:14,name:'CleanPro Services',category:'Cleaning',catKey:'Cleaning',icon:'wrench',avatar:'C',avatarBg:'#059669',location:'Cosmo City',rating:4.3,reviewsList:seedReviews(3,4),visits:17,
    services:[{id:1,name:'Home Deep Clean',price:400,time:180,desc:'',active:true}]}),
  P({id:15,name:'Lens & Light Photography',category:'Photography',catKey:'Photography',icon:'camera',avatar:'L',avatarBg:'#111827',location:'Cosmo City',rating:4.8,reviewsList:seedReviews(5,5),featured:true,visits:45,
    services:[{id:1,name:'Event Package (4hrs)',price:1800,time:240,desc:'',active:true}]}),
  P({id:16,name:'Cosmo Events Co',category:'Event Planners',catKey:'Event Planners',icon:'calendar',avatar:'CE',avatarBg:'#be185d',location:'Cosmo City',rating:4.6,reviewsList:seedReviews(4,5),visits:21,
    services:[{id:1,name:'Party Setup & Decor',price:1200,time:240,desc:'',active:true}]}),
  P({id:17,name:'Style Hub Fashion',category:'Boutiques',catKey:'Boutiques',icon:'bag',avatar:'SH',avatarBg:'#db2777',location:'Ext 6, Cosmo City',rating:4.4,reviewsList:seedReviews(3,4),visits:18,
    services:[{id:1,name:'Custom Fit Outfit',price:600,time:0,desc:'',active:true}]}),
  P({id:18,name:'Trendy Threads Boutique',category:'Clothing Stores',catKey:'Clothing Stores',icon:'bag',avatar:'TT',avatarBg:'#9333ea',location:'Main Road, Cosmo City',rating:4.2,reviewsList:seedReviews(2,4),visits:14,
    services:[{id:1,name:'Casual Wear',price:200,time:0,desc:'',active:true}]}),
  P({id:19,name:'SoleMate Shoe Store',category:'Shoe Stores',catKey:'Shoe Stores',icon:'bag',avatar:'SM',avatarBg:'#1e3a8a',location:'Cosmo City',rating:4.3,reviewsList:seedReviews(3,4),visits:16,
    services:[{id:1,name:'School Shoes',price:250,time:0,desc:'',active:true}]}),
  P({id:20,name:'FreshMart Grocers',category:'Grocery Stores',catKey:'Grocery Stores',icon:'plate',avatar:'FM',avatarBg:'#2563EB',location:'Ext 4, Cosmo City',rating:4.5,reviewsList:seedReviews(6,5),featured:true,visits:52,
    services:[{id:1,name:'Weekly Grocery Basket',price:450,time:0,desc:'',active:true}]}),
  P({id:21,name:'Cosmo Net Cafe',category:'Phone Accessories',catKey:'Phone Accessories',icon:'bag',avatar:'N',avatarBg:'#0d9488',location:'Ext 6, Cosmo City',rating:4.1,reviewsList:seedReviews(2,4),visits:11,
    services:[{id:1,name:'Airtime & Data Bundles',price:15,time:1,desc:'All networks',active:true}]}),
  P({id:22,name:'QuickPrint Cosmo',category:'Printing',catKey:'Printing',icon:'camera',avatar:'Q',avatarBg:'#475569',location:'Ext 6, Cosmo City',rating:4.4,reviewsList:seedReviews(3,4),visits:13,
    services:[{id:1,name:'CV Printing (5 pages)',price:20,time:10,desc:'',active:true}]}),
  P({id:23,name:'Cosmo City Pharmacy',category:'Pharmacies',catKey:'Pharmacies',icon:'pharmacy',avatar:'CP',avatarBg:'#dc2626',location:'Main Road, Cosmo City',rating:4.7,reviewsList:seedReviews(5,5),featured:true,visits:58,
    services:[{id:1,name:'Prescription Dispensing',price:0,time:15,desc:'',active:true}]})
];

const testimonials = [
  {name:'Naledi Mokoena', loc:'Ext 4, Cosmo City', text:'Found a plumber in minutes through Cosmo Connect. Fixed my leak the same afternoon!', rating:5},
  {name:'Bongani Sithole', loc:'Ext 6, Cosmo City', text:"As a barber, my bookings have doubled since I listed my shop here.", rating:5},
  {name:'Precious Nkosi', loc:'Cosmo City', text:'Love that I can WhatsApp businesses directly instead of waiting on calls.', rating:4},
  {name:'Tumi Khumalo', loc:'Ext 2, Cosmo City', text:'The reviews actually helped me pick a trustworthy tutor for my daughter.', rating:5}
];

const EMERGENCY_CONTACTS = [
  {name:'SAPS (Police)', number:'10111'},
  {name:'Ambulance (Emergency Medical)', number:'10177'},
  {name:'National Emergency (from cell)', number:'112'},
  {name:'Fire & Rescue Services', number:'10177'},
  {name:'Gender-Based Violence Command Centre', number:'0800428428'}
];

const state = {
  theme:'light',
  providers: providers,
  posts: [
    {id:1,user:'Rebecca Monaheng',date:'22 days ago',category:'Day Care',catKey:'Day Care',tagClass:'tag-home',location:'Ext 6, Cosmo City',title:'Day Care Recommendations?',body:"Are there any private day cares around Cosmo that you can recommend? Looking for one near Ext 4 for my 3 year old.",likes:16,liked:false,comments:6,shares:3,safety:false},
    {id:2,user:'Richard Mogashoa',date:'22 days ago',category:'Rooms to Rent',catKey:'Rooms to Rent',tagClass:'tag-home',location:'Ext 6, Cosmo City',title:'',body:'',likes:0,liked:false,comments:0,shares:0,safety:true}
  ],
  events: [
    {id:1,title:'Cosmo City Market Day',date:'2026-08-23',time:'09:00 - 15:00',location:'Cosmo City Community Hall',description:'Local vendors, food stalls, and live music for the whole family.',rsvps:34},
    {id:2,title:'Youth Soccer Tournament',date:'2026-08-30',time:'10:00 - 16:00',location:'Cosmo City Sports Ground',description:'Under-15 teams from across Cosmo City compete for the community cup.',rsvps:58},
    {id:3,title:'Small Business Workshop',date:'2026-09-06',time:'14:00 - 16:30',location:'Cosmo Connect Hub',description:'Free workshop on growing your business online, hosted by Cosmo Connect.',rsvps:21}
  ],
  announcements: [
    {id:1,title:'Welcome to the new Cosmo Connect!',body:"We've relaunched with bookings, favourites, reviews, and a brand new look. Explore the redesigned directory and let us know what you think.",date:'Today'}
  ],
  bookings: [],
  orders: [],
  favourites: [],
  notifications:[
    {icon:'&#127881;',title:'Cosmo Connect Pro Subscription Activated',body:"Your Pro Monthly subscription is now active. Receipt: CC-20260719-3264",time:'9 days ago'}
  ],
  adminUsers: [
    {name:'Thabo Nkosi', email:'thabo.nkosi@gmail.com', status:'active'},
    {name:'Lindiwe Dlamini', email:'lindiwe.dlamini@gmail.com', status:'active'},
    {name:'Karabo Mahlangu', email:'karabo.m@gmail.com', status:'active'}
  ],
  categoryActive: {},
  dirCategory:null,
  dirGroup:null,
  communityFilter:'All',
  adminTab:'providers',
  adminFilter:'All',
  adminSearch:'',
  dashTab:'overview',
  ordersTab:'requests',
  profileTab:'favourites',
  setupSteps:[
    {key:'profile',label:'Complete Your Profile',desc:'Add a profile photo and business description',done:false},
    {key:'photos',label:'Upload Work Photos',desc:'Showcase your best work in the gallery',done:false},
    {key:'services',label:'List Your Services',desc:'Add your services with pricing so customers know what you offer',done:true},
    {key:'area',label:'Define Your Service Area',desc:'Specify the areas you serve so nearby customers can find you',done:true},
    {key:'whatsapp',label:'Verify WhatsApp Number',desc:'Make sure your WhatsApp number is correct',done:true}
  ],
  setupVisible:true,
  emergencyStatus:'Open',
  profileViewOpen:false,
  listingEditing:false,
  myProviderId:1,
  currentProviderId:null,
  user:null,
  postLoginRedirect:null,
  authMode:'login',
  accounts:[],
  starPick:5,
  announceDismissed:false
};
CATS.forEach(function(c){ state.categoryActive[c.key] = true; });

/* ---------------- CORE NAV / TOAST / THEME ---------------- */
const ADMIN_EMAIL = 'macmillanmuraangwa@gmail.com';
function isAdminUser(user){
  return !!(user && user.email && user.email.toLowerCase() === ADMIN_EMAIL);
}
function showPage(id){
  if(id === 'admin'){
    if(!state.user){
      state.postLoginRedirect = 'admin';
      toast('Please sign in to continue');
      id = 'signin';
    } else if(!isAdminUser(state.user)){
      toast('That page is restricted to the site administrator.');
      id = 'home';
    }
  } else if((id === 'dashboard' || id === 'orders' || id === 'profile') && !state.user){
    state.postLoginRedirect = id;
    toast('Please sign in to continue');
    id = 'signin';
  }
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
  document.getElementById('page-'+id).classList.add('active');
  document.getElementById('menuDrop').classList.remove('open');
  document.getElementById('notifDrop').classList.remove('open');
  document.getElementById('phone').scrollTop = 0;
  window.scrollTo(0,0);
  document.getElementById('searchSuggest').classList.remove('open');
  if(id === 'signin'){
    state.authMode = 'login';
    renderAuthForm();
  }
  if(id === 'directory') renderDirectory();
  if(id === 'admin') renderAdminPanel();
  if(id === 'dashboard') renderDashPanel();
  if(id === 'orders') renderOrdersPanel();
  if(id === 'profile') renderProfilePanel();
}
function toggleDropdown(id, e){
  e.stopPropagation();
  const el = document.getElementById(id);
  const other = id === 'notifDrop' ? 'menuDrop' : 'notifDrop';
  document.getElementById(other).classList.remove('open');
  el.classList.toggle('open');
}
document.addEventListener('click', function(e){
  if(!e.target.closest('.bell-wrap')) document.getElementById('notifDrop').classList.remove('open');
  if(!e.target.closest('.menu-wrap')) document.getElementById('menuDrop').classList.remove('open');
  if(!e.target.closest('.search-wrap')) document.getElementById('searchSuggest').classList.remove('open');
});
let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2400);
}
function toggleTheme(){
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme();
}
function applyTheme(){
  if(state.theme === 'dark'){
    document.documentElement.setAttribute('data-theme','dark');
    document.getElementById('themeToggle').innerHTML = icon('sun');
  } else {
    document.documentElement.removeAttribute('data-theme');
    document.getElementById('themeToggle').innerHTML = icon('moon');
  }
}
function signOut(){}

/* ---------------- NOTIFICATIONS ---------------- */
function renderNotifs(){
  const list = document.getElementById('notifList');
  const badge = document.getElementById('notifBadge');
  if(state.notifications.length === 0){
    list.innerHTML = '<div class="notif-empty">No notifications</div>';
    badge.style.display = 'none';
  } else {
    badge.style.display = 'flex';
    badge.textContent = state.notifications.length;
    let html = '';
    state.notifications.forEach(function(n){
      html += '<div class="notif-item"><div style="font-size:20px;">' + n.icon + '</div><div>' +
        '<div class="title">' + n.title + '</div>' +
        '<div class="body">' + n.body + '</div>' +
        '<div class="time">' + n.time + '</div></div></div>';
    });
    list.innerHTML = html;
  }
}
function clearNotif(){
  state.notifications = [];
  renderNotifs();
  document.getElementById('notifDrop').classList.remove('open');
  toast('Notifications cleared');
}
function pushNotif(title, body){
  state.notifications.unshift({icon:'&#128276;', title:title, body:body, time:'Just now'});
  renderNotifs();
}

/* ---------------- HELPERS ---------------- */
function starsHtml(rating, cls){
  let html = '';
  for(let i=1;i<=5;i++){
    html += icon('star', 'ic ' + (cls||'') + (i<=Math.round(rating)?' active':''));
  }
  return html;
}
function catIconKey(catKey){
  const c = CATS.find(function(x){ return x.key === catKey; });
  return c ? c.icon : 'store';
}
function reviewCount(p){ return p.reviewsList.length; }
function avgRating(p){
  if(p.reviewsList.length === 0) return p.rating;
  const sum = p.reviewsList.reduce(function(s,r){ return s + r.rating; }, 0);
  return sum / p.reviewsList.length;
}
function isFav(id){ return state.favourites.indexOf(id) > -1; }
function toggleFav(id, ev){
  if(ev) ev.stopPropagation();
  const i = state.favourites.indexOf(id);
  if(i > -1){ state.favourites.splice(i,1); toast('Removed from favourites'); }
  else { state.favourites.push(id); toast('Saved to favourites'); }
  renderHome();
  renderDirectory();
  if(state.currentProviderId === id) renderProviderDetail();
}

/* ---------------- HOME: SEARCH ---------------- */
function onHomeSearchInput(){
  const q = document.getElementById('homeSearch').value.trim().toLowerCase();
  const box = document.getElementById('searchSuggest');
  if(q === ''){ box.classList.remove('open'); box.innerHTML=''; return; }
  const matches = state.providers.filter(function(p){
    return p.name.toLowerCase().indexOf(q) > -1 || p.category.toLowerCase().indexOf(q) > -1 ||
      p.services.some(function(s){ return s.name.toLowerCase().indexOf(q) > -1; });
  }).slice(0,5);
  if(matches.length === 0){
    box.innerHTML = '<div class="suggest-row" style="cursor:default;color:var(--gray);">No matches for "' + q + '"</div>';
  } else {
    box.innerHTML = matches.map(function(p){
      return '<div class="suggest-row" onclick="openProvider(' + p.id + ')">' +
        '<div class="suggest-ic">' + icon(p.icon) + '</div>' +
        '<div><div class="suggest-name">' + p.name + '</div><div class="suggest-sub">' + p.category + '</div></div></div>';
    }).join('');
  }
  box.classList.add('open');
}
function goToDirectorySearch(){
  const q = document.getElementById('homeSearch').value.trim();
  showPage('directory');
  document.getElementById('dirSearch').value = q;
  renderDirectory();
}
function renderQuickChips(){
  const top = ['Barber','Hair Salon','Restaurants','Spaza Shops','Mechanics','Tutoring'];
  document.getElementById('quickChips').innerHTML = top.map(function(c){
    return '<div class="chip" onclick="quickChipGo(\'' + c + '\')">' + c + '</div>';
  }).join('');
}
function quickChipGo(cat){
  showPage('directory');
  state.dirGroup = groupOf(cat);
  state.dirCategory = cat;
  renderDirectory();
}

/* ---------------- BUSINESS CARD (carousel style) ---------------- */
function bizCardHTML(p){
  const logoInner = p.photo ? ('<img src="'+p.photo+'" alt="' + p.name + ' logo">') : p.avatar;
  return '<div class="biz-card" onclick="openProvider(' + p.id + ')">' +
    '<div class="biz-cover" style="background:linear-gradient(135deg,' + p.avatarBg + 'cc,' + p.avatarBg + '55);">' +
      (p.isNew ? '<div class="new-badge">New</div>' : '') +
      '<div class="fav-btn' + (isFav(p.id)?' active':'') + '" onclick="toggleFav(' + p.id + ', event)" aria-label="Save to favourites">' + icon('heart') + '</div>' +
      '<div class="biz-logo" style="background:' + p.avatarBg + ';">' + logoInner + '</div>' +
    '</div>' +
    '<div class="biz-body">' +
      '<div class="biz-name">' + p.name + (p.verified?icon('check','ic'):'') + '</div>' +
      '<div class="biz-cat">' + p.category + '</div>' +
      '<div class="biz-meta">' +
        '<div class="biz-rating">' + icon('star') + avgRating(p).toFixed(1) + ' <span style="color:var(--gray-light);font-weight:400;">(' + reviewCount(p) + ')</span></div>' +
        '<div class="biz-status"><span class="dot"></span>' + p.status + '</div>' +
      '</div>' +
    '</div></div>';
}

/* ---------------- HOME RENDER ---------------- */
function renderAnnounceBanner(){
  const box = document.getElementById('announceBanner');
  if(state.announceDismissed || state.announcements.length === 0){ box.innerHTML=''; return; }
  const a = state.announcements[0];
  box.innerHTML = '<div class="announce-banner">' +
    '<div class="ic">' + icon('flag') + '</div>' +
    '<div class="txt"><b>' + a.title + '</b>' + a.body + '</div>' +
    '<div class="announce-close" onclick="dismissAnnounce()">&times;</div></div>';
}
function dismissAnnounce(){ state.announceDismissed = true; renderAnnounceBanner(); }

function openGroupInDirectory(group){
  showPage('directory');
  state.dirGroup = group;
  state.dirCategory = null;
  renderDirectory();
}
function renderFeaturedCarousel(){
  const list = state.providers.filter(function(p){ return p.featured; });
  document.getElementById('featuredCarousel').innerHTML = list.map(bizCardHTML).join('');
}
function renderRecentCarousel(){
  const list = state.providers.filter(function(p){ return p.isNew; });
  document.getElementById('recentCarousel').innerHTML = list.length ? list.map(bizCardHTML).join('') :
    '<div style="padding:20px;color:var(--gray);">No new listings this week.</div>';
}
function renderRecommendCarousel(){
  const section = document.getElementById('recommendSection');
  let recs = [];
  if(state.favourites.length > 0){
    const favCats = state.favourites.map(function(id){
      const p = state.providers.find(function(x){ return x.id === id; });
      return p ? p.catKey : null;
    });
    recs = state.providers.filter(function(p){
      return favCats.indexOf(p.catKey) > -1 && state.favourites.indexOf(p.id) === -1;
    }).sort(function(a,b){ return avgRating(b) - avgRating(a); }).slice(0,6);
  }
  if(recs.length === 0){
    recs = state.providers.slice().sort(function(a,b){ return avgRating(b) - avgRating(a); }).slice(0,6);
  }
  section.style.display = 'block';
  document.getElementById('recommendCarousel').innerHTML = recs.map(bizCardHTML).join('');
}
function renderDealsCarousel(){
  const deals = state.providers.filter(function(p){ return p.deal; });
  document.getElementById('dealsCarousel').innerHTML = deals.length ? deals.map(function(p){
    return '<div class="deal-card" onclick="openProvider(' + p.id + ')">' +
      '<span class="deal-badge">Limited time</span>' +
      '<div><div class="deal-title">' + p.deal.title + '</div><div class="deal-biz">' + p.name + '</div></div></div>';
  }).join('') : '<div style="padding:20px;color:var(--gray);">No active deals right now.</div>';
}
function renderTestimonials(){
  document.getElementById('testimonialsCarousel').innerHTML = testimonials.map(function(t){
    return '<div class="testi-card">' +
      '<div class="testi-stars">' + starsHtml(t.rating) + '</div>' +
      '<div class="testi-text">"' + t.text + '"</div>' +
      '<div class="testi-user"><div class="testi-avatar">' + t.name.charAt(0) + '</div>' +
      '<div><div class="testi-name">' + t.name + '</div><div class="testi-loc">' + t.loc + '</div></div></div></div>';
  }).join('');
}
function renderHome(){
  renderAnnounceBanner();
  renderQuickChips();
  renderFeaturedCarousel();
  renderRecentCarousel();
  renderRecommendCarousel();
  renderDealsCarousel();
  renderTestimonials();
}

/* ---------------- DIRECTORY ---------------- */
function listCardHTML(p){
  const logoInner = p.photo ? ('<img src="'+p.photo+'" alt="' + p.name + ' logo">') : p.avatar;
  return '<div class="list-card" onclick="openProvider(' + p.id + ')">' +
    '<div class="list-card-top">' +
      '<div class="list-logo" style="background:' + p.avatarBg + ';">' + logoInner + '</div>' +
      '<div style="flex:1;">' +
        '<div class="list-name">' + p.name + (p.verified?icon('check','ic'):'') + '</div>' +
        '<div class="list-cat">' + p.category + '</div>' +
        '<div class="list-tags">' +
          '<span class="badge-pill open">' + p.status + '</span>' +
          (p.isNew ? '<span class="badge-pill new">New</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="fav-btn' + (isFav(p.id)?' active':'') + '" style="position:static;" onclick="toggleFav(' + p.id + ', event)" aria-label="Save">' + icon('heart') + '</div>' +
    '</div>' +
    '<div class="list-foot">' +
      '<div class="list-loc">' + icon('map') + p.location + '</div>' +
      '<div class="list-rating">' + icon('star') + avgRating(p).toFixed(1) + ' (' + reviewCount(p) + ')</div>' +
    '</div></div>';
}
function renderDirCatFilter(){
  let html = '<div class="filter-pill' + (!state.dirGroup?' active':'') + '" onclick="setDirGroup(null)">All</div>';
  html += CATEGORY_GROUPS.map(function(g){
    return '<div class="filter-pill' + (state.dirGroup===g.group?' active':'') + '" onclick="setDirGroup(\'' + g.group + '\')">' + g.group + '</div>';
  }).join('');
  document.getElementById('dirCatFilter').innerHTML = html;

  const subBox = document.getElementById('dirSubFilter');
  if(!state.dirGroup){
    subBox.innerHTML = '';
    subBox.style.display = 'none';
    return;
  }
  subBox.style.display = 'flex';
  const g = CATEGORY_GROUPS.find(function(x){ return x.group === state.dirGroup; });
  let subHtml = '<div class="filter-pill' + (!state.dirCategory?' active':'') + '" onclick="setDirCategory(null)">All ' + g.group + '</div>';
  subHtml += g.subs.map(function(s){
    return '<div class="filter-pill' + (state.dirCategory===s?' active':'') + '" onclick="setDirCategory(\'' + s + '\')">' + s + '</div>';
  }).join('');
  subBox.innerHTML = subHtml;
}
function setDirGroup(group){
  state.dirGroup = group;
  state.dirCategory = null;
  renderDirectory();
}
function setDirCategory(key){
  state.dirCategory = key;
  renderDirectory();
}
function renderDirectory(){
  renderDirCatFilter();
  const q = (document.getElementById('dirSearch').value || '').toLowerCase();
  const list = state.providers.filter(function(p){
    const matchGroup = !state.dirGroup || groupOf(p.catKey) === state.dirGroup;
    const matchCat = !state.dirCategory || p.catKey === state.dirCategory;
    const matchQ = !q || p.name.toLowerCase().indexOf(q) > -1 || p.category.toLowerCase().indexOf(q) > -1 ||
      p.location.toLowerCase().indexOf(q) > -1 || p.services.some(function(s){ return s.name.toLowerCase().indexOf(q) > -1; });
    return matchGroup && matchCat && matchQ && p.approved;
  });
  const label = state.dirCategory || state.dirGroup;
  document.getElementById('directoryCount').textContent = list.length + ' business' + (list.length===1?'':'es') + (label ? ' in ' + label : ' in Cosmo City');
  document.getElementById('directoryList').innerHTML = list.length ? list.map(listCardHTML).join('') :
    '<div class="empty-state">No businesses match your search. Try a different keyword or category.</div>';
}

/* ---------------- PROVIDER DETAIL ---------------- */
function myProviderById(id){ return state.providers.find(function(x){ return x.id === id; }); }
function openProvider(id){
  state.currentProviderId = id;
  const p = myProviderById(id);
  if(p){ p.visits = (p.visits||0) + 1; }
  showPage('provider');
  renderProviderDetail();
  window.scrollTo(0,0);
}
function trackClick(id){
  const p = myProviderById(id);
  if(p) toast('Opening WhatsApp for ' + p.name + '...');
}
function renderProviderDetail(){
  const p = myProviderById(state.currentProviderId);
  const box = document.getElementById('providerDetailBox');
  if(!p){ box.innerHTML = '<div class="card-block">Business not found.</div>'; return; }
  const logoInner = p.photo ? ('<img src="'+p.photo+'" alt="' + p.name + ' logo">') : p.avatar;
  const waMsg = encodeURIComponent('Hi ' + p.name + ', I found you on Cosmo Connect and am interested in your services.');
  const telNumber = '+27' + p.whatsapp.replace(/^0/,'');

  const galleryHtml = p.workPhotos.length ? p.workPhotos.map(function(src){
    return '<img class="gallery-thumb" src="' + src + '" loading="lazy" alt="' + p.name + ' photo">';
  }).join('') : '<div class="gallery-thumb ph">' + icon('camera') + '</div><div class="gallery-thumb ph">' + icon('camera') + '</div><div class="gallery-thumb ph">' + icon('camera') + '</div>';

  const hoursHtml = p.hours.map(function(h){
    return '<div class="hours-row"><span class="d">' + h[0] + '</span><span class="t">' + h[1] + '</span></div>';
  }).join('');

  const activeServices = p.services.filter(function(s){ return s.active; });
  const servicesHtml = activeServices.length ? activeServices.map(function(s){
    return '<div class="menu-item-row"><div class="img-ph">' + icon('store') + '</div>' +
      '<div style="flex:1;min-width:150px;"><div class="menu-name">' + s.name + '</div>' +
      '<div class="menu-meta"><span class="menu-price">R' + s.price + '</span><span>' + s.time + 'min</span><span>' + s.desc + '</span></div></div></div>';
  }).join('') : '<p style="color:var(--gray);font-size:13.5px;">No services listed yet.</p>';

  const reviewsHtml = p.reviewsList.length ? p.reviewsList.map(function(r){
    return '<div class="review-item">' +
      '<div class="review-top"><div class="review-user"><div class="review-avatar">' + r.user.charAt(0) + '</div>' +
      '<div><div class="review-name">' + r.user + '</div><div class="review-date">' + r.date + '</div></div></div>' +
      '<div class="review-stars">' + starsHtml(r.rating) + '</div></div>' +
      '<div class="review-text">' + r.text + '</div>' +
      (r.reply ? '<div class="review-reply"><b>' + p.name + ':</b> ' + r.reply + '</div>' : '') +
      '</div>';
  }).join('') : '<p style="color:var(--gray);font-size:13.5px;">No reviews yet. Be the first to review!</p>';

  const dealHtml = p.deal ? '<div class="deal-strip">' + icon('flag') + p.deal.title + '</div>' : '';

  box.innerHTML =
    '<div class="pcover" style="background:linear-gradient(135deg,' + p.avatarBg + ',' + p.avatarBg + 'aa);">' +
      '<div class="actions">' +
        '<div class="icon-round" onclick="shareProvider(' + p.id + ')" aria-label="Share">' + icon('share') + '</div>' +
        '<div class="icon-round' + (isFav(p.id)?' active':'') + '" onclick="toggleFav(' + p.id + ')" aria-label="Save">' + icon('heart') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="plogo-wrap"><div class="plogo" style="background:' + p.avatarBg + ';">' + logoInner + '</div></div>' +
    '<div class="pdetail-body">' +
      '<div class="pname-lg">' + p.name + (p.verified?icon('check'):'') + '</div>' +
      '<div class="list-tags" style="margin-bottom:12px;"><span class="badge-pill open">' + p.status + '</span><span style="color:var(--gray);font-size:13px;">' + p.category + '</span></div>' +
      '<div class="prating-row"><div class="stars">' + starsHtml(avgRating(p)) + '</div><div class="txt">' + avgRating(p).toFixed(1) + ' (' + reviewCount(p) + ' reviews)</div></div>' +
      '<div class="pdetail-loc">' + icon('map') + p.location + ' &middot; <a href="https://www.google.com/maps/search/' + encodeURIComponent(p.location + ' Cosmo City') + '" target="_blank">Get directions</a></div>' +
      '<div class="action-row">' +
        '<a class="action-btn whatsapp" href="https://wa.me/27' + p.whatsapp.replace(/^0/,'') + '?text=' + waMsg + '" target="_blank" onclick="trackClick(' + p.id + ')">' + icon('phone') + 'WhatsApp</a>' +
        '<a class="action-btn" href="tel:' + telNumber + '">' + icon('phone') + 'Call</a>' +
        '<div class="action-btn book" onclick="toggleBookingForm()">' + icon('calendar') + 'Book Now</div>' +
      '</div>' +
    '</div>' +
    dealHtml +
    '<div class="booking-box hidden" id="bookingBox">' +
      '<h3 style="font-size:16px;font-weight:800;margin:0 0 12px;">Book ' + p.name + '</h3>' +
      '<div class="row-2"><div class="field"><label>Date</label><input type="date" id="bookDate"></div><div class="field"><label>Time</label><input type="time" id="bookTime"></div></div>' +
      '<div class="field"><label>Note (optional)</label><textarea id="bookNote" placeholder="Anything the business should know"></textarea></div>' +
      '<button class="btn btn-primary" onclick="submitBooking(' + p.id + ')">Confirm Booking</button>' +
    '</div>' +
    '<div class="card-block"><h3>Gallery</h3><div class="gallery-row">' + galleryHtml + '</div></div>' +
    '<div class="card-block"><h3>About</h3><p style="font-size:13.5px;color:var(--gray);line-height:1.6;margin:0;">' + p.description + '</p></div>' +
    '<div class="card-block"><h3>Opening Hours</h3>' + hoursHtml + '</div>' +
    '<div class="card-block"><h3>Menu &amp; Pricing</h3>' + servicesHtml + '</div>' +
    '<div class="card-block">' +
      '<div class="row-between"><h3 style="margin:0;">Reviews</h3><button class="small-btn" onclick="toggleReviewForm()">Write a review</button></div>' +
      '<div class="booking-box hidden" id="reviewForm" style="margin:0 0 16px;padding:14px;">' +
        '<div class="star-picker" id="starPicker"></div>' +
        '<div class="field" style="margin-bottom:10px;"><textarea id="reviewText" placeholder="Share your experience..."></textarea></div>' +
        '<button class="btn btn-primary" onclick="submitReview(' + p.id + ')">Submit Review</button>' +
      '</div>' +
      reviewsHtml +
    '</div>' +
    '<div style="padding:0 20px 10px;text-align:center;"><span style="color:var(--danger);font-size:13px;font-weight:600;cursor:pointer;" onclick="reportListing(' + p.id + ')">Report this listing</span></div>';

  renderStarPicker();
}
function toggleBookingForm(){
  document.getElementById('bookingBox').classList.toggle('hidden');
}
function toggleReviewForm(){
  document.getElementById('reviewForm').classList.toggle('hidden');
}
function renderStarPicker(){
  state.starPick = 5;
  const box = document.getElementById('starPicker');
  if(!box) return;
  box.innerHTML = [1,2,3,4,5].map(function(i){
    return '<span onclick="setStarPick(' + i + ')">' + icon('star', i<=state.starPick?'active':'') + '</span>';
  }).join('');
}
function setStarPick(i){
  state.starPick = i;
  document.getElementById('starPicker').innerHTML = [1,2,3,4,5].map(function(n){
    return '<span onclick="setStarPick(' + n + ')">' + icon('star', n<=state.starPick?'active':'') + '</span>';
  }).join('');
}
function submitReview(providerId){
  const text = document.getElementById('reviewText').value.trim();
  if(!text){ toast('Please write a few words about your experience'); return; }
  const p = myProviderById(providerId);
  const reviewerName = state.user ? state.user.name : 'Anonymous Resident';
  p.reviewsList.unshift({id:Date.now(), user:reviewerName, rating:state.starPick, text:text, date:'Just now', reply:null});
  toast('Review posted &mdash; thank you!');
  renderProviderDetail();
}
function shareProvider(id){
  const p = myProviderById(id);
  const shareData = {title:p.name + ' - Cosmo Connect', text:'Check out ' + p.name + ' on Cosmo Connect', url:location.href};
  if(navigator.share){
    navigator.share(shareData).catch(function(){});
  } else {
    toast('Link copied &mdash; share ' + p.name + ' with a friend!');
  }
}
function reportListing(id){
  const p = myProviderById(id);
  if(confirm('Report "' + p.name + '" as a fake or problem listing?')){
    toast('Thanks &mdash; our team will review this listing.');
  }
}
function sendEnquiryFor(id){
  const p = myProviderById(id);
  showPage('need');
  document.getElementById('needDetails').value = 'Enquiry for ' + p.name + ': ';
  document.getElementById('needLocation').value = p.location;
  document.getElementById('needDetails').focus();
}

/* ---------------- BOOKINGS ---------------- */
function submitBooking(providerId){
  const date = document.getElementById('bookDate').value;
  const time = document.getElementById('bookTime').value;
  const note = document.getElementById('bookNote').value.trim();
  if(!date || !time){ toast('Please choose a date and time'); return; }
  const p = myProviderById(providerId);
  state.bookings.unshift({
    id: Date.now(), providerId: providerId, providerName: p.name, date: date, time: time,
    note: note, status: 'Pending', userName: state.user ? state.user.name : 'Guest'
  });
  toggleBookingForm();
  toast('Booking request sent to ' + p.name);
  pushNotif('Booking sent to ' + p.name, 'Waiting for the business to confirm your booking on ' + date + ' at ' + time + '.');
}

/* ---------------- I NEED IT NOW ---------------- */
function populateNeedCategories(){
  const sel = document.getElementById('needCategory');
  let html = '<option value="">Select a category</option>';
  html += CATEGORY_GROUPS.map(function(g){
    return '<optgroup label="' + g.group + '">' + g.subs.map(function(s){
      return '<option>' + s + '</option>';
    }).join('') + '</optgroup>';
  }).join('');
  sel.innerHTML = html;
}
function submitNeed(){
  const name = document.getElementById('needName');
  const phone = document.getElementById('needPhone');
  const cat = document.getElementById('needCategory');
  const details = document.getElementById('needDetails');
  const loc = document.getElementById('needLocation');
  let valid = true;
  const checks = [
    ['needName', name.value.trim()!==''],
    ['needPhone', /^[0-9+ ]{7,15}$/.test(phone.value.trim())],
    ['needCategory', cat.value!==''],
    ['needDetails', details.value.trim()!=='']
  ];
  checks.forEach(function(pair){
    const id = pair[0], ok = pair[1];
    document.getElementById(id).classList.toggle('err', !ok);
    document.getElementById('err-'+id).classList.toggle('show', !ok);
    if(!ok) valid = false;
  });
  if(!valid) return;

  const newPost = {
    id: Date.now(), user: name.value.trim(), date: 'Just now', category: cat.value, catKey: cat.value,
    tagClass: 'tag-home', location: loc.value.trim() || 'Cosmo City', title: cat.value + ' needed',
    body: details.value.trim(), likes:0, liked:false, comments:0, shares:0, safety:false
  };
  state.posts.unshift(newPost);
  state.orders.unshift({
    id: newPost.id, title: cat.value + ' request', details: details.value.trim(),
    location: newPost.location, status: 'Pending', date: 'Just now'
  });

  document.getElementById('needSuccess').classList.add('show');
  toast('Request sent to the community');
  [name,phone,cat,details,loc].forEach(function(el){ el.value=''; });
  [name,phone,cat,details].forEach(function(el){ el.classList.remove('err'); });

  setTimeout(function(){
    document.getElementById('needSuccess').classList.remove('show');
    showPage('community');
    renderCommunity();
  }, 900);
}

/* ---------------- COMMUNITY REQUESTS ---------------- */
function renderCommunityFilters(){
  const counts = {};
  state.posts.forEach(function(p){ counts[p.catKey] = (counts[p.catKey]||0)+1; });
  let html = '<div class="filter-pill ' + (state.communityFilter==='All'?'active':'') + '" onclick="setCommunityFilter(\'All\')">All (' + state.posts.length + ')</div>';
  Object.keys(counts).forEach(function(c){
    html += '<div class="filter-pill ' + (state.communityFilter===c?'active':'') + '" onclick="setCommunityFilter(\'' + c + '\')">' + c + ' ' + counts[c] + '</div>';
  });
  document.getElementById('communityFilters').innerHTML = html;
}
function setCommunityFilter(c){
  state.communityFilter = c;
  renderCommunity();
}
function postCardHTML(p){
  if(p.safety){
    return '<div class="list-card" style="cursor:default;"><div class="pdetail-body" style="padding:14px;">' +
      '<div class="post-user-row" style="display:flex;gap:10px;align-items:center;margin-bottom:10px;">' +
      '<div class="review-avatar">' + p.user.charAt(0) + '</div>' +
      '<div><div style="font-weight:700;font-size:14.5px;">' + p.user + '</div><div style="color:var(--gray);font-size:12.5px;">' + p.date + '</div></div></div>' +
      '<div class="badge-pill new" style="margin-bottom:10px;display:inline-block;">' + p.category + '</div>' +
      '<div class="announce-banner" style="margin:0;background:#fff4de;border-color:#f2d99b;">' +
      '<div class="ic" style="color:#a06400;">' + icon('flag') + '</div>' +
      '<div class="txt" style="color:#a06400;"><b>Safety Alert</b>The contact person mentioned in this post doesn\'t match the account holder. Always verify the listing in person before making any payment.</div></div>' +
      '</div></div>';
  }
  const waMsg = encodeURIComponent('Hi ' + p.user + ', I saw your post on Cosmo Connect.');
  return '<div class="list-card" style="cursor:default;"><div class="pdetail-body" style="padding:14px;">' +
    '<div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;">' +
    '<div class="review-avatar">' + p.user.charAt(0) + '</div>' +
    '<div><div style="font-weight:700;font-size:14.5px;">' + p.user + '</div><div style="color:var(--gray);font-size:12.5px;">' + p.date + '</div></div></div>' +
    '<div class="list-tags" style="margin-bottom:10px;"><span class="badge-pill open">' + p.category + '</span><span style="color:var(--gray);font-size:12.5px;">' + p.location + '</span></div>' +
    '<div style="font-weight:800;font-size:16px;margin-bottom:4px;">' + p.title + '</div>' +
    '<div style="font-size:13.5px;color:var(--gray);line-height:1.5;margin-bottom:12px;">' + p.body + '</div>' +
    '<a class="btn" style="width:100%;background:var(--whatsapp);color:#fff;margin-bottom:10px;text-decoration:none;" href="https://wa.me/27610383954?text=' + waMsg + '" target="_blank">WhatsApp ' + p.user + '</a>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--border);padding-top:10px;">' +
    '<div style="display:flex;gap:16px;color:var(--gray);font-size:13px;">' +
    '<span onclick="toggleLike(' + p.id + ')" style="cursor:pointer;">Like ' + p.likes + '</span>' +
    '<span onclick="toast(\'Comments coming soon\')" style="cursor:pointer;">Comment ' + p.comments + '</span>' +
    '<span onclick="sharePost(' + p.id + ')" style="cursor:pointer;">Share ' + p.shares + '</span>' +
    '<span onclick="reportPost(' + p.id + ')" style="cursor:pointer;color:var(--danger);">Report</span></div>' +
    '</div></div></div>';
}
function toggleLike(id){
  const p = state.posts.find(function(x){ return x.id===id; });
  p.liked = !p.liked;
  p.likes += p.liked ? 1 : -1;
  renderCommunity();
}
function sharePost(id){ toast('Link copied to clipboard'); }
function reportPost(id){
  if(confirm('Report this post to moderators?')) toast('Post reported. Thank you.');
}
function renderCommunity(){
  renderCommunityFilters();
  const list = state.communityFilter === 'All' ? state.posts : state.posts.filter(function(p){ return p.catKey===state.communityFilter; });
  const container = document.getElementById('communityPosts');
  container.innerHTML = list.length ? list.map(postCardHTML).join('') : '<div class="empty-state">No requests in this category yet.</div>';
}

/* ---------------- DEALS / EVENTS / LOST&FOUND / EMERGENCY / ANNOUNCEMENTS PAGES ---------------- */
function renderDealsPage(){
  const deals = state.providers.filter(function(p){ return p.deal; });
  document.getElementById('dealsList').innerHTML = deals.length ? deals.map(function(p){
    return '<div class="order-card" style="cursor:pointer;" onclick="openProvider(' + p.id + ')">' +
      '<div class="order-top"><div class="order-title">' + p.deal.title + '</div><span class="badge-pill new">Limited time</span></div>' +
      '<div class="order-body">' + p.name + ' &middot; ' + p.category + '</div>' +
      '<div class="order-meta">Code: ' + p.deal.code + '</div></div>';
  }).join('') : '<div class="empty-state">No active deals right now. Check back soon!</div>';
}
function renderEventsPage(){
  document.getElementById('eventsList').innerHTML = state.events.map(function(e){
    const d = new Date(e.date + 'T00:00:00');
    const mon = d.toLocaleString('en-US',{month:'short'});
    const day = d.getDate();
    return '<div class="event-card">' +
      '<div class="event-date"><span class="mon">' + mon + '</span><span class="day">' + day + '</span></div>' +
      '<div style="flex:1;"><div class="event-title">' + e.title + '</div>' +
      '<div class="event-meta">' + e.time + ' &middot; ' + e.location + '</div>' +
      '<div style="font-size:13px;color:var(--gray);margin-bottom:10px;">' + e.description + '</div>' +
      '<button class="small-btn green" onclick="rsvpEvent(' + e.id + ')">RSVP (' + e.rsvps + ' going)</button></div></div>';
  }).join('');
}
function rsvpEvent(id){
  const e = state.events.find(function(x){ return x.id===id; });
  e.rsvps += 1;
  toast("You're going to " + e.title + "!");
  renderEventsPage();
}
function renderEmergencyPage(){
  document.getElementById('emergencyList').innerHTML = EMERGENCY_CONTACTS.map(function(c){
    return '<a class="emerg-card" href="tel:' + c.number + '">' +
      '<div class="emerg-left"><div class="emerg-ic">' + icon('phone') + '</div>' +
      '<div><div class="emerg-name">' + c.name + '</div><div class="emerg-num">' + c.number + '</div></div></div>' +
      '<span class="emerg-call">Call</span></a>';
  }).join('');
}
function renderAnnouncementsPage(){
  document.getElementById('announcementsList').innerHTML = state.announcements.length ? state.announcements.map(function(a){
    return '<div class="order-card"><div class="order-title" style="margin-bottom:6px;">' + a.title + '</div>' +
      '<div class="order-body">' + a.body + '</div><div class="order-meta">' + a.date + '</div></div>';
  }).join('') : '<div class="empty-state">No announcements yet.</div>';
}

/* ---------------- MY ORDERS (Requests + Bookings) ---------------- */
function renderOrdersTabs(){
  const tabs = [['requests','Requests'],['bookings','Bookings']];
  document.getElementById('ordersTabs').innerHTML = tabs.map(function(t){
    return '<div class="tab-btn ' + (state.ordersTab===t[0]?'active':'') + '" onclick="setOrdersTab(\'' + t[0] + '\')">' + t[1] + '</div>';
  }).join('');
}
function setOrdersTab(t){ state.ordersTab = t; renderOrdersPanel(); }
function renderOrdersPanel(){
  renderOrdersTabs();
  const panel = document.getElementById('ordersPanel');
  if(state.ordersTab === 'requests'){
    panel.innerHTML = state.orders.length ? state.orders.map(function(o){
      return '<div class="order-card"><div class="order-top"><div class="order-title">' + o.title + '</div><div class="order-status">' + o.status + '</div></div>' +
        '<div class="order-body">' + o.details + '</div><div class="order-meta">' + o.location + ' &middot; ' + o.date + '</div></div>';
    }).join('') : '<div class="empty-state">No requests yet. Submit one from "I Need It Now".</div>';
  } else {
    const mine = state.bookings;
    panel.innerHTML = mine.length ? mine.map(function(b){
      const statusClass = b.status === 'Approved' ? 'approved' : b.status === 'Rejected' ? 'rejected' : '';
      return '<div class="order-card"><div class="order-top"><div class="order-title">' + b.providerName + '</div><div class="order-status ' + statusClass + '">' + b.status + '</div></div>' +
        '<div class="order-body">' + b.date + ' at ' + b.time + (b.note ? ' &mdash; ' + b.note : '') + '</div></div>';
    }).join('') : '<div class="empty-state">No bookings yet. Book a business from its profile.</div>';
  }
}

/* ---------------- MY PROFILE ---------------- */
function renderProfileHeader(){
  const box = document.getElementById('profileHeaderBox');
  if(!state.user){ box.innerHTML=''; return; }
  box.innerHTML = '<div class="card-block" style="margin:0;display:flex;align-items:center;gap:14px;">' +
    '<div class="avatar-chip" style="width:56px;height:56px;font-size:20px;">' + state.user.name.charAt(0) + '</div>' +
    '<div><div style="font-weight:700;font-size:17px;">' + state.user.name + '</div><div style="color:var(--gray);font-size:13.5px;">' + state.user.email + '</div></div></div>';
}
function renderProfileTabs(){
  const tabs = [['favourites','Favourites'],['bookings','Bookings'],['reviews','My Reviews']];
  document.getElementById('profileTabs').innerHTML = tabs.map(function(t){
    return '<div class="tab-btn ' + (state.profileTab===t[0]?'active':'') + '" onclick="setProfileTab(\'' + t[0] + '\')">' + t[1] + '</div>';
  }).join('');
}
function setProfileTab(t){ state.profileTab = t; renderProfilePanel(); }
function renderProfilePanel(){
  renderProfileHeader();
  renderProfileTabs();
  const panel = document.getElementById('profilePanel');
  if(state.profileTab === 'favourites'){
    const favs = state.providers.filter(function(p){ return isFav(p.id); });
    panel.innerHTML = favs.length ? favs.map(listCardHTML).join('') : '<div class="empty-state">No favourites yet. Tap the heart on any business to save it here.</div>';
  } else if(state.profileTab === 'bookings'){
    panel.innerHTML = state.bookings.length ? state.bookings.map(function(b){
      const statusClass = b.status === 'Approved' ? 'approved' : b.status === 'Rejected' ? 'rejected' : '';
      return '<div class="order-card"><div class="order-top"><div class="order-title">' + b.providerName + '</div><div class="order-status ' + statusClass + '">' + b.status + '</div></div>' +
        '<div class="order-body">' + b.date + ' at ' + b.time + '</div></div>';
    }).join('') : '<div class="empty-state">No bookings yet.</div>';
  } else {
    const myName = state.user ? state.user.name : '';
    const myReviews = [];
    state.providers.forEach(function(p){
      p.reviewsList.forEach(function(r){
        if(r.user === myName) myReviews.push({provider:p.name, review:r});
      });
    });
    panel.innerHTML = myReviews.length ? myReviews.map(function(m){
      return '<div class="order-card"><div class="order-top"><div class="order-title">' + m.provider + '</div><div class="review-stars">' + starsHtml(m.review.rating) + '</div></div>' +
        '<div class="order-body">' + m.review.text + '</div></div>';
    }).join('') : '<div class="empty-state">You haven\'t written any reviews yet.</div>';
  }
}

/* ---------------- BUSINESS DASHBOARD ---------------- */
function myProvider(){ return state.providers.find(function(p){ return p.id === state.myProviderId; }); }
function renderDashTabs(){
  const tabs = [['overview','Overview'],['listing','Listing'],['services','Services'],['bookings','Bookings'],['reviews','Reviews'],['emergency','Emergency Hub']];
  document.getElementById('dashTabs').innerHTML = tabs.map(function(t){
    return '<div class="tab-btn ' + (state.dashTab===t[0]?'active':'') + '" onclick="setDashTab(\'' + t[0] + '\')">' + t[1] + '</div>';
  }).join('');
}
function setDashTab(t){ state.dashTab = t; renderDashPanel(); }
function renderDashPanel(){
  renderDashTabs();
  const p = myProvider();
  const panel = document.getElementById('dashPanel');
  if(state.dashTab === 'overview'){
    panel.innerHTML =
      '<div class="stat-grid" style="padding:0;">' +
        '<div class="stat-card"><div class="num">' + (p.approved?'Approved':'Pending') + '</div></div>' +
        '<div class="stat-card"><div class="num">' + avgRating(p).toFixed(1) + '</div><div class="lbl">Rating</div></div>' +
        '<div class="stat-card"><div class="num">' + reviewCount(p) + '</div><div class="lbl">Reviews</div></div>' +
        '<div class="stat-card"><div class="num">' + (p.featured?'Featured':'Standard') + '</div><div class="lbl">Tier</div></div>' +
      '</div>' +
      '<div class="card-block" style="margin-top:6px;"><h3>Analytics</h3>' +
      '<div style="display:flex;justify-content:space-around;text-align:center;margin:14px 0 6px;">' +
      '<div><div style="font-size:22px;font-weight:800;" id="analyticsViews">' + p.visits + '</div><div style="color:var(--gray);font-size:12.5px;">Profile Visits</div></div>' +
      '<div><div style="font-size:22px;font-weight:800;" id="analyticsClicks">0</div><div style="color:var(--gray);font-size:12.5px;">WhatsApp Clicks</div></div>' +
      '<div><div style="font-size:22px;font-weight:800;">' + state.bookings.filter(function(b){return b.providerId===p.id;}).length + '</div><div style="color:var(--gray);font-size:12.5px;">Total Bookings</div></div>' +
      '</div></div>';
  } else if(state.dashTab === 'listing'){
    panel.innerHTML = '<div class="card-block">' +
      '<div class="row-between"><h3 style="margin:0;">Listing Details</h3><button class="small-btn" id="listingEditBtn" onclick="toggleListingEdit()">Edit</button></div>' +
      '<div style="display:flex;align-items:center;gap:14px;margin:14px 0 16px;">' +
        '<div class="plogo" id="listingAvatar" style="width:64px;height:64px;font-size:22px;">' + (p.photo?('<img src="'+p.photo+'">'):p.avatar) + '</div>' +
        '<button class="small-btn" onclick="document.getElementById(\'photoInput\').click()">Change Photo</button>' +
        '<input type="file" id="photoInput" accept="image/*" style="display:none;" onchange="changePhoto(event)">' +
      '</div>' +
      '<div id="listingFields"></div>' +
      '<div class="field-view"><div class="flabel">Gallery Photos</div><div class="work-photos-row" id="workPhotosRow"></div>' +
      '<div class="dashed-btn" style="width:76px;height:76px;margin-top:8px;" onclick="document.getElementById(\'workPhotoInput\').click()">Add</div>' +
      '<input type="file" id="workPhotoInput" accept="image/*" style="display:none;" onchange="addWorkPhoto(event)"></div></div>';
    renderListingFields();
    renderWorkPhotos();
  } else if(state.dashTab === 'services'){
    panel.innerHTML = '<div class="card-block"><div class="row-between"><h3 style="margin:0;">Services &amp; Pricing</h3><button class="small-btn green" onclick="saveServices()">Save</button></div>' +
      '<div id="servicesList" style="margin-top:12px;"></div><div class="dashed-btn" onclick="addService()">+ Add Another Item</div></div>';
    renderServices();
  } else if(state.dashTab === 'bookings'){
    const myBookings = state.bookings.filter(function(b){ return b.providerId === p.id; });
    panel.innerHTML = '<div class="card-block"><h3>Bookings for ' + p.name + '</h3>' +
      (myBookings.length ? myBookings.map(function(b){
        const statusClass = b.status === 'Approved' ? 'approved' : b.status === 'Rejected' ? 'rejected' : '';
        const actions = b.status === 'Pending' ? '<div class="order-actions"><button class="small-btn green" onclick="setBookingStatus(' + b.id + ',\'Approved\')">Approve</button><button class="small-btn" onclick="setBookingStatus(' + b.id + ',\'Rejected\')">Reject</button></div>' : '';
        return '<div class="order-card"><div class="order-top"><div class="order-title">' + b.userName + '</div><div class="order-status ' + statusClass + '">' + b.status + '</div></div>' +
          '<div class="order-body">' + b.date + ' at ' + b.time + (b.note?' &mdash; ' + b.note:'') + '</div>' + actions + '</div>';
      }).join('') : '<div class="empty-state">No bookings yet.</div>') + '</div>';
  } else if(state.dashTab === 'reviews'){
    panel.innerHTML = '<div class="card-block"><h3>Reviews for ' + p.name + '</h3><div id="dashReviewsList"></div></div>';
    renderDashReviews();
  } else if(state.dashTab === 'emergency'){
    panel.innerHTML = '<div class="card-block"><h3>Emergency Hub</h3>' +
      '<p style="color:var(--gray);font-size:13px;margin:2px 0 8px;">Operating Status</p>' +
      '<div class="status-btns" id="statusBtns"></div>' +
      '<div class="field"><label>Emergency Notice</label><textarea id="emergencyNotice" placeholder="e.g. Closed due to road works. Will reopen Monday."></textarea></div>' +
      '<p style="color:var(--gray);font-size:12.5px;margin:-6px 0 16px;">Customers will see this on your profile and listing.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;"><button class="small-btn" onclick="toast(\'Map location updated\')">Update Map Location</button>' +
      '<button class="small-btn green" onclick="saveEmergency()">Save</button></div>' +
      '<p style="color:var(--green);font-weight:600;font-size:13px;margin:16px 0 0;">Your business is visible on the Smart Business Map</p></div>';
    renderStatusBtns();
  }
}
function renderDashReviews(){
  const p = myProvider();
  const box = document.getElementById('dashReviewsList');
  if(!box) return;
  box.innerHTML = p.reviewsList.length ? p.reviewsList.map(function(r){
    return '<div class="review-item"><div class="review-top"><div class="review-user"><div class="review-avatar">' + r.user.charAt(0) + '</div>' +
      '<div><div class="review-name">' + r.user + '</div><div class="review-date">' + r.date + '</div></div></div>' +
      '<div class="review-stars">' + starsHtml(r.rating) + '</div></div>' +
      '<div class="review-text">' + r.text + '</div>' +
      (r.reply ? '<div class="review-reply"><b>You replied:</b> ' + r.reply + '</div>' :
        '<div style="margin-left:42px;margin-top:8px;"><input type="text" placeholder="Reply to this review..." id="reply-' + r.id + '" style="width:70%;border:1px solid var(--border);border-radius:10px;padding:8px 10px;font-size:13px;margin-right:6px;">' +
        '<button class="small-btn" onclick="replyToReview(' + r.id + ')">Reply</button></div>') +
      '</div>';
  }).join('') : '<div class="empty-state">No reviews yet.</div>';
}
function replyToReview(reviewId){
  const p = myProvider();
  const input = document.getElementById('reply-' + reviewId);
  const text = input.value.trim();
  if(!text){ toast('Type a reply first'); return; }
  const r = p.reviewsList.find(function(x){ return x.id === reviewId; });
  r.reply = text;
  toast('Reply posted');
  renderDashReviews();
}
function setBookingStatus(id, status){
  const b = state.bookings.find(function(x){ return x.id === id; });
  b.status = status;
  toast('Booking ' + status.toLowerCase());
  pushNotif('Booking ' + status, b.providerName + ' has ' + status.toLowerCase() + ' the booking for ' + b.date + '.');
  renderDashPanel();
}
function toggleProfileView(){
  state.profileViewOpen = !state.profileViewOpen;
  renderProfileViewBox();
}
function renderProfileViewBox(){
  const box = document.getElementById('profileViewBox');
  if(!state.profileViewOpen){ box.innerHTML=''; return; }
  const p = myProvider();
  box.innerHTML = '<div class="card-block"><div class="row-between"><h3 style="margin:0;">Public Profile Preview</h3><span style="cursor:pointer;color:var(--gray);" onclick="toggleProfileView()">Close</span></div>' + bizCardHTML(p) + '</div>';
}
function renderSetupGuide(){
  const box = document.getElementById('setupGuideBox');
  if(!state.setupVisible){
    box.innerHTML = '<div class="show-setup-link" onclick="state.setupVisible=true;renderSetupGuide();">Show Setup Guide</div>';
    return;
  }
  const done = state.setupSteps.filter(function(s){ return s.done; }).length;
  const pct = Math.round(done/state.setupSteps.length*100);
  let items = '';
  state.setupSteps.forEach(function(s){
    items += '<div class="check-item ' + (s.done?'done':'') + '" onclick="toggleSetupStep(\'' + s.key + '\')">' +
      '<div class="circ ' + (s.done?'done':'') + '">' + (s.done?'&#10003;':'') + '</div>' +
      '<div class="txt"><b>' + s.label + '</b><span>' + s.desc + '</span></div><span style="margin-left:auto;opacity:.7;">&rsaquo;</span></div>';
  });
  box.innerHTML = '<div class="setup-card"><span class="close-x" onclick="state.setupVisible=false;renderSetupGuide();">Close</span>' +
    '<h3>Setup Guide</h3><p>Complete these steps to maximize your visibility and get more bookings.</p>' +
    '<div class="progress-row"><span>' + done + ' of ' + state.setupSteps.length + ' completed</span><span>' + pct + '%</span></div>' +
    '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' + items + '</div>';
}
function toggleSetupStep(key){
  const s = state.setupSteps.find(function(x){ return x.key===key; });
  s.done = !s.done;
  renderSetupGuide();
  if(s.done) toast(s.label + ' completed');
}
const STATUS_OPTS = ['Open','Limited Hours','Closed'];
function renderStatusBtns(){
  const box = document.getElementById('statusBtns');
  if(!box) return;
  box.innerHTML = STATUS_OPTS.map(function(label){
    return '<div class="status-opt ' + (state.emergencyStatus===label?'selected':'') + '" onclick="setEmergencyStatus(\'' + label + '\')">' + label + '</div>';
  }).join('');
}
function setEmergencyStatus(label){
  state.emergencyStatus = label;
  renderStatusBtns();
}
function saveEmergency(){
  const p = myProvider();
  p.status = state.emergencyStatus;
  toast('Emergency Hub saved');
  renderHome(); renderDirectory();
}
function renderListingFields(){
  const p = myProvider();
  const box = document.getElementById('listingFields');
  if(!box) return;
  if(!state.listingEditing){
    box.innerHTML =
      '<div class="field-view"><div class="flabel">Business Name</div><div class="fval">' + p.name + '</div></div>' +
      '<div class="field-view"><div class="flabel">Category</div><div class="fval">' + p.category + '</div></div>' +
      '<div class="field-view"><div class="flabel">WhatsApp</div><div class="fval">' + p.whatsapp + '</div></div>' +
      '<div class="field-view"><div class="flabel">Service Area</div><div class="fval">' + p.location + '</div></div>' +
      '<div class="field-view"><div class="flabel">Website</div><div class="fval">' + p.website + '</div></div>' +
      '<div class="field-view"><div class="flabel">Description</div><div class="fval">' + p.description + '</div></div>';
  } else {
    box.innerHTML =
      '<div class="field"><label>Business Name</label><input id="edit-name" value="' + p.name + '"></div>' +
      '<div class="field"><label>Category</label><input id="edit-category" value="' + p.category + '"></div>' +
      '<div class="field"><label>WhatsApp</label><input id="edit-whatsapp" value="' + p.whatsapp + '"></div>' +
      '<div class="field"><label>Service Area</label><input id="edit-location" value="' + p.location + '"></div>' +
      '<div class="field"><label>Website</label><input id="edit-website" value="' + (p.website==='-'?'':p.website) + '"></div>' +
      '<div class="field"><label>Description</label><textarea id="edit-description">' + p.description + '</textarea></div>';
  }
}
function toggleListingEdit(){
  if(state.listingEditing){
    const p = myProvider();
    p.name = document.getElementById('edit-name').value.trim() || p.name;
    p.category = document.getElementById('edit-category').value.trim() || p.category;
    p.whatsapp = document.getElementById('edit-whatsapp').value.trim() || p.whatsapp;
    p.location = document.getElementById('edit-location').value.trim() || p.location;
    p.website = document.getElementById('edit-website').value.trim() || '-';
    p.description = document.getElementById('edit-description').value.trim() || p.description;
    toast('Listing details saved');
    renderHome(); renderDirectory();
  }
  state.listingEditing = !state.listingEditing;
  document.getElementById('listingEditBtn').textContent = state.listingEditing ? 'Save' : 'Edit';
  renderListingFields();
}
function changePhoto(e){
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev){
    const p = myProvider();
    p.photo = ev.target.result;
    document.getElementById('listingAvatar').innerHTML = '<img src="' + p.photo + '">';
    renderHome(); renderDirectory();
    toast('Profile photo updated');
  };
  reader.readAsDataURL(file);
}
function addWorkPhoto(e){
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev){
    myProvider().workPhotos.push(ev.target.result);
    renderWorkPhotos();
    toast('Photo added to gallery');
  };
  reader.readAsDataURL(file);
}
function renderWorkPhotos(){
  const p = myProvider();
  const box = document.getElementById('workPhotosRow');
  if(!box) return;
  box.innerHTML = p.workPhotos.map(function(src,i){
    return '<div class="work-photo"><img src="' + src + '"><div class="rm" onclick="removeWorkPhoto(' + i + ')">x</div></div>';
  }).join('');
}
function removeWorkPhoto(i){
  myProvider().workPhotos.splice(i,1);
  renderWorkPhotos();
}
function renderServices(){
  const p = myProvider();
  const box = document.getElementById('servicesList');
  if(!box) return;
  box.innerHTML = p.services.map(function(s){
    return '<div class="menu-item-row" id="svc-' + s.id + '">' +
      '<div class="img-ph">' + icon('store') + '</div>' +
      '<div style="flex:1;min-width:150px;"><div class="menu-name">' + s.name + '</div>' +
      '<div class="menu-meta"><span class="menu-price">R' + s.price + '</span><span>' + s.time + 'min</span><span>' + s.desc + '</span></div></div>' +
      '<span class="toggle ' + (s.active?'on':'') + '" onclick="toggleServiceActive(' + s.id + ')"></span>' +
      '<span style="cursor:pointer;font-size:13px;font-weight:600;" onclick="editService(' + s.id + ')">Edit</span>' +
      '<span class="trash-ic" onclick="deleteService(' + s.id + ')">Delete</span></div>';
  }).join('');
}
function toggleServiceActive(id){
  const p = myProvider();
  const s = p.services.find(function(x){ return x.id===id; });
  s.active = !s.active;
  renderServices();
}
function editService(id){
  const p = myProvider();
  const s = p.services.find(function(x){ return x.id===id; });
  document.getElementById('svc-'+id).innerHTML = '<div class="edit-row" style="display:flex;gap:8px;flex-wrap:wrap;width:100%;">' +
    '<input id="es-name-' + id + '" value="' + s.name + '" style="flex:1;min-width:110px;" placeholder="Name">' +
    '<input id="es-price-' + id + '" value="' + s.price + '" style="width:65px;" placeholder="Price">' +
    '<input id="es-time-' + id + '" value="' + s.time + '" style="width:65px;" placeholder="Mins">' +
    '<input id="es-desc-' + id + '" value="' + s.desc + '" style="flex:2;min-width:140px;" placeholder="Description">' +
    '<button class="small-btn green" onclick="saveServiceEdit(' + id + ')">Save</button></div>';
}
function saveServiceEdit(id){
  const p = myProvider();
  const s = p.services.find(function(x){ return x.id===id; });
  s.name = document.getElementById('es-name-'+id).value.trim() || s.name;
  s.price = parseFloat(document.getElementById('es-price-'+id).value) || s.price;
  s.time = parseInt(document.getElementById('es-time-'+id).value) || s.time;
  s.desc = document.getElementById('es-desc-'+id).value.trim() || s.desc;
  renderServices();
}
function deleteService(id){
  const p = myProvider();
  if(confirm('Remove this service?')){
    p.services = p.services.filter(function(s){ return s.id!==id; });
    renderServices();
  }
}
function addService(){
  const p = myProvider();
  const newId = Date.now();
  p.services.push({id:newId,name:'New Service',price:0,time:0,desc:'',active:true});
  renderServices();
  editService(newId);
}
function saveServices(){ toast('Services & pricing saved'); }

/* ---------------- ADMIN DASHBOARD ---------------- */
function renderAdminStats(){
  const total = state.providers.length;
  const approved = state.providers.filter(function(p){ return p.approved; }).length;
  const featured = state.providers.filter(function(p){ return p.featured; }).length;
  const reviews = state.providers.reduce(function(s,p){ return s+p.reviewsList.length; }, 0);
  document.getElementById('adminStats').innerHTML =
    '<div class="stat-card"><div class="num">' + total + '</div><div class="lbl">Total Businesses</div></div>' +
    '<div class="stat-card"><div class="num">' + approved + '</div><div class="lbl">Approved</div></div>' +
    '<div class="stat-card"><div class="num">' + featured + '</div><div class="lbl">Featured</div></div>' +
    '<div class="stat-card"><div class="num">' + reviews + '</div><div class="lbl">Total Reviews</div></div>' +
    '<div class="stat-card" style="grid-column:1/3;"><div class="num">' + state.bookings.filter(function(b){return b.status==='Pending';}).length + '</div><div class="lbl">Pending Bookings</div></div>';
}
function renderAdminTabs(){
  const tabs = [['providers','Businesses'],['bookings','Bookings'],['users','Users'],['categories','Categories'],['reviews','Reviews'],['announcements','Announcements'],['analytics','Analytics']];
  document.getElementById('adminTabs').innerHTML = tabs.map(function(t){
    return '<div class="tab-btn ' + (state.adminTab===t[0]?'active':'') + '" onclick="setAdminTab(\'' + t[0] + '\')">' + t[1] + '</div>';
  }).join('');
}
function setAdminTab(key){ state.adminTab = key; renderAdminPanel(); }
function renderAdminPanel(){
  renderAdminStats();
  renderAdminTabs();
  const panel = document.getElementById('adminPanel');
  if(state.adminTab === 'providers'){
    panel.innerHTML =
      '<div class="search-plain">' + icon('search') + '<input id="adminSearchInput" placeholder="Search businesses..." oninput="setAdminSearch(this.value)" value="' + state.adminSearch + '"></div>' +
      '<div class="filter-row" id="adminFilterRow"></div>' +
      '<div class="data-table"><table id="adminTable"></table></div>';
    renderAdminFilterRow();
    renderAdminTable();
  } else if(state.adminTab === 'bookings'){
    panel.innerHTML = '<div class="card-block"><h3>All Bookings</h3>' + (state.bookings.length ? state.bookings.map(function(b){
      const statusClass = b.status === 'Approved' ? 'approved' : b.status === 'Rejected' ? 'rejected' : '';
      return '<div class="order-card"><div class="order-top"><div class="order-title">' + b.providerName + ' &larr; ' + b.userName + '</div><div class="order-status ' + statusClass + '">' + b.status + '</div></div>' +
        '<div class="order-body">' + b.date + ' at ' + b.time + '</div></div>';
    }).join('') : '<div class="empty-state">No bookings yet.</div>') + '</div>';
  } else if(state.adminTab === 'users'){
    panel.innerHTML = '<div class="data-table"><table>' +
      '<tr><th>User</th><th>Email</th><th>Status</th><th></th></tr>' +
      state.adminUsers.map(function(u,i){
        return '<tr><td>' + u.name + '</td><td>' + u.email + '</td>' +
          '<td><span class="badge-pill ' + (u.status==='active'?'open':'new') + '">' + u.status + '</span></td>' +
          '<td><span class="small-btn" onclick="toggleUserStatus(' + i + ')">' + (u.status==='active'?'Suspend':'Reinstate') + '</span></td></tr>';
      }).join('') + '</table></div>';
  } else if(state.adminTab === 'categories'){
    panel.innerHTML = CATEGORY_GROUPS.map(function(g){
      return '<div class="card-block"><h3>' + g.group + '</h3>' +
        g.subs.map(function(s){
          return '<div class="menu-item-row"><div class="img-ph">' + icon(g.icon) + '</div>' +
            '<div style="flex:1;"><div class="menu-name">' + s + '</div></div>' +
            '<span class="toggle ' + (state.categoryActive[s]?'on':'') + '" onclick="toggleCategory(\'' + s + '\')"></span></div>';
        }).join('') + '</div>';
    }).join('');
  } else if(state.adminTab === 'reviews'){
    let allReviews = [];
    state.providers.forEach(function(p){
      p.reviewsList.forEach(function(r){ allReviews.push({provider:p, review:r}); });
    });
    panel.innerHTML = '<div class="card-block"><h3>All Reviews</h3>' + (allReviews.length ? allReviews.slice(0,20).map(function(m){
      return '<div class="review-item"><div class="review-top"><div class="review-user"><div class="review-avatar">' + m.review.user.charAt(0) + '</div>' +
        '<div><div class="review-name">' + m.review.user + ' &rarr; ' + m.provider.name + '</div><div class="review-date">' + m.review.date + '</div></div></div>' +
        '<div class="review-stars">' + starsHtml(m.review.rating) + '</div></div>' +
        '<div class="review-text">' + m.review.text + '</div>' +
        '<div style="margin-left:42px;margin-top:6px;"><span class="trash-ic" onclick="adminDeleteReview(' + m.provider.id + ',' + m.review.id + ')">Remove review</span></div></div>';
    }).join('') : '<div class="empty-state">No reviews yet.</div>') + '</div>';
  } else if(state.adminTab === 'announcements'){
    panel.innerHTML = '<div class="card-block"><h3>Post an Announcement</h3>' +
      '<div class="field"><label>Title</label><input id="annTitle" placeholder="e.g. Load-shedding schedule update"></div>' +
      '<div class="field"><label>Message</label><textarea id="annBody" placeholder="Write the announcement..."></textarea></div>' +
      '<button class="btn btn-primary" onclick="postAnnouncement()">Post Announcement</button></div>' +
      '<div class="card-block"><h3>Published</h3>' + (state.announcements.length ? state.announcements.map(function(a){
        return '<div class="order-card"><div class="order-title" style="margin-bottom:6px;">' + a.title + '</div><div class="order-body">' + a.body + '</div><div class="order-meta">' + a.date + '</div></div>';
      }).join('') : '<div class="empty-state">No announcements yet.</div>') + '</div>';
  } else if(state.adminTab === 'analytics'){
    panel.innerHTML = '<div class="card-block"><h3>Platform Analytics</h3>' +
      '<div style="display:flex;justify-content:space-around;text-align:center;margin:16px 0 6px;">' +
      '<div><div style="font-size:22px;font-weight:800;">' + state.providers.reduce(function(s,p){return s+p.visits;},0) + '</div><div style="color:var(--gray);font-size:12.5px;">Total Profile Visits</div></div>' +
      '<div><div style="font-size:22px;font-weight:800;">' + state.bookings.length + '</div><div style="color:var(--gray);font-size:12.5px;">Total Bookings</div></div>' +
      '<div><div style="font-size:22px;font-weight:800;">' + state.providers.length + '</div><div style="color:var(--gray);font-size:12.5px;">Live Listings</div></div>' +
      '</div></div>';
  }
}
function toggleUserStatus(i){
  const u = state.adminUsers[i];
  u.status = u.status === 'active' ? 'suspended' : 'active';
  toast(u.name + ' ' + (u.status === 'suspended' ? 'suspended' : 'reinstated'));
  renderAdminPanel();
}
function toggleCategory(key){
  state.categoryActive[key] = !state.categoryActive[key];
  renderAdminPanel();
}
function adminDeleteReview(providerId, reviewId){
  const p = myProviderById(providerId);
  if(confirm('Remove this review?')){
    p.reviewsList = p.reviewsList.filter(function(r){ return r.id !== reviewId; });
    toast('Review removed');
    renderAdminPanel();
  }
}
function postAnnouncement(){
  const title = document.getElementById('annTitle').value.trim();
  const body = document.getElementById('annBody').value.trim();
  if(!title || !body){ toast('Please fill in both fields'); return; }
  state.announcements.unshift({id:Date.now(), title:title, body:body, date:'Just now'});
  state.announceDismissed = false;
  toast('Announcement posted');
  document.getElementById('annTitle').value='';
  document.getElementById('annBody').value='';
  renderAdminPanel();
  renderAnnounceBanner();
}
function setAdminSearch(v){ state.adminSearch = v; renderAdminTable(); }
function renderAdminFilterRow(){
  const filters = ['All','Pending','Approved','Featured'];
  document.getElementById('adminFilterRow').innerHTML = filters.map(function(f){
    return '<div class="filter-pill ' + (state.adminFilter===f?'active':'') + '" onclick="setAdminFilter(\'' + f + '\')">' + f + '</div>';
  }).join('');
}
function setAdminFilter(f){ state.adminFilter = f; renderAdminFilterRow(); renderAdminTable(); }
function renderAdminTable(){
  const q = state.adminSearch.toLowerCase();
  const rows = state.providers.filter(function(p){
    const matchSearch = !q || p.name.toLowerCase().indexOf(q)>-1 || p.category.toLowerCase().indexOf(q)>-1;
    let matchFilter = true;
    if(state.adminFilter==='Pending') matchFilter = !p.approved;
    if(state.adminFilter==='Approved') matchFilter = p.approved;
    if(state.adminFilter==='Featured') matchFilter = p.featured;
    return matchSearch && matchFilter;
  });
  let html = '<tr><th>Business</th><th>Category</th><th>WhatsApp</th><th>Approved</th><th>Featured</th><th>Verified</th><th>Date</th><th></th></tr>';
  if(rows.length === 0){
    html += '<tr class="empty-row"><td colspan="8">No businesses match this filter.</td></tr>';
  } else {
    rows.forEach(function(p){
      const avatarHTML = p.photo ? ('<img src="'+p.photo+'">') : p.avatar;
      html += '<tr>' +
        '<td><div class="prov-cell"><div class="mini" style="background:' + p.avatarBg + ';">' + avatarHTML + '</div>' +
        '<div><div>' + p.name + '</div><div class="sub">' + p.location + '</div></div></div></td>' +
        '<td>' + p.category + '</td><td>' + p.whatsapp + '</td>' +
        '<td><span class="toggle ' + (p.approved?'on':'') + '" onclick="toggleProviderFlag(' + p.id + ',\'approved\')"></span></td>' +
        '<td><span class="toggle ' + (p.featured?'on':'') + '" onclick="toggleProviderFlag(' + p.id + ',\'featured\')"></span></td>' +
        '<td><span class="toggle ' + (p.verified?'on':'') + '" onclick="toggleProviderFlag(' + p.id + ',\'verified\')"></span></td>' +
        '<td style="white-space:nowrap;color:var(--gray);">' + p.date + '</td>' +
        '<td><span class="trash-ic" onclick="deleteProvider(' + p.id + ')" aria-label="Delete business">' + icon('trash') + '</span></td></tr>';
    });
  }
  document.getElementById('adminTable').innerHTML = html;
}
function toggleProviderFlag(id, key){
  const p = myProviderById(id);
  p[key] = !p[key];
  renderAdminTable();
  renderAdminStats();
  renderHome(); renderDirectory();
  toast(p.name + ': ' + key + ' ' + (p[key] ? 'enabled' : 'disabled'));
}
function deleteProvider(id){
  const p = myProviderById(id);
  if(confirm('Delete ' + p.name + ' from Cosmo Connect?')){
    state.providers = state.providers.filter(function(x){ return x.id!==id; });
    renderAdminTable(); renderAdminStats(); renderHome(); renderDirectory();
    toast('Business deleted');
  }
}

/* ---------------- AUTH ---------------- */
/*
  GOOGLE SIGN-IN SETUP (required for the real Google button to work):
  1. Go to https://console.cloud.google.com/apis/credentials
  2. Create an OAuth Client ID -> Application type: "Web application"
  3. Under "Authorized JavaScript origins" add the exact URL you host this on
     (e.g. https://yourusername.github.io)
  4. Copy the Client ID and paste it below, replacing the placeholder.
  This is free and takes about 2 minutes. Until you add a real Client ID,
  the Google button will show a message instead of the real picker.
*/
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

function doSignOut(){
  if(!state.user){ toast('You are not signed in'); document.getElementById('menuDrop').classList.remove('open'); return; }
  if(confirm('Sign out of Cosmo Connect?')){
    state.user = null;
    document.getElementById('menuDrop').classList.remove('open');
    updateAuthUI();
    toast('Signed out');
    showPage('home');
  }
}
function updateAuthUI(){
  const wrap = document.getElementById('authWrap');
  const menuAction = document.getElementById('menuAuthAction');
  const adminLink = document.getElementById('menuAdminLink');
  const accountLinkIds = ['menuOrdersLink','menuDashLink','menuProfileLink','menuBillingLink'];
  const accountDivider = document.getElementById('menuAccountDivider');
  const signOutIcon = '<svg class="menu-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>';
  const signInIcon = '<svg class="menu-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>';
  if(state.user){
    wrap.innerHTML = '<div class="avatar-chip" title="' + state.user.name + '" onclick="showPage(\'profile\')">' + state.user.name.charAt(0) + '</div>';
    menuAction.innerHTML = signOutIcon + 'Sign Out';
    menuAction.classList.add('danger');
    menuAction.onclick = doSignOut;
    if(adminLink) adminLink.style.display = isAdminUser(state.user) ? 'flex' : 'none';
    accountLinkIds.forEach(function(id){ const el = document.getElementById(id); if(el) el.style.display = 'flex'; });
    if(accountDivider) accountDivider.style.display = 'block';
  } else {
    wrap.innerHTML = '<button class="signin-pill" onclick="showPage(\'signin\')">Sign In</button>';
    menuAction.innerHTML = signInIcon + 'Sign In';
    menuAction.classList.remove('danger');
    menuAction.onclick = function(){ showPage('signin'); };
    if(adminLink) adminLink.style.display = 'none';
    accountLinkIds.forEach(function(id){ const el = document.getElementById(id); if(el) el.style.display = 'none'; });
    if(accountDivider) accountDivider.style.display = 'none';
  }
}
function renderAuthForm(){
  const heading = document.getElementById('authHeading');
  const btn = document.getElementById('authSubmitBtn');
  const nameField = document.getElementById('authNameField');
  const confirmField = document.getElementById('authConfirmField');
  document.getElementById('authError').classList.remove('show');
  if(state.authMode === 'signup'){
    heading.textContent = 'Create Your Account';
    btn.textContent = 'Sign Up';
    nameField.style.display = 'block';
    confirmField.style.display = 'block';
    document.getElementById('authFooterLink').innerHTML = 'Already have an account? <a onclick="setAuthMode(\'login\')">Log in</a>';
  } else {
    heading.textContent = 'Log In';
    btn.textContent = 'Log In';
    nameField.style.display = 'none';
    confirmField.style.display = 'none';
    document.getElementById('authFooterLink').innerHTML = "Don't have an account? <a onclick=\"setAuthMode('signup')\">Sign up</a>";
  }
}
function setAuthMode(mode){ state.authMode = mode; renderAuthForm(); }
function showAuthError(msg){
  const box = document.getElementById('authError');
  box.textContent = msg;
  box.classList.add('show');
}
function submitAuthForm(){
  const email = document.getElementById('authEmail').value.trim().toLowerCase();
  const password = document.getElementById('authPassword').value;
  document.getElementById('authError').classList.remove('show');

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ showAuthError('Please enter a valid email address.'); return; }
  if(password.length < 6){ showAuthError('Password must be at least 6 characters.'); return; }

  if(state.authMode === 'signup'){
    const name = document.getElementById('authName').value.trim();
    const confirm = document.getElementById('authConfirmPassword').value;
    if(!name){ showAuthError('Please enter your full name.'); return; }
    if(password !== confirm){ showAuthError('Passwords do not match.'); return; }
    if(state.accounts.some(function(a){ return a.email === email; })){
      showAuthError('An account with this email already exists. Try logging in instead.');
      return;
    }
    const account = {name:name, email:email, password:password};
    state.accounts.push(account);
    completeSignIn({name:name, email:email});
  } else {
    const account = state.accounts.find(function(a){ return a.email === email; });
    if(!account || account.password !== password){
      showAuthError('Incorrect email or password.');
      return;
    }
    completeSignIn({name:account.name, email:account.email});
  }
}
function completeSignIn(user){
  state.user = user;
  document.getElementById('authEmail').value = '';
  document.getElementById('authPassword').value = '';
  const nameEl = document.getElementById('authName');
  const confirmEl = document.getElementById('authConfirmPassword');
  if(nameEl) nameEl.value = '';
  if(confirmEl) confirmEl.value = '';
  updateAuthUI();
  toast('Welcome, ' + user.name + '!');
  const redirect = state.postLoginRedirect || 'home';
  state.postLoginRedirect = null;
  showPage(redirect);
}

/* Real Google Identity Services integration */
function base64UrlDecode(str){
  str = str.replace(/-/g,'+').replace(/_/g,'/');
  while(str.length % 4) str += '=';
  return decodeURIComponent(atob(str).split('').map(function(c){
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));
}
function handleGoogleCredentialResponse(response){
  try {
    const payload = JSON.parse(base64UrlDecode(response.credential.split('.')[1]));
    completeSignIn({name: payload.name || payload.email.split('@')[0], email: payload.email.toLowerCase(), picture: payload.picture});
  } catch(e){
    toast('Could not read your Google account. Please try again.');
  }
}
function initGoogleButton(){
  const container = document.getElementById('googleBtnContainer');
  if(!container) return;
  if(GOOGLE_CLIENT_ID.indexOf('YOUR_GOOGLE_CLIENT_ID') === 0){
    container.innerHTML = '<button class="btn btn-outline" style="width:100%;" onclick="toast(\'Add your Google Client ID in the code to enable real Google Sign-In (see comments near GOOGLE_CLIENT_ID).\')">' +
      '<span class="g-logo"><span class="g1"></span><span class="g2"></span><span class="g3"></span><span class="g4"></span></span> &nbsp;Continue with Google</button>';
    return;
  }
  if(typeof google === 'undefined' || !google.accounts){
    setTimeout(initGoogleButton, 300);
    return;
  }
  google.accounts.id.initialize({client_id: GOOGLE_CLIENT_ID, callback: handleGoogleCredentialResponse});
  google.accounts.id.renderButton(container, {theme:'outline', size:'large', width:'100%', shape:'pill'});
}

/* ---------------- INIT ---------------- */
function initAll(){
  applyTheme();
  populateNeedCategories();
  renderNotifs();
  renderHome();
  renderDirectory();
  renderCommunity();
  renderDealsPage();
  renderEventsPage();
  renderEmergencyPage();
  renderAnnouncementsPage();
  renderAdminPanel();
  renderDashPanel();
  renderProfileViewBox();
  renderSetupGuide();
  renderOrdersPanel();
  renderProfilePanel();
  updateAuthUI();
  renderAuthForm();
  initGoogleButton();
}
initAll();
