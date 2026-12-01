import type { Project } from "@/lib/project-types";

/** "Built at" and "My role" lines shown on every project card and case study. */
export function Attribution({ project, className = "" }: { project: Project; className?: string }) {
  const rows = [
    { label: "Built at", value: project.built_at },
    { label: "My role", value: project.my_role },
    ...(project.team_note ? [{ label: "Team", value: project.team_note }] : []),
    // "[FILL IN]" values show in development only, so the live site never displays them.
  ].filter((row) => !(process.env.NODE_ENV === "production" && row.value.includes("[FILL IN]")));
  return (
    <dl className={`grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-1.5 text-sm ${className}`}>
      {rows.map((row) => (
        <div key={row.label} className="contents">
          <dt className="label pt-0.5 text-muted">{row.label}</dt>
          <dd className="text-heading">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
