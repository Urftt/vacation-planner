import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RouteMap } from "./RouteMap";

describe("interactive route map", () => {
  it("renders local geography and connects a selected route", () => {
    const { container } = render(<RouteMap hubIds={["hanoi", "ninh-binh", "hoi-an"]} />);

    expect(screen.getByRole("img", { name: /Interactieve routekaart: Hanoi, Ninh Binh, Hoi An/ })).toBeInTheDocument();
    expect(container.querySelectorAll(".atlas-land path").length).toBeGreaterThan(100);
    expect(container.querySelector(".atlas-route")).toBeInTheDocument();
    expect(screen.getByText("Lijnen tonen de gekozen volgorde, niet de exacte weg of reistijd.")).toBeInTheDocument();
  });

  it("supports reliable marker selection and zoom controls", async () => {
    const user = userEvent.setup();
    const onActivate = vi.fn();
    render(
      <RouteMap
        hubIds={["hanoi", "ninh-binh", "hoi-an"]}
        activeHubId="hanoi"
        onActivate={onActivate}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Bekijk Hoi An op de kaart" }));
    expect(onActivate).toHaveBeenCalledWith("hoi-an");

    await user.click(screen.getByRole("button", { name: "Kaart vergroten" }));
    expect(screen.getByLabelText("Zoomniveau")).toHaveTextContent("135%");
  });

  it("shows unsequenced hubs without inventing a route", () => {
    const { container } = render(<RouteMap hubIds={["hanoi", "ninh-binh", "hoi-an"]} drawRoute={false} />);

    expect(screen.getByRole("img", { name: /Interactieve hubkaart/ })).toBeInTheDocument();
    expect(container.querySelector(".atlas-route")).not.toBeInTheDocument();
    expect(container.querySelector(".marker-sequence")).not.toBeInTheDocument();
  });
});
