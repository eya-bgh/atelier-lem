const MarqueeLogo = () => {
  return (
    <div className="py-2 bg-rouille/5 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Série 1 */}
        <div className="flex items-center gap-12">
          {[...Array(15)].map((_, i) => (
            <img 
              key={i} 
              src="/images/logo_hor.png" 
              alt="LEM Atelier" 
              className="h-16 w-auto opacity-40" 
            />
          ))}
        </div>
        {/* Série 2 - identique */}
        <div className="flex items-center gap-12">
          {[...Array(15)].map((_, i) => (
            <img 
              key={i + 15} 
              src="/images/logo_hor.png" 
              alt="LEM Atelier" 
              className="h-16 w-auto opacity-40" 
            />
          ))}
        </div>
        {/* Série 3 - pour être sûr */}
        <div className="flex items-center gap-12">
          {[...Array(15)].map((_, i) => (
            <img 
              key={i + 30} 
              src="/images/logo_hor.png" 
              alt="LEM Atelier" 
              className="h-16 w-auto opacity-40" 
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default MarqueeLogo