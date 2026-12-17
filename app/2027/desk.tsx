import Image from "next/image";
import { Perch } from "./perch";
import "./desk.css";

export function Desk({ projects }: { projects: boolean }) {
  const scene = projects ? "workshop" : "writing";
  return (
    <div className="desk-horizon">
      <div className={`desk-view ${scene}`}>
        <Image
          src={`/2027/${scene}.webp`}
          width={2172}
          height={724}
          unoptimized
          alt={
            projects
              ? "A vintage computer in a workshop overlooking Belmonte at sunset."
              : "An open notebook, coffee and a lantern overlooking the rooftops of Belmonte."
          }
        />
        <Perch place={scene} />
        <div className="road-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
