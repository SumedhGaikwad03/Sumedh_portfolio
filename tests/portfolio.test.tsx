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

  it("renders Home with one h1, header nav, alternating Selected Work, Currently Building, How I Work, Experience, Skills, Academics, and Contact", () => {
    renderRoute("/");

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("I build from first principles and ship to production.");

    expect(screen.getByText(/Applied AI Engineer/)).toBeInTheDocument();
    expect(screen.getByText(/Full-Stack & Backend Developer/)).toBeInTheDocument();
    const headerNav = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(headerNav).toBeInTheDocument();
    expect(within(headerNav).queryByRole("link", { name: /Resume/i })).toBeNull();

    // Tilted Name Sticker & updated warm bio
    const heroSection = document.getElementById("hero")!;
    expect(
      within(heroSection).getByLabelText("Sumedh Gaikwad — From Pune, currently in Noida")
    ).toBeInTheDocument();
    expect(
      within(heroSection).getByText(
        /a computer engineering graduate with honours in AI and ML, from Pune and currently in Noida/
      )
    ).toBeInTheDocument();
    expect(within(heroSection).getByRole("link", { name: /Resume/i })).toHaveAttribute(
      "href",
      siteProfile.resumeUrl
    );

    // Currently Building serif line (no extra track cards, zero links inside #building)
    const buildingSection = document.getElementById("building")!;
    expect(within(buildingSection).getByText("AI App Builder with self-verifying code generation")).toBeInTheDocument();
    expect(within(buildingSection).getByText("In progress")).toBeInTheDocument();
    expect(within(buildingSection).getByText("Prompt it.")).toBeInTheDocument();
    expect(within(buildingSection).getByText("Generate it.")).toBeInTheDocument();
    expect(within(buildingSection).getByText("Break it.")).toBeInTheDocument();
    expect(within(buildingSection).getByText("Fix it.")).toBeInTheDocument();
    expect(within(buildingSection).getByText("Ship it.")).toBeInTheDocument();
    expect(
      within(buildingSection).getByText(
        "Every build is checked. Failures go back into the loop until it passes."
      )
    ).toBeInTheDocument();
    expect(within(buildingSection).queryByText("Production systems")).toBeNull();
    expect(within(buildingSection).queryAllByRole("link")).toHaveLength(0);

    // How I Work cards (Reason, Architect, Build — proof lines removed)
    const approachSection = document.getElementById("approach")!;
    expect(within(approachSection).getByText("Reason")).toBeInTheDocument();
    expect(within(approachSection).getByText("Architect")).toBeInTheDocument();
    expect(within(approachSection).getByText("Build")).toBeInTheDocument();
    expect(within(approachSection).queryByText(/Decimal-safe money math/)).toBeNull();
    expect(within(approachSection).queryByText(/GitHub Actions checks/)).toBeNull();

    // Selected Work: strictly 3 project cards with Source in action row
    const workSection = document.getElementById("work")!;
    const workArticles = within(workSection).getAllByRole("article");
    expect(workArticles).toHaveLength(3);
    expect(within(workSection).getByText("PackBag")).toBeInTheDocument();
    expect(within(workSection).getByText("Atrio")).toBeInTheDocument();
    expect(within(workSection).getByText("Virtual2Reality")).toBeInTheDocument();
    expect(within(workSection).queryByText("SumedhGaikwad03/Perps")).toBeNull();
    expect(within(workSection).getAllByText("Source")).toHaveLength(3);
    expect(within(workSection).getByText("VAPID Web Push")).toBeInTheDocument();
    expect(within(workSection).getByText("Client Project · Built End-to-End")).toBeInTheDocument();

    // Experience preserves original job locations in Pune & Virtual Reality story
    const experienceSection = document.getElementById("experience")!;
    expect(within(experienceSection).getByText(/Virtual Reality, Pune/)).toBeInTheDocument();
    expect(
      within(experienceSection).getByText(/one of Pune's top real estate brokerages/)
    ).toBeInTheDocument();
    expect(within(experienceSection).getByText(/Actima Software, Pune/)).toBeInTheDocument();

    // Contact location copy
    const contactSection = document.getElementById("contact")!;
    expect(
      within(contactSection).getByText("Open to work · From Pune, currently in Noida · Remote friendly")
    ).toBeInTheDocument();

    // External links enforce rel="noopener noreferrer"
    const externalLinks = Array.from(document.querySelectorAll('a[target="_blank"]'));
    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }

    // Academics matches resume.pdf and keeps Research in Quick Facts only
    const academicsSection = document.getElementById("academics")!;
    expect(within(academicsSection).getByText(/8\.83/)).toBeInTheDocument();
    expect(within(academicsSection).getByText(/9\.47/)).toBeInTheDocument();
    expect(academicsSection.textContent).not.toContain("D-DQN traffic signal optimization");
  });

  it("toggles cleanly from default dark mode to light mode and back via always-visible BottomDock", () => {
    renderRoute("/");

    const dockNav = screen.getByRole("navigation", { name: "Quick dock" });
    expect(dockNav).toBeVisible();

    const toLightBtn = within(dockNav).getByRole("button", { name: "Switch to light mode" });
    expect(toLightBtn).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    fireEvent.click(toLightBtn);
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(window.localStorage.getItem("sumedh-portfolio-theme-v3")).toBe("light");

    const toDarkBtn = within(dockNav).getByRole("button", { name: "Switch to dark mode" });
    expect(toDarkBtn).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(toDarkBtn);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(window.localStorage.getItem("sumedh-portfolio-theme-v3")).toBe("dark");
  });

  it("supports Copy email with visible confirmation and aria-live announcement", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    renderRoute("/");
    const copyButton = screen.getByRole("button", { name: `Copy ${siteProfile.email}` });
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
    expect(stackGroups.map((g) => g.category)).toEqual([
      "Frontend",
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
    expect(css).toContain("--font-mono: \"JetBrains Mono\"");
    expect(css).toContain("bw-gradient-text");
    expect(css).toContain("glass-dock");
    expect(css).toContain("hero-ambient-glow");
    expect(css).toContain("spotlight-border-glow");
  });
});
