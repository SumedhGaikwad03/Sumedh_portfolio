import { render, screen, fireEvent, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AppRoutes } from "../src/App";
import {
  siteProfile,
  projectsData,
  experienceData,
  educationInfo,
  researchNote,
  stackGroups,
} from "../src/content";

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AppRoutes />
    </MemoryRouter>
  );
}

describe("Sumedh Gaikwad Portfolio — Full App Verification", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
    window.localStorage.clear();
  });

  it("renders Home with one h1, first-principles intro, Currently Building loop, 3 Selected Work cards, Experience, Skills, Academics, and Contact", () => {
    renderRoute("/");

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(/first principles/i);

    expect(screen.getByText(/Applied AI Engineer/)).toBeInTheDocument();
    expect(screen.getByText(/Full-Stack Developer/)).toBeInTheDocument();
    expect(screen.getByText("Pune, India")).toBeInTheDocument();
    expect(screen.getByText("OPEN_TO_WORK")).toBeInTheDocument();

    // Currently Building flow (no repo or demo links inside #building)
    const buildingSection = document.getElementById("building")!;
    expect(within(buildingSection).getByText("AI App Builder (Lovable-Scale Replica)")).toBeInTheDocument();
    expect(within(buildingSection).getByText("IN_PROGRESS")).toBeInTheDocument();
    expect(within(buildingSection).getByText("PROMPT")).toBeInTheDocument();
    expect(within(buildingSection).getByText("GENERATE")).toBeInTheDocument();
    expect(within(buildingSection).getByText("BUILD & VERIFY")).toBeInTheDocument();
    expect(within(buildingSection).getByText("SELF-HEAL")).toBeInTheDocument();
    expect(within(buildingSection).queryAllByRole("link")).toHaveLength(0);

    // First-principles scroll editorial band (Reason, Architect, Build)
    expect(screen.getByText("Reason")).toBeInTheDocument();
    expect(screen.getByText("Architect")).toBeInTheDocument();
    expect(screen.getByText("Build")).toBeInTheDocument();

    // Selected Work: strictly 3 GitHub-style project cards
    const workSection = document.getElementById("work")!;
    const workArticles = within(workSection).getAllByRole("article");
    expect(workArticles).toHaveLength(3);
    expect(within(workSection).getByText("Perps (PackBag)")).toBeInTheDocument();
    expect(within(workSection).getByText("Atrio")).toBeInTheDocument();
    expect(within(workSection).getByText("Virtual2Reality")).toBeInTheDocument();

    // External links enforce rel="noopener noreferrer"
    const externalLinks = Array.from(document.querySelectorAll('a[target="_blank"]'));
    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }

    // Academics matches resume.pdf
    const academicsSection = document.getElementById("academics")!;
    expect(within(academicsSection).getByText(/8\.83/)).toBeInTheDocument();
    expect(within(academicsSection).getByText(/9\.47/)).toBeInTheDocument();
    expect(within(academicsSection).getByText(/Published in IJIRT \(April 2026\)/)).toBeInTheDocument();
  });

  it("toggles smoothly from default terminal dark mode to light mode and back via BottomDock", () => {
    renderRoute("/");

    const toLightBtn = screen.getByRole("button", { name: "Switch to light mode" });
    expect(toLightBtn).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    fireEvent.click(toLightBtn);
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(window.localStorage.getItem("sumedh-portfolio-theme-v2")).toBe("light");

    const toDarkBtn = screen.getByRole("button", { name: "Switch to dark mode" });
    expect(toDarkBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(toDarkBtn);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("sumedh-portfolio-theme-v2")).toBe("dark");
  });

  it("supports Copy email with visible confirmation and aria-live announcement", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    renderRoute("/");
    const copyButton = screen.getByRole("button", { name: "Copy email" });
    fireEvent.click(copyButton);

    expect(writeText).toHaveBeenCalledWith(siteProfile.email);
    expect(await screen.findByText("Copied")).toBeInTheDocument();
    expect(screen.getByText(`Copied ${siteProfile.email} to clipboard`)).toBeInTheDocument();
  });

  it("renders Perps, Atrio, and Virtual2Reality case studies with interactive diagrams and per-route document.title", () => {
    for (const project of projectsData) {
      const { unmount } = renderRoute(`/projects/${project.slug}`);

      expect(document.title).toBe(`${project.name} — ${siteProfile.name}`);
      const h1s = screen.getAllByRole("heading", { level: 1 });
      expect(h1s).toHaveLength(1);
      expect(h1s[0]).toHaveTextContent(project.name);

      const diagramRegion = screen.getByRole("region", { name: `${project.diagram.title} nodes` });
      const nodeButtons = within(diagramRegion).getAllByRole("button");
      expect(nodeButtons.length).toBeGreaterThanOrEqual(4);

      const secondNode = project.diagram.nodes[1];
      fireEvent.click(nodeButtons[1]);
      expect(nodeButtons[1]).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText(secondNode.description)).toBeInTheDocument();

      const thirdNode = project.diagram.nodes[2];
      fireEvent.focus(nodeButtons[2]);
      expect(nodeButtons[2]).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText(thirdNode.description)).toBeInTheDocument();

      expect(screen.getByText("Text equivalent")).toBeInTheDocument();
      expect(screen.getByText(project.diagram.textEquivalent)).toBeInTheDocument();

      unmount();
    }
  });

  it("renders NotFound page for unknown routes and unknown project slugs", () => {
    const { unmount } = renderRoute("/unknown-route");
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Page not found")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back home/i })).toHaveAttribute("href", "/");
    unmount();

    renderRoute("/projects/unknown-slug");
    expect(screen.getByText("Page not found")).toBeInTheDocument();
  });

  it("keeps content invariants consistent with sources and free of excluded names", () => {
    expect(projectsData.map((p) => p.slug)).toEqual(["perps", "atrio", "virtual2reality"]);
    expect(experienceData).toHaveLength(2);
    expect(educationInfo.cgpa).toBe("8.83");
    expect(educationInfo.sgpa).toBe("9.47");
    expect(researchNote.paperUrl).toContain("199867");
    expect(stackGroups.map((g) => g.category)).toEqual([
      "Languages/UI",
      "Backend",
      "Data",
      "Infra",
      "AI",
    ]);

    const excludedTerms = [
      ["Fin", "ance One"].join(""),
      ["fin", "ance-one"].join(""),
      ["Smart", " Traffic"].join(""),
      ["smart-", "traffic"].join(""),
      ["FOR", "GE"].join(""),
      ["LLM_text", "_Praser"].join(""),
      ["STD |", " ENG"].join(""),
      ["Portfolio", "Mascot"].join(""),
      ["Custom", "Cursor"].join(""),
      ["Portfolio", "Boot"].join(""),
      ["Terminal", "Interface"].join(""),
      ["HeroSystem", "Probe"].join(""),
    ];

    const root = process.cwd();
    const files: string[] = [path.join(root, "index.html")];
    function walk(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx|css|html)$/.test(entry.name)) files.push(full);
      }
    }
    walk(path.join(root, "src"));

    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      for (const term of excludedTerms) {
        expect(text.includes(term)).toBe(false);
      }
    }

    const css = fs.readFileSync(path.join(root, "src", "index.css"), "utf8");
    expect(css).toContain("--font-signature: \"Alex Brush\"");
    expect(css).toContain("--font-serif: \"Newsreader\"");
    expect(css).toContain("--font-sans: \"Geist Sans\"");
    expect(css).toContain("--font-sketch: \"Virgil\"");
    expect(css).toContain("--font-mono: \"JetBrains Mono\"");
    expect(css).toContain("--color-accent: #34D399");
    expect(css).toContain("glass-dock");
  });
});
