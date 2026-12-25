// Deterministic fictional market for the public portfolio. No provider data.
const galleryIds=["1600596542815-ffad4c1539a9","1600607687920-4e2a09cf159d","1600047509807-ba8f99d2cdde","1613490493576-7fde63acd811","1600585154340-be6161a56a0c","1600566753086-00f18fb6b3ea","1600210492486-724fe5c67fb0","1600607687939-ce8a6c25118c","1600566753190-17f0baa2a6c3","1600607688969-a5bfcd646154","1600607687644-c7171b42498f","1600566753051-f0b89df2dd90"]
const attribution='https://github.com/HelmutLangDenim/Elsewhere#demo-data'
function picture(i,w=1100){
 return 'https://images.unsplash.com/photo-'+galleryIds[i%12]+'?auto=format&fit=crop&w='+w+'&q=85'
}
const gallery=i=>[picture(i%6),picture(6+i%6),picture(6+(i+2)%6),picture(6+(i+3)%6)]
const places=[
 ['Colorado Springs','80903','El Paso',455],['Denver','80211','Denver',675],
 ['Boulder','80302','Boulder',960],['Fort Collins','80521','Larimer',537],
 ['Breckenridge','80424','Summit',1220],['Aurora','80012','Arapahoe',428],
 ['Pueblo','81003','Pueblo',275],['Grand Junction','81501','Mesa',382],
 ['Durango','81301','La Plata',714],['Golden','80401','Jefferson',768],
 ['Glenwood Springs','81601','Garfield',819],['Steamboat Springs','80487','Routt',1050]]
const names=['Aspen','Cedar','Willow','Juniper','Summit','Alpine','Birch','Copper','Pine','Canyon','Spruce','Stone','Briar','Meadow','Maple','Sage','Laurel','Bluebird','Alder','Snowberry','Cottonwood','Silver','Timber','Redwood']
const listings16={sources:[attribution],rows:places.flatMap(([city,zip,,base],p)=>names.map((n,i)=>{
 const k=i*12+p, size=920+(k*313%2850),ask=Math.round(base*(.46+size/4100)*(.89+k*61%28/100))*1000
 return [n+' '+['Ridge','House','Heights','Court','Point','Grove','Lodge','Bluff','Crest','View','Retreat','Park'][p],city,zip,ask,i%4===3?'Condo':'House',Math.floor(size/850)+1,Math.ceil(size/1100),k%5<2?0:((k*19)%80+5)*1000,0,k%8].toSpliced(7,0,size)
}))}
function historyFor(ask,cut,sold=false){
 const list=ask+cut
 return [['2020-04-08','Sold',Math.round(list*.69/1000)*1000],['2026-04-10','Listed',list],['2026-06-17','Cut',list-15000],['2026-08-03','Increase',list+5000],['2026-10-21','Cut',ask+3000],['2026-12-08',sold?'Sold':'Cut',ask]].map(([date,type,price])=>({date,type,price}))
}
const properties=['Larkspur House','Crestwood Lodge','Hawthorn Court','Orchard Heights','Fox Hollow','Ponderosa Ridge'].map((address,id)=>({
 id,address,zip:['80903','80904','80906','80907','80918','80920'][id],beds:3+id%3,baths:2+id%2,sqft:1800+id*310,tax:2450+id*380,
 mls:'Concept '+(id+1),note:'Fictional property and taxes. Illustrative photography.',events:historyFor([485000,625000,560000,742000,799000,845000][id],30000+id*5500,id===5),photos:gallery(id),source:attribution,checked:'2026-12-21'
}))
function region(kind,name,code,p){
 const base=places[p][3], active=390+p*73,cuts=76+p*21
 return {kind,name,code,active,cuts,share:cuts/active,median:1000*base,days:40+p*4,sqft:Math.round(base/2),fresh:75+p*9,yoy:(p-5)/100,flag:false}
}
const colorado={month:'202611',rows:[{...region('State','Colorado','CO',2),active:9498,cuts:2298,share:2298/9498,median:575000},...places.flatMap(([city,zip,county],p)=>[region('Metro',city,'m'+p,p),region('County',county,'c'+p,p),region('Zip',city,zip,p)])]}

