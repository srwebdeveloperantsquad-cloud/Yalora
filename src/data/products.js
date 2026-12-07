// Shape mirrors WooCommerce product fields so the API swap is trivial.
export const categories = ['Everyday Wear','Festive Wear','Sarees','Kurtas & Sets','Dresses','Tops','Bottoms','Accessories']
export const occasions = ['Everyday','Work','Festive','Evening']
const base = { sizes:['XS','S','M','L','XL'], delivery:'Ships in 2–4 days from Coimbatore. Free delivery over ₹2,999.', care:'Dry clean for embroidered pieces. Hand wash linen and cotton in cold water. Dry in shade.', soldOut:false, justIn:false }
export const products = [
  { ...base, id:1, slug:'midnight-paisley-coord', name:'Midnight Paisley Co-ord', price:8900, category:'Kurtas & Sets', occasion:'Work', color:'#1f2a4d', images:['navy-set'], cloth:'Hand-embroidered paisley on structured crepe: jacket, top and trousers.', fabric:'Crepe with zari-thread embroidery', wornWith:[6,5,8] },
  { ...base, id:2, slug:'rani-pink-lehenga', name:'Rani Pink Lehenga', price:18500, category:'Festive Wear', occasion:'Festive', color:'#b0215e', images:['lehenga-peach','lehenga-rani','lehenga-detail'], cloth:'Silk with dense gold work and a peach organza dupatta.', fabric:'Pure silk, organza dupatta', justIn:true, wornWith:[4,7,6] },
  { ...base, id:3, slug:'sage-linen-shirt-dress', name:'Sage Linen Shirt Dress', price:3890, category:'Dresses', occasion:'Everyday', color:'#A8B5A0', images:['sage-dress','sage-dress-2'], cloth:'Washed linen that softens with every wear.', fabric:'100% washed linen', wornWith:[8,1,7] },
  { ...base, id:4, slug:'crimson-anarkali', name:'Crimson Anarkali', price:14200, category:'Festive Wear', occasion:'Festive', color:'#8e1b2d', images:['anarkali','anarkali-2'], cloth:'Raw silk with paisley borders and a net dupatta.', fabric:'Raw silk, net dupatta', justIn:true, wornWith:[2,7,6] },
  { ...base, id:5, slug:'noir-jacket-set', name:'Noir Jacket Set', price:9800, category:'Kurtas & Sets', occasion:'Evening', color:'#1b1a17', images:['noir-set'], cloth:'A long embroidered jacket over a clean black set.', fabric:'Crepe with thread embroidery', soldOut:true, wornWith:[1,6,8] },
  { ...base, id:6, slug:'aubergine-one-shoulder-set', name:'Aubergine One-Shoulder Set', price:7600, category:'Kurtas & Sets', occasion:'Evening', color:'#2d1b4e', images:['aubergine-set'], cloth:'Fluid organza with a gathered sleeve and gold florals.', fabric:'Organza, zari embroidery', justIn:true, wornWith:[5,1,8] },
  { ...base, id:7, slug:'marigold-organza-saree', name:'Marigold Organza Saree', price:6900, category:'Sarees', occasion:'Festive', color:'#c9824a', images:['saree-detail'], cloth:'Sheer tissue organza with a hand-worked border.', fabric:'Tissue organza', wornWith:[2,4,6] },
  { ...base, id:8, slug:'plum-pleated-dress', name:'Plum Pleated Dress', price:5400, category:'Dresses', occasion:'Evening', color:'#8a5a7a', images:['plum-dress'], cloth:'Hand-pleated chiffon with a draped waist.', fabric:'Pleated chiffon', wornWith:[6,1,3] },
]
export const looks = [
  { id:1, title:'Look 01', note:'Embroidered, but easy to wear.', image:'navy-set', items:[1,6] },
  { id:2, title:'Look 02', note:'Festive, without the fuss.', image:'anarkali', items:[4,2] },
  { id:3, title:'Look 03', note:'Linen for slow weekends.', image:'sage-dress', items:[3,8] },
  { id:4, title:'Look 04', note:'Evening, in black and gold.', image:'noir-set', items:[5,7] },
]
// Interactive look viewer. Marker x/y are % of the photo: tweak per image.
export const viewLooks = [
  { id:1, title:'Midnight Hour', note:'Embroidered, and easy to move in.', image:'navy-set', pieces:[
    { id:'v1a', name:'Paisley Jacket', type:'Outerwear', price:4900, x:33, y:46 }, { id:'v1b', name:'Beaded Crop Top', type:'Tops', price:2200, x:50, y:38 }, { id:'v1c', name:'Paisley Trousers', type:'Bottoms', price:3200, x:52, y:74 }] },
  { id:2, title:'Crimson Hour', note:'Raw silk, paisley and a net dupatta.', image:'anarkali', pieces:[
    { id:'v2a', name:'Crimson Anarkali', type:'Dress', price:11500, x:44, y:52 }, { id:'v2b', name:'Net Dupatta', type:'Dupatta', price:2400, x:68, y:50 }, { id:'v2c', name:'Gold Choker', type:'Jewellery', price:1900, x:51, y:20 }] },
  { id:3, title:'Slow Sunday', note:'Linen, a leather belt and nowhere to be.', image:'sage-dress', pieces:[
    { id:'v3a', name:'Linen Shirt Dress', type:'Dress', price:3890, x:55, y:62 }, { id:'v3b', name:'Leather Belt', type:'Accessories', price:1200, x:58, y:39 }, { id:'v3c', name:'Cross Leather Slides', type:'Shoes', price:1800, x:47, y:89 }] },
  { id:4, title:'Black & Gold', note:'A long jacket, worn open over pearls.', image:'noir-set', pieces:[
    { id:'v4a', name:'Embroidered Long Jacket', type:'Outerwear', price:6800, x:53, y:55 }, { id:'v4b', name:'Wide-leg Trousers', type:'Bottoms', price:2900, x:68, y:74 }, { id:'v4c', name:'Layered Pearls', type:'Jewellery', price:2100, x:62, y:20 }] },
]
