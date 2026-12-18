import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const appRoot = fileURLToPath(new URL("..", import.meta.url));

describe("project setup", () => {
  it("declares the required dependencies and scripts", () => {
    const pkg = JSON.parse(readFileSync(`${appRoot}/package.json`, "utf-8"));

    expect(pkg.dependencies).toHaveProperty("leaflet");
    expect(pkg.devDependencies).toHaveProperty("typescript");
    expect(pkg.devDependencies).toHaveProperty("vite");
    expect(pkg.devDependencies).toHaveProperty("vitest");
    expect(pkg.scripts).toHaveProperty("dev");
    expect(pkg.scripts).toHaveProperty("build");
    expect(pkg.scripts).toHaveProperty("test");
  });

  it("has an index.html with a full-page map container and the app entry script", () => {
    const html = readFileSync(`${appRoot}/index.html`, "utf-8");

    expect(html).toMatch(/id="map"/);
    expect(html).toMatch(/<script[^>]*type="module"[^>]*src="\/src\/main\.ts"/);
  });

  it("builds successfully", () => {
    expect(() =>
      execSync("npm run build", { cwd: appRoot, stdio: "pipe" }),
    ).not.toThrow();
    expect(existsSync(`${appRoot}/dist`)).toBe(true);
  }, 120_000);
});
