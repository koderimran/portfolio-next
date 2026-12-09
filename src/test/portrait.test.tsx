import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ThemeProvider, useTheme } from "@/components/layout/ThemeProvider";
import { Portrait } from "@/components/ui/Portrait";
import { SITE } from "@/data/shared/site";

function Toggle() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={() => toggleTheme()}>{theme}</button>;
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});
afterEach(cleanup);

describe("Owner portrait", () => {
  it("uses the same transparent photo in light and dark theme", async () => {
    render(
      <ThemeProvider>
        <Toggle />
        <Portrait alt="Imran" className="" />
      </ThemeProvider>,
    );

    const img = screen.getByAltText("Imran");
    expect(img.getAttribute("src")).toBe(SITE.portrait);

    fireEvent.click(screen.getByRole("button", { name: "light" }));
    await waitFor(() => expect(document.documentElement.classList.contains("dark")).toBe(true));
    expect(img.getAttribute("src")).toBe(SITE.portrait);
  });

  it("reserves its real 500x500 size so the box does not jump when the file loads", () => {
    render(<Portrait alt="Imran" className="" />);

    const img = screen.getByAltText("Imran");
    expect(img.getAttribute("width")).toBe("500");
    expect(img.getAttribute("height")).toBe("500");
  });

  it("loads with high priority at the top of a page, and lazily when a page shows it further down", () => {
    const { rerender } = render(<Portrait alt="Imran" className="" />);
    expect(screen.getByAltText("Imran").getAttribute("fetchpriority")).toBe("high");
    expect(screen.getByAltText("Imran").getAttribute("loading")).toBeNull();

    rerender(<Portrait alt="Imran" className="" priority={false} />);
    expect(screen.getByAltText("Imran").getAttribute("loading")).toBe("lazy");
    expect(screen.getByAltText("Imran").getAttribute("fetchpriority")).toBeNull();
  });
});
