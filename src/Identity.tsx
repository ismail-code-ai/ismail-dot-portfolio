// The same 5-column dot grid forms the monogram and compact menu.
export function Mark({ menu = false }: { menu?: boolean }) {
  const rows = menu ? ['10101','00000','10101','00000','10101']
    : ['11112','01110','01110','01110','11111']
  return <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
    {rows.join('').split('').map((cell, i) => cell !== '0' &&
      <circle key={i} cx={3 + i % 5 * 6} cy={3 + Math.floor(i / 5) * 6}
        r={menu ? 2.1 : 2.55} fill={cell === '2' || (menu && i === 12) ? 'var(--red)' : 'currentColor'} />)}
  </svg>
}
