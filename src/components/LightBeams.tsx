export default function LightBeams() {
  return (
    <>
      <div className="projector-beam" />
      <div
        className="projector-beam"
        style={{
          left: "auto",
          right: "-20%",
          transform: "scaleX(-1) rotate(-14deg)",
          animationDelay: "-4s",
          opacity: 0.5,
        }}
      />
    </>
  );
}
