export default function ProductImage({ p, i = 0, className = '' }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: p.color }}>
      <img src={`/images/${p.images[i % p.images.length]}.jpg`} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
    </div>)
}
