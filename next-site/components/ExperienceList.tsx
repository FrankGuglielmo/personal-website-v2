import Image from "next/image";
import { workItems, type WorkRole } from "@/data/work";

function Role({ role }: { role: WorkRole }) {
  const [first, ...rest] = role.description;
  return (
    <div className="fg-role">
      <div className="fg-role-head">
        <span className="fg-role-title">{role.title}</span>
        <span className="fg-when">
          {role.startDate.trim()} to {role.endDate.trim().toLowerCase() === "present" ? "present" : role.endDate.trim()}
        </span>
      </div>
      <ul>{first && <li>{first}</li>}</ul>
      {rest.length > 0 && (
        <details>
          <summary>Show {rest.length} more</summary>
          <ul>
            {rest.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default function ExperienceList() {
  return (
    <ol className="fg-xp">
      {workItems.map((item) => (
        <li key={item.id} className="fg-job">
          <Image className="fg-job-logo" src={item.imageSrc} alt="" width={112} height={112} sizes="56px" />
          <div>
            <h3>{item.company}</h3>
            {item.roles.map((role) => (
              <Role key={role.title} role={role} />
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
