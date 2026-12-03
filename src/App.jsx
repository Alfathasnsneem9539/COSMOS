
import { Suspense, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls,
  Stars,
  useTexture
} from '@react-three/drei'
import * as THREE from 'three'
import './App.css'

// PLANET INFORMATION
const planetData = {
  Mercury: {
    number: '01',
    distance: '0.39 AU',
    diameter: '4,879 km',
    type: 'TERRESTRIAL PLANET',
    description: 'The smallest planet in our solar system and the closest to the Sun.',
    fact: 'A year on Mercury lasts just 88 Earth days.'
  },
  Venus: {
    number: '02',
    distance: '0.72 AU',
    diameter: '12,104 km',
    type: 'TERRESTRIAL PLANET',
    description: 'A world of thick clouds and an extremely hot atmosphere.',
    fact: 'Venus rotates in the opposite direction to most planets.'
  },
  Earth: {
    number: '03',
    distance: '1 AU',
    diameter: '12,742 km',
    type: 'TERRESTRIAL PLANET',
    description: 'Our home planet, the only world currently known to support life.',
    fact: 'About 71% of Earth’s surface is covered by water.'
  },
  Mars: {
    number: '04',
    distance: '1.52 AU',
    diameter: '6,779 km',
    type: 'TERRESTRIAL PLANET',
    description: 'The Red Planet, known for its dusty surface and enormous volcanoes.',
    fact: 'Mars is home to Olympus Mons, a giant shield volcano.'
  },
  Jupiter: {
    number: '05',
    distance: '5.2 AU',
    diameter: '139,820 km',
    type: 'GAS GIANT',
    description: 'The largest planet in our solar system, with powerful storms.',
    fact: 'Its Great Red Spot is a giant storm that has lasted for centuries.'
  },
  Saturn: {
    number: '06',
    distance: '9.58 AU',
    diameter: '116,460 km',
    type: 'GAS GIANT',
    description: 'A magnificent gas giant famous for its spectacular ring system.',
    fact: 'Saturn is less dense than water.'
  },
  Uranus: {
    number: '07',
    distance: '19.2 AU',
    diameter: '50,724 km',
    type: 'ICE GIANT',
    description: 'A pale blue ice giant that rotates with an extreme axial tilt.',
    fact: 'Uranus rotates on its side.'
  },
  Neptune: {
    number: '08',
    distance: '30.1 AU',
    diameter: '49,244 km',
    type: 'ICE GIANT',
    description: 'A distant blue ice giant with powerful winds and a dynamic atmosphere.',
    fact: 'Neptune takes about 165 Earth years to orbit the Sun.'
  }
}

// HOMEPAGE EARTH
function Earth() {
  const ref = useRef()
  const texture = useTexture('/earth-map.jpg')

  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.08
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.5, 96, 96]} />
      <meshStandardMaterial map={texture} roughness={0.8} />
    </mesh>
  )
}

// HOMEPAGE MOON
function Moon() {
  const ref = useRef()
  const texture = useTexture('/moon-map.jpg')

  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15
  })

  return (
    <group ref={ref}>
      <mesh position={[2.5, 0, 0]}>
        <sphereGeometry args={[0.28, 64, 64]} />
        <meshStandardMaterial map={texture} />
      </mesh>
    </group>
  )
}

function EarthScene() {
  return (
    <Canvas
      className="scene"
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <Stars radius={100} depth={50} count={1500} factor={4} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 3, 5]} intensity={2.5} />

      <Suspense fallback={null}>
        <Earth />
        <Moon />
      </Suspense>

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={2.5}
        maxDistance={8}
      />
    </Canvas>
  )
}

// ORIGINAL TEXTURED SUN
function Sun() {
  const ref = useRef()
  const texture = useTexture('/sun-map.jpg')

  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.035
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.6, 128, 128]} />
      <meshBasicMaterial
        map={texture}
        toneMapped={false}
      />
    </mesh>
  )
}

// REUSABLE CLICKABLE PLANET
function ClickablePlanet({
  name,
  texturePath,
  radius,
  distance,
  spin,
  onSelect
}) {
  const ref = useRef()
  const texture = useTexture(texturePath)

  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * spin
  })

  return (
    <mesh
      ref={ref}
      position={[distance, 0, 0]}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(name)
      }}
    >
      <sphereGeometry args={[radius, 96, 96]} />
      <meshStandardMaterial map={texture} roughness={0.85} />
    </mesh>
  )
}

