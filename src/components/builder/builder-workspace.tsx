"use client";

import { useMutation } from "@tanstack/react-query";
import { formatDistanceToNowStrict } from "date-fns";
import { Check, CircleAlert, Eye, Save } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";

import { ErrorState, LoadingState } from "@/components/shared/async-state";
import { BoardRenderer } from "@/components/shared/board-renderer";
import { PageHeader } from "@/components/shared/page-header";
import { RightPreviewPanel } from "@/components/shared/right-preview-panel";
import { SplitPane } from "@/components/shared/split-pane";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useTemplateQuery } from "@/hooks/queries";
import { canEditTemplates, canPublishAll } from "@/lib/permissions";
import { catalogItems } from "@/mocks/domain-data";
import { simulate86, updateTemplateDraft } from "@/services/menuos-service";
import { useBuilderStore } from "@/store/builder-store";
import { useSessionStore } from "@/store/session-store";
import { AspectRatio, ReflowStrategy } from "@/types/domain";

const constraintsSchema = z.object({
  maxChars: z.number().min(20).max(300)
});

interface BuilderWorkspaceProps {
  templateId: string;
}

export function BuilderWorkspace({ templateId }: BuilderWorkspaceProps) {
  const role = useSessionStore((state) => state.role);

  const templateQuery = useTemplateQuery(templateId);
  const {
    templateDraft,
    selectedZoneId,
    unavailableItemIds,
    daypart,
    mobilePane,
    previewPulseKey,
    setTemplateDraft,
    updateTemplateMeta,
    updateZone,
    updateZoneStyle,
    setSelectedZoneId,
    setUnavailableItemIds,
    setDaypart,
    setMobilePane
  } = useBuilderStore();

  const [editableText, setEditableText] = useState("Fresh local deal available today");
  const [activeTab, setActiveTab] = useState("template");
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    if (templateQuery.data) {
      setTemplateDraft(templateQuery.data);
    }
  }, [templateQuery.data, setTemplateDraft]);

  const selectedZone = templateDraft?.zones.find((zone) => zone.id === selectedZoneId) ?? null;
  const canEdit = canEditTemplates(role);
  const canPublish = canPublishAll(role);

  const saveMutation = useMutation({
    mutationFn: updateTemplateDraft,
    onSuccess: (updated) => {
      setTemplateDraft(updated);
      setSaveMessage(`Draft saved ${formatDistanceToNowStrict(new Date(), { addSuffix: true })}`);
    }
  });

  const simulationMutation = useMutation({
    mutationFn: (itemIds: string[]) => simulate86(templateId, itemIds)
  });

  const zoneCount = templateDraft?.zones.length ?? 0;
  const editableCount = templateDraft?.zones.filter((zone) => !zone.locked).length ?? 0;

  const maxCharsIssue = useMemo(() => {
    if (!selectedZone?.editableConstraints) {
      return null;
    }

    const result = constraintsSchema.safeParse({ maxChars: selectedZone.editableConstraints.maxChars });
    return result.success ? null : result.error.issues[0]?.message;
  }, [selectedZone]);

  if (templateQuery.isLoading || !templateDraft) {
    return <LoadingState label="Loading template editor..." />;
  }

  if (templateQuery.isError) {
    return <ErrorState label="Unable to load builder template." onRetry={() => templateQuery.refetch()} />;
  }

  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Visual Designer"
        title={`${templateDraft.name} (v${templateDraft.version})`}
        description="Design locked and editable zones, simulate 86 behavior, and validate before publish."
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => setActiveTab("publish")}>
              <Eye className="h-4 w-4" />
              Review
            </Button>
            <Button
              size="sm"
              disabled={!canEdit || saveMutation.isPending}
              onClick={() => saveMutation.mutate({ templateId, draft: templateDraft })}
            >
              <Save className="h-4 w-4" />
              Save Draft
            </Button>
          </>
        }
      />

      <div className="flex items-center gap-2 rounded-md border border-border bg-card p-2 xl:hidden">
        <Button
          size="sm"
          variant={mobilePane === "editor" ? "default" : "outline"}
          onClick={() => setMobilePane("editor")}
        >
          Editor
        </Button>
        <Button
          size="sm"
          variant={mobilePane === "preview" ? "default" : "outline"}
          onClick={() => setMobilePane("preview")}
        >
          Preview
        </Button>
      </div>

      <SplitPane
        className="xl:grid-cols-[minmax(0,1.3fr)_minmax(420px,1fr)]"
        left={
          <div className={mobilePane === "preview" ? "hidden xl:block" : "block"}>
            <Card className="border-none shadow-[0_12px_30px_-20px_rgba(15,23,42,0.45)]">
              <CardHeader className="border-b border-border/60 pb-3">
                <CardTitle className="text-sm font-semibold">Template Builder</CardTitle>
                <p className="text-xs text-muted-foreground">
                  {zoneCount} zones total, {editableCount} editable, role: {role.replaceAll("_", " ")}
                </p>
              </CardHeader>
              <CardContent className="p-4">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid h-auto grid-cols-3 gap-1 bg-transparent p-0 lg:grid-cols-5">
                    <TabsTrigger value="template">Template</TabsTrigger>
                    <TabsTrigger value="zones">Zones</TabsTrigger>
                    <TabsTrigger value="styles">Styles</TabsTrigger>
                    <TabsTrigger value="rules">Rules</TabsTrigger>
                    <TabsTrigger value="publish">Publish</TabsTrigger>
                  </TabsList>

                  <TabsContent value="template" className="mt-4 space-y-4">
                    <div className="space-y-1">
                      <Label>Template Name</Label>
                        <Input
                          value={templateDraft.name}
                          onChange={(event) =>
                            updateTemplateMeta({ name: event.target.value })
                          }
                          disabled={!canEdit}
                        />
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="space-y-1">
                        <Label>Aspect Ratio</Label>
                        <Select
                          value={templateDraft.aspectRatio}
                          onValueChange={(value) =>
                            updateTemplateMeta({ aspectRatio: value as AspectRatio })
                          }
                          disabled={!canEdit}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="16:9">16:9 Landscape</SelectItem>
                            <SelectItem value="9:16">9:16 Portrait</SelectItem>
                            <SelectItem value="4:3">4:3</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <Label>Daypart Preview</Label>
                        <Select value={daypart} onValueChange={setDaypart}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Breakfast">Breakfast</SelectItem>
                            <SelectItem value="Lunch">Lunch</SelectItem>
                            <SelectItem value="Dinner">Dinner</SelectItem>
                            <SelectItem value="Late Night">Late Night</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label>Description</Label>
                      <Textarea
                        value="Primary drive-thru board with corporate core items and local editable promo banner."
                        onChange={() => undefined}
                        readOnly
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="zones" className="mt-4 space-y-3">
                    <div className="grid gap-2 lg:grid-cols-2">
                      {templateDraft.zones.map((zone) => (
                        <button
                          key={zone.id}
                          type="button"
                          className={`rounded-lg border p-3 text-left transition ${
                            zone.id === selectedZoneId
                              ? "border-primary bg-cyan-50"
                              : "border-border hover:bg-muted/50"
                          }`}
                          onClick={() => setSelectedZoneId(zone.id)}
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold">{zone.name}</p>
                            <span className="text-xs text-muted-foreground">{zone.locked ? "Locked" : "Editable"}</span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{zone.type.replaceAll("_", " ")}</p>
                        </button>
                      ))}
                    </div>

                    {selectedZone ? (
                      <div className="space-y-2 rounded-lg border border-border p-3">
                        <Label>Data Binding</Label>
                        <Input
                          value={selectedZone.dataBinding}
                          onChange={(event) =>
                            updateZone(selectedZone.id, { dataBinding: event.target.value })
                          }
                          disabled={!canEdit}
                        />

                        <label className="mt-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <input
                            type="checkbox"
                            checked={selectedZone.locked}
                            onChange={(event) => updateZone(selectedZone.id, { locked: event.target.checked })}
                            disabled={!canEdit}
                          />
                          Locked zone
                        </label>

                        {selectedZone.editableConstraints ? (
                          <div className="grid gap-2 sm:grid-cols-2">
                            <div className="space-y-1">
                              <Label tone="muted">Max characters</Label>
                              <Input
                                type="number"
                                value={selectedZone.editableConstraints.maxChars}
                                onChange={(event) =>
                                  updateZone(selectedZone.id, {
                                    editableConstraints: {
                                      ...selectedZone.editableConstraints!,
                                      maxChars: Number(event.target.value)
                                    }
                                  })
                                }
                                disabled={!canEdit}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label tone="muted">Allowed Media</Label>
                              <Input
                                value={selectedZone.editableConstraints.allowedMediaTypes.join(", ")}
                                readOnly
                              />
                            </div>
                          </div>
                        ) : null}
                        {maxCharsIssue ? (
                          <p className="flex items-center gap-1 text-xs text-destructive">
                            <CircleAlert className="h-3.5 w-3.5" />
                            {maxCharsIssue}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </TabsContent>

                  <TabsContent value="styles" className="mt-4 space-y-3">
                    {selectedZone ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-1">
                          <Label>Font Size</Label>
                          <Input
                            type="number"
                            value={selectedZone.style.fontSize}
                            onChange={(event) =>
                              updateZoneStyle(selectedZone.id, { fontSize: Number(event.target.value) })
                            }
                            disabled={!canEdit}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label>Font Weight</Label>
                          <Input
                            type="number"
                            value={selectedZone.style.fontWeight}
                            onChange={(event) =>
                              updateZoneStyle(selectedZone.id, { fontWeight: Number(event.target.value) })
                            }
                            disabled={!canEdit}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label>Text Color</Label>
                          <Input
                            value={selectedZone.style.color}
                            onChange={(event) => updateZoneStyle(selectedZone.id, { color: event.target.value })}
                            disabled={!canEdit}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label>Background Color</Label>
                          <Input
                            value={selectedZone.style.backgroundColor}
                            onChange={(event) =>
                              updateZoneStyle(selectedZone.id, { backgroundColor: event.target.value })
                            }
                            disabled={!canEdit}
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Select a zone to edit styling.</p>
                    )}
                  </TabsContent>

                  <TabsContent value="rules" className="mt-4 space-y-3">
                    <div className="space-y-1">
                      <Label>Reflow Strategy</Label>
                      <Select
                        value={templateDraft.reflowStrategy}
                        disabled={!canEdit}
                        onValueChange={(value) =>
                          updateTemplateMeta({ reflowStrategy: value as ReflowStrategy })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="compact_reflow">Compact reflow</SelectItem>
                          <SelectItem value="backfill">Backfill</SelectItem>
                          <SelectItem value="category_collapse">Category collapse</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 rounded-lg border border-border p-3">
                      <Label>Simulate 86 Items</Label>
                      <div className="grid gap-2">
                        {catalogItems.map((item) => (
                          <label key={item.id} className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={unavailableItemIds.includes(item.id)}
                              onChange={(event) => {
                                const next = event.target.checked
                                  ? [...unavailableItemIds, item.id]
                                  : unavailableItemIds.filter((id) => id !== item.id);
                                setUnavailableItemIds(next);
                              }}
                            />
                            <span>{item.name}</span>
                            <span className="text-xs text-muted-foreground">{item.availability}</span>
                          </label>
                        ))}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => simulationMutation.mutate(unavailableItemIds)}
                      >
                        Run Reflow Simulation
                      </Button>
                      {simulationMutation.data ? (
                        <p className="text-xs text-muted-foreground">
                          Applied {simulationMutation.data.reflowStrategy.replaceAll("_", " ")} to{" "}
                          {simulationMutation.data.impactedZones.length} zone(s).
                        </p>
                      ) : null}
                    </div>
                  </TabsContent>

                  <TabsContent value="publish" className="mt-4 space-y-3">
                    <Card className="bg-muted/35">
                      <CardContent className="space-y-3 p-4">
                        <p className="text-sm text-muted-foreground">
                          Validate and push this template to all targeted screens.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Button size="sm" disabled={!canPublish}>
                            Instant Publish
                          </Button>
                          <Button variant="outline" size="sm" disabled={!canPublish}>
                            Schedule Publish
                          </Button>
                          <Button variant="outline" size="sm" disabled={!canPublish}>
                            Compare Versions
                          </Button>
                        </div>
                        {!canPublish ? (
                          <p className="text-xs text-warning-foreground">
                            Current role cannot publish to all locations.
                          </p>
                        ) : null}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        }
        right={
          <div className={mobilePane === "editor" ? "hidden xl:block" : "block"}>
            <RightPreviewPanel
              pulse={previewPulseKey % 2 === 1}
              controls={
                <Select value={daypart} onValueChange={setDaypart}>
                  <SelectTrigger className="w-36">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Breakfast">Breakfast</SelectItem>
                    <SelectItem value="Lunch">Lunch</SelectItem>
                    <SelectItem value="Dinner">Dinner</SelectItem>
                    <SelectItem value="Late Night">Late Night</SelectItem>
                  </SelectContent>
                </Select>
              }
            >
              <BoardRenderer template={templateDraft} unavailableItemIds={unavailableItemIds} daypart={daypart} />
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Editable preview text</span>
                <span className="max-w-[230px] truncate">{editableText}</span>
              </div>
              <Textarea
                className="mt-2 min-h-14 text-xs"
                value={editableText}
                onChange={(event) => setEditableText(event.target.value)}
                maxLength={selectedZone?.editableConstraints?.maxChars ?? 120}
              />
            </RightPreviewPanel>
          </div>
        }
      />

      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {saveMessage ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">
            <Check className="h-3.5 w-3.5" />
            {saveMessage}
          </span>
        ) : null}
        {!canEdit ? <span>Read-only for current role.</span> : null}
      </div>
    </div>
  );
}
