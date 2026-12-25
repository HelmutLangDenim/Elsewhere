// Fictional asking prices in thousands of dollars, January through June.
const homes = [
  {name:'Aspen Ridge', city:'Colorado Springs', beds:3, area:1860, prices:[525,525,510,510,499,485]},
  {name:'Juniper Court', city:'Denver', beds:2, area:1290, prices:[480,475,475,470,470,465]},
  {name:'Canyon House', city:'Boulder', beds:4, area:2340, prices:[780,780,795,795,775,760]}
]
const months = ['Jan','Feb','Mar','Apr','May','Jun']
const find = id => document.getElementById(id)
const money = k => '$'+(k*1000).toLocaleString('en-US')
const key = 'elsewhere:portfolio:favorites'
let favorites = new Set(), savedOnly = false, selected = homes[0]
try {
  const names = JSON.parse(localStorage.getItem(key))
  if(Array.isArray(names)) favorites = new Set(homes.filter(h => names.includes(h.name)))
} catch {} // In private browsing the watchlist can still work in memory.

function chart(prices) {
  const min = Math.min(...prices), span = Math.max(...prices)-min || 1
  const points = prices.map((p,i) => [48+i*110,165-120*(p-min)/span])
  return `<svg viewBox="0 0 646 220" role="img" aria-label="Monthly asking prices. ${prices.map((p,i)=>months[i]+' '+money(p)).join(', ')}">
    ${[45,85,125,165].map(y=>`<path d="M26 ${y}H620" stroke="#ded5c6"/>`).join('')}
    <polyline points="${points.join(' ')}" fill="none" stroke="#99542e" stroke-width="3"/>
    ${points.map(([x,y],i)=>`<g text-anchor="middle" fill="#463729" font-size="18">
      <circle cx="${x}" cy="${y}" r="5" fill="#99542e"/>
      <text x="${x}" y="${y-13}">$${prices[i]}k</text>
      <text x="${x}" y="205">${months[i]}</text></g>`).join('')}
  </svg>`
}
function render() {
  const visible = homes.filter(h=>!savedOnly || favorites.has(h))
  if(!visible.includes(selected)) selected = visible[0]
  find('filter').textContent = savedOnly ? 'All homes' : 'Saved ('+favorites.size+')'
  find('filter').setAttribute('aria-pressed',savedOnly)
  find('homes').replaceChildren()
  for(const h of visible) {
    const card = document.createElement('button')
    card.setAttribute('aria-pressed',h===selected)
    card.innerHTML = `<small>${h.city}</small><b>${h.name}</b>${money(h.prices.at(-1))}`
    card.onclick = () => { selected=h; render(); find('homes').children[visible.indexOf(h)].focus({preventScroll:true}) }
    find('homes').append(card)
  }
  if(!selected) {
    find('detail').textContent = 'No saved homes yet. Choose All homes and save a favorite.'
    return
  }
  const {prices,area,beds,name} = selected
  const last = prices.at(-1), drop = prices[0]-last
  find('detail').innerHTML = `<div class="title"><h3>${name}</h3><button id="save">${favorites.has(selected)?'Remove':'Save home'}</button></div>
    <p>${beds} beds · ${area.toLocaleString('en-US')} ft² · $${Math.round(last*1000/area)}/ft²</p>
    <p>Asking price down ${money(drop)} (${(100*drop/prices[0]).toFixed(1)}%) since January</p>
    ${chart(prices)}
    <details><summary>How to read this chart</summary><p>Each point shows one simulated monthly asking price. The vertical scale adjusts to the selected home. Compare the dollar changes above each chart. Price per square foot uses the June ask divided by interior area.</p></details>`
  find('save').onclick = () => {
    if(favorites.has(selected)) favorites.delete(selected)
    else favorites.add(selected)
    try { localStorage.setItem(key, JSON.stringify([...favorites].map(h=>h.name))) } catch {}
    render()
    ;(find('save') || find('filter')).focus({preventScroll:true})
  }
}
find('filter').onclick = () => { savedOnly=!savedOnly; render() }
render()
