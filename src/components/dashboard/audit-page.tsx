import { publishRecords } from "@/mocks/domain-data";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AuditPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Audit"
        title="Immutable Activity Log"
        description="Every template edit, publish action, and approval decision is recorded here."
      />
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Recent Events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {publishRecords.map((record) => (
            <div key={record.id} className="rounded-md border p-3 text-sm">
              <p className="font-semibold">{record.id}</p>
              <p className="text-xs text-muted-foreground">
                {record.mode.replaceAll("_", " ")} to {record.targetScope}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
