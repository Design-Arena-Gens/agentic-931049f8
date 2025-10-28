import { WalkingMan } from "./components/WalkingMan";

export default function Page() {
  return (
    <main>
      <div className="hero">
        <div className="copy">
          <p className="eyebrow">City Life</p>
          <h1>A Man Walking on the Street</h1>
          <p>
            Experience a looping street scene crafted with motion graphics,
            clean lines, and a calm dusk palette. Built for the modern web.
          </p>
        </div>
      </div>
      <WalkingMan />
    </main>
  );
}
