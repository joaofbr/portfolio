const RAYS = [
  { a: -53, len: '140cqw', from: '40cqw', edge: '56cqw', peak: '60cqw', w: '3px', d: '0ms' },
  { a: -47, len: '150cqw', from: '44cqw', edge: '49.5cqw', peak: '62cqw', w: '1.5px', d: '140ms' },
  { a: -100, len: '112cqw', from: '50cqw', edge: '67.5cqw', peak: '72cqw', w: '3px', d: '70ms' },
  { a: -93, len: '104cqw', from: '52cqw', edge: '66.6cqw', peak: '74cqw', w: '1.5px', d: '210ms' },
  { a: -14, len: '260cqw', from: '10cqw', edge: '34.8cqw', peak: '44cqw', w: '2px', d: '280ms', soft: true },
  { a: 127, len: '170cqw', from: '80cqw', edge: '84cqw', peak: '94cqw', w: '2.5px', d: '350ms' },
]

export default function SunRays() {
  return (
    <span className="sun" aria-hidden="true">
      <span className="sun__glow" />
      {RAYS.map((ray) => (
        <span
          key={ray.a}
          className={`sun__ray${ray.soft ? ' sun__ray--soft' : ''}`}
          style={{
            '--a': `${ray.a}deg`,
            '--len': ray.len,
            '--from': ray.from,
            '--edge': ray.edge,
            '--peak': ray.peak,
            '--w': ray.w,
            '--d': ray.d,
          }}
        />
      ))}
    </span>
  )
}
