export interface Product { id: number; name: string; quantity: string; price: number; mrp: number; category: string; image: string; tag?: string }
export const products: Product[] = [
 {id:1,name:'Alphonso Mangoes',quantity:'1 kg · 4-5 pcs',price:199,mrp:249,category:'Fruits & Vegetables',image:'photo-1553279768-865429fa0078',tag:'Bestseller'},
 {id:2,name:'Farm Fresh Tomatoes',quantity:'1 kg',price:35,mrp:45,category:'Fruits & Vegetables',image:'photo-1546094096-0df4bcaaa337'},
 {id:3,name:'Robusta Bananas',quantity:'1 dozen',price:60,mrp:75,category:'Fruits & Vegetables',image:'photo-1571771894821-ce9b6c11b08e'},
 {id:4,name:'Amul Full Cream Milk',quantity:'1 L · Pouch',price:72,mrp:76,category:'Dairy & Breakfast',image:'photo-1563636619-e9143da7973b',tag:'Daily essential'},
 {id:5,name:'Fresh Potatoes',quantity:'1 kg',price:30,mrp:38,category:'Fruits & Vegetables',image:'photo-1518977676601-b53f82aba655'},
 {id:6,name:'Classic Brown Bread',quantity:'400 g · Loaf',price:45,mrp:55,category:'Bakery',image:'photo-1586444248902-2f64eddc13df'},
 {id:7,name:'Baby Spinach',quantity:'250 g · Bunch',price:25,mrp:35,category:'Fruits & Vegetables',image:'photo-1576045057995-568f588f82fb'},
 {id:8,name:'Royal Gala Apples',quantity:'1 kg · 5-6 pcs',price:160,mrp:199,category:'Fruits & Vegetables',image:'photo-1560806887-1e4cd0b6cbd6'},
 {id:9,name:'Farmhouse Cheese',quantity:'200 g',price:115,mrp:145,category:'Dairy & Breakfast',image:'photo-1486297678162-eb2a19b0a32d'},
 {id:10,name:'Crunchy Trail Mix',quantity:'200 g',price:149,mrp:199,category:'Snacks & Munchies',image:'photo-1599599810694-b5ac4ddc1f7b'},
 {id:11,name:'Cold Pressed Orange Juice',quantity:'1 L',price:129,mrp:159,category:'Beverages',image:'photo-1600271886742-f049cd451bba'},
 {id:12,name:'Organic Masoor Dal',quantity:'1 kg',price:119,mrp:145,category:'Rice, Atta & Pulses',image:'photo-1515543904379-3d757afe72e4'}
]
export const categories = [
 {name:'Fruits & Vegetables',sub:'Picked fresh today',image:'photo-1542838132-92c53300491e'},
 {name:'Dairy & Breakfast',sub:'A brighter start',image:'photo-1628088062854-d1870b4553da'},
 {name:'Snacks & Munchies',sub:'Little joys, anytime',image:'photo-1621939514649-280e2aa8c5f5'},
 {name:'Beverages',sub:'Sip something good',image:'photo-1544145945-f90425340c7e'},
 {name:'Bakery',sub:'Warm from the oven',image:'photo-1509440159596-0249088772ff'},
 {name:'Personal Care',sub:'Feel good every day',image:'photo-1608248543803-ba4f8c70ae0b'},
 {name:'Household Essentials',sub:'Home, happily sorted',image:'photo-1581578731548-c64695cc6952'},
 {name:'Rice, Atta & Pulses',sub:'Goodness in every grain',image:'photo-1515543904379-3d757afe72e4'}
]
export const photo=(id:string,w=700)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`
