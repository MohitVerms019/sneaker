export default function SneakerLighting() {
  return (
    <>
      <ambientLight intensity={0.85} />
      <hemisphereLight args={['#ffffff', '#c9c3b6', 1.1]} />
      <directionalLight
        position={[6, 9, 6]}
        intensity={2.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
      />
      <directionalLight position={[-7, 4, -5]} intensity={1.25} color="#fff4dc" />
      <spotLight position={[0, 8, -6]} angle={0.5} penumbra={1} intensity={70} color="#ffffff" />
    </>
  );
}
