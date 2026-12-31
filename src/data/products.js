const swatches = { sofa: ['#F0E4D8', '#4A3526', '#9E3F22'], chair: ['#E6E3DE', '#14262B'], table: ['#E0BC9C', '#4A3526'], credenza: ['#322011', '#DCC0AA'] }
const cats = { sofa: 'sofas', chair: 'lounge-chairs', dining: 'lounge-chairs', table: 'dining-tables', desk: 'dining-tables', credenza: 'credenzas', bed: 'beds', lamp: 'lighting' }
const p = (id, name, detail, price, room, tab, rating, reviews) =>
  ({ id, name, detail, price, room, tab, rating, reviews, image: `/img/${id}.jpg`, category: cats[id], colors: swatches[id] || [] })
// Product finishes, not interface colours.
// The first four match the Figma cards. The other four are sample values: edit them.
export const products = [
  p('sofa', 'Oslo Linen Sofa', 'Oatmeal linen, 84" wide', 1890, 'living', 'Best Sellers', 4.9, 142),
  p('chair', 'Sienna Lounge Chair', 'Solid walnut and bouclé', 890, 'living', 'New Arrivals', 4.8, 96),
  p('table', 'Aarhus Oak Table', 'White oak, seats 4–6', 1240, 'dining', 'Best Sellers', 4.9, 78),
  p('credenza', 'Kyoto Walnut Credenza', 'Black walnut, 70" wide', 1650, 'living', 'Trending', 5.0, 64),
  p('bed', 'Oak Frame Bed', 'Upholstered headboard', 1720, 'bedroom', 'Best Sellers', 4.8, 51),
  p('desk', 'Oak Writing Desk', 'Two drawers', 760, 'office', 'New Arrivals', 4.7, 33),
  p('lamp', 'Burl Wood Lamp', 'Linen shade', 240, 'bedroom', 'Trending', 4.8, 40),
  p('dining', 'Walnut Dining Chair', 'Leather seat', 420, 'dining', 'Trending', 4.9, 57),
]
export const rooms = [['living', 'Living Room', 'living'], ['dining', 'Dining Room', 'dining-room'],
  ['bedroom', 'Bedroom', 'bedroom'], ['office', 'Home Office', 'office']]