// PLANET ORBIT
function PlanetOrbit({
  name,
  texturePath,
  radius,
  distance,
  spin,
  orbitSpeed,
  onSelect
}) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * orbitSpeed
  })

  return (
    <group ref={ref}>
      <ClickablePlanet
        name={name}
        texturePath={texturePath}
        radius={radius}
        distance={distance}
        spin={spin}
        onSelect={onSelect}
      />
    </group>
  )
}

// SATURN
function Saturn({ onSelect }) {
  const ref = useRef()
  const [saturnTexture, ringTexture] = useTexture([
    '/saturn-map.jpg',
    '/saturn-ring.png'
  ])

  saturnTexture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.07
  })

  return (
    <group ref={ref} position={[8.8, 0, 0]}>
      <mesh
        onClick={(event) => {
          event.stopPropagation()
          onSelect('Saturn')
        }}
      >
        <sphereGeometry args={[0.55, 96, 96]} />
        <meshStandardMaterial map={saturnTexture} roughness={0.9} />
      </mesh>

      <mesh rotation={[Math.PI / 2.7, 0, 0]}>
        <ringGeometry args={[0.72, 1.25, 128]} />
        <meshStandardMaterial
          map={ringTexture}
          side={THREE.DoubleSide}
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function SaturnOrbit({ onSelect }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.09
  })

  return (
    <group ref={ref}>
      <Saturn onSelect={onSelect} />
    </group>
  )
}

// URANUS
function Uranus({ onSelect }) {
  const ref = useRef()
  const texture = useTexture('/uranus-map.jpg')

  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.06
  })

  return (
    <group ref={ref} position={[10.5, 0, 0]}>
      <mesh
        onClick={(event) => {
          event.stopPropagation()
          onSelect('Uranus')
        }}
      >
        <sphereGeometry args={[0.45, 96, 96]} />
        <meshStandardMaterial map={texture} roughness={0.9} />
      </mesh>

      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <ringGeometry args={[0.57, 0.68, 128]} />
        <meshStandardMaterial
          color="#aebfc1"
          side={THREE.DoubleSide}
          transparent
          opacity={0.3}
          roughness={1}
          depthWrite={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.5, 0, 0]}>
        <ringGeometry args={[0.7, 0.85, 128]} />
        <meshStandardMaterial
          color="#c0d0d2"
          side={THREE.DoubleSide}
          transparent
          opacity={0.18}
          roughness={1}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

function UranusOrbit({ onSelect }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.035
  })

  return (
    <group ref={ref}>
      <Uranus onSelect={onSelect} />
    </group>
  )
}

// NEPTUNE
function Neptune({ onSelect }) {
  const ref = useRef()
  const texture = useTexture('/neptune-map.jpg')

  texture.colorSpace = THREE.SRGBColorSpace

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.055
  })

  return (
    <mesh
      ref={ref}
      position={[12, 0, 0]}
      onClick={(event) => {
        event.stopPropagation()
        onSelect('Neptune')
      }}
    >
      <sphereGeometry args={[0.43, 96, 96]} />
      <meshStandardMaterial map={texture} roughness={0.85} />
    </mesh>
  )
}

function NeptuneOrbit({ onSelect }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.025
  })

  return (
    <group ref={ref}>
      <Neptune onSelect={onSelect} />
    </group>
  )
}

