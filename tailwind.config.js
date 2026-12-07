export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { plum:'#401c36', ivory:'#f3ece4', blush:'#F4D9D7', beige:'#D4C0AC', sage:'#A8B5A0' },
    fontFamily: { display:['"Playfair Display"','serif'], sans:['"Zalando Sans"','system-ui','sans-serif'] },
    keyframes: { drift:{ '0%':{transform:'translateX(0)'}, '100%':{transform:'translateX(-50%)'} } },
    animation: { drift:'drift 28s linear infinite' }
  } }, plugins: []
}
