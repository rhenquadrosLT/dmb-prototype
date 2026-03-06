import { Template } from "@/types/domain";

interface BoardRendererProps {
  template: Template;
  unavailableItemIds?: string[];
  daypart?: string;
}

const ratioMap: Record<Template["aspectRatio"], string> = {
  "16:9": "aspect-[16/9]",
  "9:16": "aspect-[9/16]",
  "4:3": "aspect-[4/3]"
};

export function BoardRenderer({ template, unavailableItemIds = [], daypart = "Breakfast" }: BoardRendererProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{template.name}</span>
        <span>{daypart}</span>
      </div>
      <div className={`relative w-full overflow-hidden rounded-xl border border-border bg-slate-50 ${ratioMap[template.aspectRatio]}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(6,182,212,0.16),_transparent_42%),linear-gradient(180deg,_rgba(255,255,255,0.9),_rgba(241,245,249,0.95))]" />

        {template.zones.map((zone) => {
          const isImpacted = zone.type === "item_grid" && unavailableItemIds.length > 0;
          return (
            <div
              key={zone.id}
              className="absolute rounded-lg border border-white/70 shadow-sm"
              style={{
                left: `${zone.bounds.x}%`,
                top: `${zone.bounds.y}%`,
                width: `${zone.bounds.width}%`,
                height: `${zone.bounds.height}%`,
                background: zone.style.backgroundColor,
                color: zone.style.color
              }}
            >
              <div className="flex h-full flex-col justify-between p-2">
                <div className="flex items-center justify-between">
                  <p className="truncate text-[11px] font-semibold" style={{ fontFamily: zone.style.fontFamily }}>
                    {zone.name}
                  </p>
                  <span className={`text-[10px] font-medium ${zone.locked ? "text-slate-500" : "text-cyan-700"}`}>
                    {zone.locked ? "Locked" : "Editable"}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="truncate text-[10px] opacity-80">{zone.dataBinding}</p>
                  {isImpacted ? (
                    <p className="text-[10px] font-semibold text-orange-700">Reflowing after 86 event</p>
                  ) : (
                    <p className="text-[10px] text-slate-600">Content rendering nominal</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
