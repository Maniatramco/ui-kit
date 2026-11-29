import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { addStatusTones, Progress, Status, statusTone } from "../src/page/patterns";
import { PageHeader, PageState } from "../src/page/PageHeader";
import { initials } from "../src/components/ui/avatar";
import { formatTitle, setAppName } from "../src/app/page-title";
import { resolveTheme } from "../src/theme/theme";

describe("statusTone", () => {
  it.each([
    ["Done", "success"],
    ["failed", "danger"],
    [" Awaiting approval ", "warning"],
    ["Draft", "neutral"],
    ["Running", "info"],
  ])("%s reads as %s", (word, tone) => {
    expect(statusTone(word)).toBe(tone);
  });

  it("learns an app's own words", () => {
    addStatusTones({ Reindexing: "warning" });
    expect(statusTone("reindexing")).toBe("warning");
  });
});

describe("Status and Progress", () => {
  it("Status carries its tone", () => {
    expect(renderToStaticMarkup(<Status>Failed</Status>)).toContain('data-tone="danger"');
  });

  it("Progress clamps and reports its value", () => {
    const html = renderToStaticMarkup(<Progress value={140} label="Upload" />);
    expect(html).toContain('aria-valuenow="100"');
    expect(html).toContain("width:100%");
    expect(renderToStaticMarkup(<Progress value={Number.NaN} />)).toContain('aria-valuenow="0"');
  });
});

describe("PageHeader and PageState", () => {
  it("PageHeader renders one h1 with eyebrow and actions", () => {
    const html = renderToStaticMarkup(<PageHeader eyebrow="Library" title="Documents" actions={<button>Add</button>} />);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain("ui-eyebrow");
    expect(html).toContain("ui-page-actions");
  });

  it("an error state is announced as an alert", () => {
    const html = renderToStaticMarkup(<PageState kind="error" title="Could not load" message="Try again." />);
    expect(html).toContain('role="alert"');
    expect(html).toContain('data-kind="error"');
  });

  it("a skeleton loading state shows placeholders", () => {
    const html = renderToStaticMarkup(<PageState kind="loading" skeleton />);
    expect(html).toContain('aria-label="Loading"');
    expect(html).toContain('data-slot="skeleton"');
  });
});

describe("helpers", () => {
  it("initials", () => {
    expect(initials("Ada Lovelace")).toBe("AL");
    expect(initials("  grace  ")).toBe("G");
    expect(initials("")).toBe("?");
  });

  it("page titles", () => {
    setAppName("App");
    expect(formatTitle("Settings")).toBe("Settings · App");
    expect(formatTitle()).toBe("App");
  });

  it("resolveTheme follows the device only for system", () => {
    expect(resolveTheme("system", "dark")).toBe("dark");
    expect(resolveTheme("light", "dark")).toBe("light");
  });
});
