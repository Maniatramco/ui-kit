import { MoreHorizontal, Pencil, Plus, Trash2, Upload } from "lucide-react";
import * as React from "react";
import { createRoot } from "react-dom/client";
import { Avatar, AvatarFallback, initials } from "../src/components/ui/avatar";
import { Badge } from "../src/components/ui/badge";
import { Button } from "../src/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../src/components/ui/card";
import { Checkbox } from "../src/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../src/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../src/components/ui/dropdown-menu";
import { FieldHint, Input, Label, Textarea } from "../src/components/ui/input";
import { NativeSelect } from "../src/components/ui/native-select";
import { Separator } from "../src/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../src/components/ui/sheet";
import { Skeleton } from "../src/components/ui/skeleton";
import { Switch } from "../src/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../src/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/components/ui/tabs";
import { toast, Toaster } from "../src/components/ui/toaster";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../src/components/ui/tooltip";
import { ConfirmDialog } from "../src/page/ConfirmDialog";
import { PageHeader, PageState } from "../src/page/PageHeader";
import { Metric, Panel, Progress, Status } from "../src/page/patterns";
import { ThemeProvider, useTheme, type ThemePreference } from "../src/theme/theme";
import "./gallery.css";

function ThemePicker() {
  const { preference, setPreference } = useTheme();
  return (
    <NativeSelect aria-label="Theme" value={preference} onChange={(e) => setPreference(e.target.value as ThemePreference)} className="w-36">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </NativeSelect>
  );
}

function Gallery() {
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 pb-16 sm:px-6">
      <PageHeader
        eyebrow="UI kit 0.1.0"
        title="Component gallery"
        description="Every kit component and page pattern, drawn with the kit's tokens. Switch the theme to check both."
        actions={
          <>
            <ThemePicker />
            <Button>
              <Upload /> Add documents
            </Button>
          </>
        }
      />

      <Panel title="Buttons" description="One primary button per view.">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">
            <Trash2 /> Delete
          </Button>
          <Button variant="link">Link</Button>
          <Button size="sm" variant="outline">Small</Button>
          <Button size="icon" variant="outline" aria-label="Add">
            <Plus />
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </Panel>

      <Panel title="Status, badges and progress">
        <div className="flex flex-wrap items-center gap-2">
          <Status>Done</Status>
          <Status>Running</Status>
          <Status>Awaiting approval</Status>
          <Status>Failed</Status>
          <Status>Draft</Status>
          <Separator orientation="vertical" className="mx-1 h-5" />
          <Badge>New</Badge>
          <Badge variant="secondary">12 documents</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="accent">Highlight</Badge>
          <Badge tone="success">Ready</Badge>
          <Badge tone="warning">Due soon</Badge>
          <Badge tone="danger">Blocked</Badge>
        </div>
        <div className="grid gap-1.5">
          <Progress value={58} label="Upload progress" />
          <span className="text-[13px] text-muted-foreground">7 of 12 documents</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Metric value="1,284" label="Documents" />
          <Metric value="96%" label="Answers with sources" />
          <Metric value="12" label="Collections" />
          <Metric value="3" label="Need review" />
        </div>
      </Panel>

      <div className="grid gap-6 md:grid-cols-2">
        <Panel title="Form">
          <div className="grid gap-1.5">
            <Label htmlFor="name">Collection name</Label>
            <Input id="name" placeholder="For example, Contracts 2026" />
            <FieldHint>Shown to everyone with access.</FieldHint>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="bad">Owner email</Label>
            <Input id="bad" aria-invalid defaultValue="not-an-email" />
            <FieldHint error>Enter an email address, such as name@example.com.</FieldHint>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="kind">Kind</Label>
            <NativeSelect id="kind" defaultValue="docs">
              <option value="docs">Documents</option>
              <option value="data">Data</option>
            </NativeSelect>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" placeholder="Anything people should know" />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox defaultChecked /> Index new uploads straight away
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Switch defaultChecked /> Show sources under answers
          </label>
        </Panel>

        <Card>
          <CardHeader>
            <CardTitle>Card</CardTitle>
            <CardDescription>A free card with header, content and footer.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{initials("Ada Lovelace")}</AvatarFallback>
              </Avatar>
              <div className="grid">
                <span className="text-sm font-medium">Ada Lovelace</span>
                <span className="text-xs text-text-faint">Edited 16:10 UTC</span>
              </div>
            </div>
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => toast.success("Saved")}>Show a toast</Button>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger render={<Button size="icon" variant="ghost" aria-label="Edit" />}>
                  <Pencil />
                </TooltipTrigger>
                <TooltipContent>Edit</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button size="icon" variant="ghost" aria-label="More actions" />}>
                <MoreHorizontal />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Pencil /> Rename
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive" onClick={() => setConfirmOpen(true)}>
                  <Trash2 /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardFooter>
        </Card>
      </div>

      <Panel title="Tabs and table">
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="review">Needs review</TabsTrigger>
          </TabsList>
          <TabsContent value="all">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Pages</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["Supplier agreement.pdf", "Ready", 14],
                  ["Invoice 4471.pdf", "Running", 2],
                  ["Scan 0032.tiff", "Failed", 1],
                ].map(([name, status, pages]) => (
                  <TableRow key={String(name)}>
                    <TableCell>{name}</TableCell>
                    <TableCell>
                      <Status>{String(status)}</Status>
                    </TableCell>
                    <TableCell className="text-right">{pages}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="review">
            <PageState kind="empty" title="Nothing to review" message="Documents that need a person's check appear here." />
          </TabsContent>
        </Tabs>
      </Panel>

      <Panel title="Page states" description="Loading, empty, error and partial: every screen shows them.">
        <div className="grid gap-3 sm:grid-cols-2">
          <Card><PageState kind="loading" message="Fetching your collections." /></Card>
          <Card><PageState kind="empty" title="No documents yet" message="Add documents to start asking questions." action={{ label: "Add documents", onClick: () => {} }} /></Card>
          <Card><PageState kind="error" title="Could not load documents" message="Check your connection, then try again." action={{ label: "Try again", onClick: () => {} }} /></Card>
          <Card><PageState kind="partial" title="Some documents are still indexing" message="Answers use only documents that are ready." /></Card>
        </div>
      </Panel>

      <Panel title="Overlays">
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Open dialog</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Rename collection</DialogTitle>
                <DialogDescription>The new name shows for everyone with access.</DialogDescription>
              </DialogHeader>
              <Input aria-label="Name" defaultValue="Contracts 2026" />
              <DialogFooter>
                <Button>Save name</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open side sheet</SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Sources</SheetTitle>
                <SheetDescription>Where this answer came from.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Open bottom sheet</SheetTrigger>
            <SheetContent side="bottom">
              <SheetHeader>
                <SheetTitle>Bottom sheet</SheetTitle>
                <SheetDescription>For phones.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>Delete collection</Button>
        </div>
      </Panel>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Delete this collection?"
        description="Its 12 documents and their answers are removed for everyone. This cannot be undone."
        confirmLabel="Delete collection"
        destructive
        onConfirm={() => setConfirmOpen(false)}
      />
      <Toaster />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <Gallery />
  </ThemeProvider>,
);
