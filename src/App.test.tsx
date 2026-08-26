import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { WorkspaceProvider } from "./state/WorkspaceContext";

function renderApp(route = "/landen") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <WorkspaceProvider>
        <App />
      </WorkspaceProvider>
    </MemoryRouter>,
  );
}

describe("core end-to-end decision flow", () => {
  it("shortlists, creates a hub concept, builds a cross-country clone and marks a preference", async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.getByRole("heading", { name: "Welke landen verdienen verdieping?" })).toBeInTheDocument();
    const countryCards = screen.getAllByRole("article").filter((article) => article.classList.contains("country-card"));
    expect(countryCards).toHaveLength(8);

    const vietnamCard = countryCards.find((card) => within(card).queryByRole("heading", { name: "Vietnam" }));
    expect(vietnamCard).not.toBeNull();
    await user.click(within(vietnamCard!).getByRole("button", { name: "+ Shortlist" }));
    await user.type(within(vietnamCard!).getByPlaceholderText("Korte beslisnotitie…"), "Sterke combinatie van cultuur en natuur");
    await user.click(within(vietnamCard!).getByRole("link", { name: /Open hubkaart/ }));

    expect(screen.getByRole("heading", { name: /Vietnam: welke hubs dragen de reis/ })).toBeInTheDocument();
    for (let index = 0; index < 3; index += 1) {
      await user.click(screen.getAllByRole("button", { name: "+ kiezen" })[0]);
    }
    expect(screen.getByText("Zwak uitgewerkte directe verbinding: eerst gericht onderzoeken.")).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText("Waarom voelt deze combinatie kansrijk?"), "Drie duidelijke reisritmes");
    await user.click(screen.getByRole("button", { name: /Opslaan als reisvariant/ }));

    expect(screen.getByText("20 / 20 nachten")).toBeInTheDocument();
    expect(screen.getAllByText("vergelijkbaar").length).toBeGreaterThan(0);
    const nameInput = screen.getByRole("textbox", { name: "Naam reisvariant" });
    await user.clear(nameInput);
    await user.type(nameInput, "Vietnam noord naar kust");

    const removeButtons = screen.getAllByRole("button", { name: /verwijderen$/ });
    await user.click(removeButtons.at(-1)!);
    await user.selectOptions(screen.getByLabelText("Hub uit ander land toevoegen"), "penang");
    await user.click(screen.getByRole("button", { name: "Toevoegen" }));
    await user.click(screen.getByRole("button", { name: "Gebruik geadviseerde verdeling" }));
    expect(screen.getByText(/Maleisië · Noordwest/)).toBeInTheDocument();
    expect(screen.getByText("Hanoi → Ninh Binh → Penang")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Kloon variant" }));
    expect(screen.getByText(/Delta met Vietnam noord naar kust/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "maart" }));
    expect(screen.getByText(/Maand: april → maart/)).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "Toevoegen aan vergelijking" }));
    await user.click(screen.getByRole("link", { name: /Terug naar varianten/ }));

    expect(screen.getByRole("heading", { name: "Vietnam noord naar kust" })).toBeInTheDocument();
    const cards = screen.getAllByRole("article").filter((article) => article.classList.contains("variant-card"));
    expect(cards).toHaveLength(2);
    const originalCard = cards.find((card) => within(card).queryByRole("heading", { name: "Vietnam noord naar kust" }));
    await user.click(within(originalCard!).getByRole("checkbox", { name: "Vergelijk" }));
    expect(screen.getByRole("heading", { name: "Wat verandert er echt?" })).toBeInTheDocument();

    await user.click(within(originalCard!).getByRole("button", { name: "Markeer voorlopige voorkeur" }));
    await user.type(within(originalCard!).getByPlaceholderText("Leg de gezamenlijke reden vast…"), "Rustigste verdeling");
    expect(within(originalCard!).getByRole("button", { name: /Voorlopige voorkeur/ })).toBeInTheDocument();
  });
});
