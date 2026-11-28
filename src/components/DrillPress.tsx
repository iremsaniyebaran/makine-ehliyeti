import { useId } from 'react'
import { motion } from 'motion/react'
import type { MachineState } from '../state'

interface Props {
  machine: MachineState
  guardClosed: boolean
  keyRemoved: boolean
  clamped: boolean
  gloves: boolean
  className?: string
}

// Önden görünüşlü sütunlu matkap. Bütün parçalar duruma göre canlanır:
// koruyucu kapak açılır/kapanır, mandren anahtarı görünür, mengene sıkılır,
// çalışırken uç döner ve iner, kazada makine sarsılır ve acil stop yanar.
export default function DrillPress({ machine, guardClosed, keyRemoved, clamped, gloves, className }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (n: string) => `${n}-${uid}`
  const running = machine === 'running'
  const accident = machine === 'accident'
  const done = machine === 'done'
  const jawX = clamped ? 300 : 332

  return (
    <motion.svg
      viewBox="0 0 540 860"
      className={className}
      role="img"
      aria-label="Sütunlu matkap simülasyonu"
      animate={accident ? { x: [0, -12, 12, -9, 9, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.6 }}
    >
      <defs>
        <linearGradient id={id('steel')} x1="0" x2="1">
          <stop offset="0" stopColor="#5f6877" />
          <stop offset="0.45" stopColor="#d3d9e2" />
          <stop offset="1" stopColor="#6f7887" />
        </linearGradient>
        <linearGradient id={id('steelDark')} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8a93a2" />
          <stop offset="1" stopColor="#4b5361" />
        </linearGradient>
        <linearGradient id={id('yellow')} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd84d" />
          <stop offset="1" stopColor="#e0ad1c" />
        </linearGradient>
        <linearGradient id={id('yellowDark')} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f2c230" />
          <stop offset="1" stopColor="#c99a12" />
        </linearGradient>
        <linearGradient id={id('body')} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#353b47" />
          <stop offset="1" stopColor="#1d2129" />
        </linearGradient>
        <linearGradient id={id('chuck')} x1="0" x2="1">
          <stop offset="0" stopColor="#5b6473" />
          <stop offset="0.5" stopColor="#c3cad5" />
          <stop offset="1" stopColor="#5b6473" />
        </linearGradient>
        <linearGradient id={id('work')} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c6ccd6" />
          <stop offset="1" stopColor="#8d96a5" />
        </linearGradient>
        <radialGradient id={id('red')}>
          <stop offset="0" stopColor="#ff4d55" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ff4d55" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id('estopGlow')}>
          <stop offset="0" stopColor="#ff6a6e" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff6a6e" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id('bitClip')}>
          <rect x="265" y="412" width="10" height="36" />
        </clipPath>
      </defs>

      {/* zemin gölgesi */}
      <ellipse cx="270" cy="828" rx="215" ry="20" fill="rgba(0,0,0,0.45)" />

      {/* taban ve sütun */}
      <rect x="100" y="772" width="340" height="52" rx="12" fill={`url(#${id('body')})`} />
      <rect x="100" y="772" width="340" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
      <rect x="132" y="790" width="40" height="14" rx="4" fill="#16181d" />
      <rect x="368" y="790" width="40" height="14" rx="4" fill="#16181d" />
      <rect x="246" y="180" width="48" height="600" fill={`url(#${id('steel')})`} />

      {/* tabla */}
      <rect x="238" y="556" width="64" height="58" rx="8" fill="#2e333d" />
      <rect x="120" y="536" width="300" height="24" rx="6" fill={`url(#${id('steelDark')})`} />
      <rect x="160" y="545" width="60" height="5" rx="2" fill="rgba(0,0,0,0.3)" />
      <rect x="320" y="545" width="60" height="5" rx="2" fill="rgba(0,0,0,0.3)" />

      {/* mengene */}
      <rect x="160" y="506" width="232" height="32" rx="6" fill="#3a404c" />
      <rect x="160" y="456" width="36" height="54" rx="5" fill="#4a5160" />
      <motion.g animate={{ x: jawX - 300 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
        <rect x="300" y="456" width="36" height="54" rx="5" fill="#4a5160" />
        <rect x="336" y="474" width="84" height="10" rx="3" fill="#8b94a3" />
        <rect x="416" y="448" width="10" height="62" rx="5" fill="#16181d" />
        <circle cx="421" cy="448" r="8" fill="#16181d" />
        <circle cx="421" cy="510" r="8" fill="#16181d" />
      </motion.g>

      {/* iş parçası */}
      <motion.g
        animate={clamped ? { rotate: 0, x: 0 } : { rotate: -7, x: 8 }}
        style={{ originX: 0.5, originY: 0.5 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      >
        <rect x="196" y="466" width="104" height="42" rx="3" fill={`url(#${id('work')})`} stroke="#6f7887" strokeWidth="2" />
        {done && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <rect x="265" y="466" width="10" height="42" fill="#262a32" />
            <ellipse cx="270" cy="466" rx="7" ry="3" fill="#16181d" />
          </motion.g>
        )}
      </motion.g>

      {/* kafa */}
      <rect x="196" y="30" width="148" height="46" rx="16" fill="#2e333d" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={212 + i * 26} y="38" width="12" height="30" rx="4" fill="#3d4350" />
      ))}
      <rect x="124" y="64" width="292" height="62" rx="24" fill={`url(#${id('yellowDark')})`} />
      <rect x="110" y="110" width="320" height="192" rx="30" fill={`url(#${id('yellow')})`} />
      <rect x="110" y="282" width="320" height="20" rx="10" fill="rgba(0,0,0,0.10)" />
      <rect x="140" y="148" width="150" height="100" rx="14" fill="rgba(22,24,29,0.10)" />
      <text x="158" y="186" fontFamily="Oswald Variable, Oswald, Arial" fontSize="24" fontWeight="700" fill="rgba(22,24,29,0.75)" letterSpacing="2">
        ME-16
      </text>
      <rect x="158" y="204" width="110" height="6" rx="3" fill="rgba(22,24,29,0.25)" />
      <rect x="158" y="220" width="76" height="6" rx="3" fill="rgba(22,24,29,0.25)" />

      {/* çalıştırma anahtarı */}
      <rect x="318" y="148" width="36" height="58" rx="9" fill="#16181d" />
      <rect x="325" y="156" width="22" height="18" rx="5" fill={running ? '#3dbe7a' : '#1f6b3a'} />
      <rect x="325" y="180" width="22" height="18" rx="5" fill="#8f2329" />

      {/* acil stop */}
      {accident && (
        <motion.circle
          cx="392" cy="176" r="70"
          fill={`url(#${id('estopGlow')})`}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      )}
      <circle cx="392" cy="176" r="33" fill="#16181d" />
      <circle cx="392" cy="176" r="29" fill="none" stroke="#f2c230" strokeWidth="3" />
      <motion.circle
        cx="392" cy="176"
        fill={accident ? '#ff5a5f' : '#e5484d'}
        animate={{ r: accident ? 19 : 23 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      />

      {/* ilerleme kolu */}
      <g transform="translate(446 254)">
        <motion.g
          animate={running ? { rotate: [0, -42, -42, 0] } : { rotate: 0 }}
          transition={running ? { duration: 2.6, times: [0, 0.35, 0.8, 1], ease: 'easeInOut' } : { duration: 0.3 }}
          style={{ originX: 0.5, originY: 0.5 }}
        >
          <circle r="90" fill="transparent" />
          {[30, 150, 270].map((a) => {
            const r = (a * Math.PI) / 180
            const x = Math.cos(r) * 76
            const y = Math.sin(r) * 76
            return (
              <g key={a}>
                <line x1="0" y1="0" x2={x} y2={y} stroke="#a7b0be" strokeWidth="7" strokeLinecap="round" />
                <circle cx={x} cy={y} r="11" fill="#16181d" />
                {gloves && a === 30 && (
                  <motion.path
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    d={`M${x - 14} ${y - 4} q0 -16 14 -16 q16 0 16 16 l0 16 q0 10 -10 10 l-12 0 q-8 0 -8 -10 z`}
                    fill="#f08a24"
                    stroke="#b85f0d"
                    strokeWidth="2"
                  />
                )}
              </g>
            )
          })}
          <circle r="16" fill="#a7b0be" />
          <circle r="6" fill="#5f6877" />
        </motion.g>
      </g>

      {/* kazada kırmızı uyarı halkası */}
      {accident && (
        <motion.circle
          cx="270" cy="410" r="110"
          fill={`url(#${id('red')})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
      )}

      {/* iş mili, mandren, uç: çalışırken aşağı iner */}
      <motion.g
        animate={running ? { y: [0, 34, 34, 0] } : { y: 0 }}
        transition={running ? { duration: 2.6, times: [0, 0.35, 0.8, 1], ease: 'easeInOut' } : { duration: 0.3 }}
      >
        <rect x="256" y="300" width="28" height="64" fill={`url(#${id('steel')})`} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="279" y={308 + i * 12} width="5" height="2" fill="rgba(0,0,0,0.35)" />
        ))}
        <path d="M244 362 L296 362 L288 412 L252 412 Z" fill={`url(#${id('chuck')})`} />
        <rect x="246" y="372" width="48" height="3" fill="rgba(0,0,0,0.25)" />
        <rect x="249" y="390" width="42" height="3" fill="rgba(0,0,0,0.25)" />

        {/* matkap ucu */}
        <rect x="265" y="412" width="10" height="36" fill="#8b94a3" />
        <g clipPath={`url(#${id('bitClip')})`}>
          <g className={`bit-stripes${running ? ' spin' : ''}`}>
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1="260" y1={404 + i * 10} x2="280" y2={396 + i * 10} stroke="#4a5160" strokeWidth="3" />
            ))}
          </g>
        </g>
        <path d="M265 448 L275 448 L270 458 Z" fill="#5d6675" />

        {/* dönme izi */}
        {running && (
          <g>
            <path className="whirr" d="M232 372 Q220 392 232 412" stroke="#f2c230" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path className="whirr" d="M308 372 Q320 392 308 412" stroke="#f2c230" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* mandren anahtarı (unutulmuşsa) */}
        {!keyRemoved && (
          <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
            <rect x="290" y="382" width="48" height="9" rx="4" fill="#b5bdc9" stroke="#6f7887" strokeWidth="1.5" />
            <rect x="334" y="364" width="10" height="44" rx="4" fill="#b5bdc9" stroke="#6f7887" strokeWidth="1.5" />
          </motion.g>
        )}

        {/* şeffaf koruyucu kapak */}
        <motion.g
          animate={{ rotate: guardClosed ? 0 : -112 }}
          style={{ originX: 0, originY: 0 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        >
          <path
            d="M234 352 L306 352 L314 462 L226 462 Z"
            fill="rgba(160,205,255,0.16)"
            stroke="rgba(205,232,255,0.85)"
            strokeWidth="2.5"
          />
          <path d="M244 362 L252 452" stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
      </motion.g>

      {/* talaşlar */}
      {running &&
        Array.from({ length: 10 }, (_, i) => {
          const dir = i % 2 === 0 ? -1 : 1
          const dx = dir * (40 + (i % 5) * 18)
          const dy = -30 - (i % 4) * 14
          return (
            <motion.rect
              key={i}
              x="267" y="470" width="6" height="3" rx="1"
              fill={i % 3 === 0 ? '#f2c230' : '#c6ccd6'}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={{ x: [0, dx * 0.6, dx], y: [0, dy, dy + 70], opacity: [0, 1, 0], rotate: [0, 180, 360] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: 0.9 + i * 0.08, ease: 'easeOut' }}
            />
          )
        })}
    </motion.svg>
  )
}
