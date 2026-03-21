// Counting animation
useEffect(() => {
  if (!isAnimating) return
  const target = 89.8
  const step = target / 60
  const timer = setInterval(() => {
    setVisibilityScore((prev) => {
      if (prev >= target) { clearInterval(timer); return target }
      return Math.min(prev + step, target)
    })
  }, 16)
  return () => clearInterval(timer)
}, [isAnimating])

// Progressive chart draw
useEffect(() => {
  if (!isAnimating) return
  let i = 0
  const timer = setInterval(() => {
    if (i >= chartPoints.length) { clearInterval(timer); return }
    setAnimatedPoints((prev) => [...prev, chartPoints[i]])
    i++
  }, 120)
  return () => clearInterval(timer)
}, [isAnimating])

// SVG polyline from points array
const polylinePoints = animatedPoints
  .map((y, x) => `${(x / (chartPoints.length - 1)) * 280},${80 - (y / 100) * 70}`)
  .join(' ')
