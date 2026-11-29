import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Badge } from "../src/components/ui/badge";
import { Button } from "../src/components/ui/button";
import { Card, CardContent, CardTitle } from "../src/components/ui/card";
import { Checkbox } from "../src/components/ui/checkbox";
import { Input, Label } from "../src/components/ui/input";
import { NativeSelect } from "../src/components/ui/native-select";
import { Switch } from "../src/components/ui/switch";
import { Table, TableBody, TableCell, TableRow } from "../src/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/components/ui/tabs";

describe("components render on the server", () => {
  it("Button defaults to type=button and lets a later class win", () => {
    const html = renderToStaticMarkup(<Button className="h-12">Save</Button>);
    expect(html).toContain('type="button"');
    expect(html).toContain("h-12");
    expect(html).not.toContain(" h-9 ");
  });

  it("Button variants", () => {
    expect(renderToStaticMarkup(<Button variant="destructive">Delete</Button>)).toContain("text-destructive");
    expect(renderToStaticMarkup(<Button size="icon" aria-label="Close" />)).toContain("size-9");
  });

  it("Badge with a tone uses the tone pair", () => {
    const html = renderToStaticMarkup(<Badge tone="success">Ready</Badge>);
    expect(html).toContain("--tone-emerald-fg");
    expect(html).not.toContain("bg-primary");
  });

  it("form controls", () => {
    expect(
      renderToStaticMarkup(
        <>
          <Label htmlFor="n">Name</Label>
          <Input id="n" />
          <NativeSelect defaultValue="a"><option value="a">A</option></NativeSelect>
          <Checkbox defaultChecked />
          <Switch />
        </>,
      ),
    ).toContain('for="n"');
  });

  it("Card and Table", () => {
    const html = renderToStaticMarkup(
      <Card interactive>
        <CardTitle>Title</CardTitle>
        <CardContent>
          <Table><TableBody><TableRow><TableCell>1</TableCell></TableRow></TableBody></Table>
        </CardContent>
      </Card>,
    );
    expect(html).toContain("ui-card--interactive");
    expect(html).toContain("ui-table-wrap");
  });

  it("Tabs", () => {
    const html = renderToStaticMarkup(
      <Tabs defaultValue="a">
        <TabsList><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger></TabsList>
        <TabsContent value="a">Panel A</TabsContent>
      </Tabs>,
    );
    expect(html).toContain('role="tablist"');
    expect(html).toContain("Panel A");
  });
});
