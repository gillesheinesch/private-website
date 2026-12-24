import { buttonVariants } from "../button";

describe("buttonVariants", () => {
  it("applies the default variant and size", () => {
    const classes = buttonVariants();
    expect(classes).toContain("bg-cyan-600");
    expect(classes).toContain("h-10");
  });

  it("applies the outline variant and large size", () => {
    const classes = buttonVariants({ variant: "outline", size: "lg" });
    expect(classes).toContain("border-cyan-500/50");
    expect(classes).toContain("h-11");
  });
});