// COMPLETE SOLAR SYSTEM
function SolarSystemScene({ onSelect }) {
  return (
    <Canvas
      className="solar-scene"
      camera={{ position: [0, 0, 27], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <color attach="background" args={['#000000']} />

      <Stars
        radius={100}
        depth={50}
        count={2500}
        factor={4}
        saturation={0}
        fade
        speed={0.25}
      />

      <ambientLight intensity={0.25} />

      <pointLight
        position={[0, 0, 0]}
        intensity={80}
        color="#fff0c2"
        distance={35}
      />

      <Suspense fallback={null}>
        <Sun />

        <PlanetOrbit
          name="Mercury"
          texturePath="/mercury-map.jpg"
          radius={0.18}
          distance={2.5}
          spin={0.12}
          orbitSpeed={0.45}
          onSelect={onSelect}
        />

        <PlanetOrbit
          name="Venus"
          texturePath="/venus-map.jpg"
          radius={0.3}
          distance={3.4}
          spin={0.025}
          orbitSpeed={0.32}
          onSelect={onSelect}
        />

        <PlanetOrbit
          name="Earth"
          texturePath="/earth-map.jpg"
          radius={0.36}
          distance={4.4}
          spin={0.12}
          orbitSpeed={0.24}
          onSelect={onSelect}
        />

        <PlanetOrbit
          name="Mars"
          texturePath="/mars-map.jpg"
          radius={0.27}
          distance={5.5}
          spin={0.1}
          orbitSpeed={0.18}
          onSelect={onSelect}
        />

        <PlanetOrbit
          name="Jupiter"
          texturePath="/jupiter-map.jpg"
          radius={0.65}
          distance={7}
          spin={0.08}
          orbitSpeed={0.12}
          onSelect={onSelect}
        />

        <SaturnOrbit onSelect={onSelect} />
        <UranusOrbit onSelect={onSelect} />
        <NeptuneOrbit onSelect={onSelect} />
      </Suspense>

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={4}
        maxDistance={36}
        enableDamping
        dampingFactor={0.05}
      />
    </Canvas>
  )
}

// PLANET INFORMATION PANEL
function PlanetInfoPanel({ name, onClose }) {
  if (!name) return null

  const info = planetData[name]

  return (
    <div className="planet-panel">
      <button
        className="planet-panel-close"
        onClick={onClose}
        aria-label="Close planet information"
      >
        ×
      </button>

      <p className="panel-eyebrow">
        COSMOS DISCOVERY · {info.number}
      </p>

      <h2>{name}</h2>

      <p className="panel-type">{info.type}</p>

      <p className="panel-description">
        {info.description}
      </p>

      <div className="planet-stats">
        <div>
          <span>DISTANCE FROM SUN</span>
          <strong>{info.distance}</strong>
        </div>

        <div>
          <span>DIAMETER</span>
          <strong>{info.diameter}</strong>
        </div>
      </div>

      <div className="planet-fact">
        <span>DID YOU KNOW?</span>
        <p>{info.fact}</p>
      </div>
    </div>
  )
}

// MAIN HOMEPAGE
function App() {
  const [selectedPlanet, setSelectedPlanet] = useState(null)

  return (
    <main className="cosmos-page">
      <section className="cosmos-container" id="home">
        <nav className="navigation">
          <a href="#home" className="logo">
            C<span>.</span>OSMOS
          </a>

          <ul className="nav-links">
            <li><a href="#home">HOME</a></li>
            <li><a href="#solar-system">EXPLORE</a></li>
            <li><a href="#about">ABOUT</a></li>
          </ul>
        </nav>

        <section className="hero-content">
          <p className="eyebrow">THE UNIVERSE IS WAITING</p>

          <h1>
            Explore the<br />
            <span>Unknown.</span>
          </h1>

          <p className="hero-description">
            Journey through the wonders of our universe.
            Discover planets, explore distant worlds and
            experience space in an entirely new dimension.
          </p>

          <a href="#solar-system" className="explore-button">
            BEGIN THE JOURNEY <span>↗</span>
          </a>
        </section>

        <EarthScene />

        <section className="planet-info">
          <h2>Earth</h2>
          <p>THE BLUE PLANET · 01</p>
        </section>

        <div className="explore-label">
          <span>DRAG</span> TO EXPLORE
        </div>

        <a href="#solar-system" className="scroll-indicator">
          SCROLL TO DISCOVER <span>↓</span>
        </a>
      </section>

      <section className="solar-system-section" id="solar-system">
        <SolarSystemScene onSelect={setSelectedPlanet} />

        <PlanetInfoPanel
          name={selectedPlanet}
          onClose={() => setSelectedPlanet(null)}
        />
      </section>

      <footer className="cosmos-footer" id="about">
        <p>C<span>.</span>OSMOS</p>
        <span>AN EXPLORATION OF THE UNKNOWN</span>
      </footer>
    </main>
  )
}

export default App
