import '../styles/glow.css';

/*
 * Vloeiende rood-zwarte gloed: vijf zachte vlekken (bordeaux, karmijn, sintel, wijnrood, een vleug koraal) die elk
 * hun eigen trage baan volgen. Samen geblurd en licht vervormd, zodat het geen vaste gradient is maar beweegt als
 * inkt in water. Met lichte korrel. Reduced motion: stilstaand. `className` bepaalt plaats en grootte.
 */
export default function FluidGlow({ className = '' }) {
  return (
    <div className={`glow ${className}`} aria-hidden="true">
      <div className="glow__field">
        <span className="glow__blob glow__blob--1" />
        <span className="glow__blob glow__blob--2" />
        <span className="glow__blob glow__blob--3" />
        <span className="glow__blob glow__blob--4" />
        <span className="glow__blob glow__blob--5" />
      </div>
      <div className="glow__grain" />
    </div>
  );
}
