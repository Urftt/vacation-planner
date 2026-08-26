import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { CountriesPage } from "./pages/CountriesPage";
import { CountryHubsPage } from "./pages/CountryHubsPage";
import { SharePage } from "./pages/SharePage";
import { TravelMapPage } from "./pages/TravelMapPage";
import { TripBuilderPage } from "./pages/TripBuilderPage";
import { TripsPage } from "./pages/TripsPage";

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/landen" replace />} />
        <Route path="landen" element={<CountriesPage />} />
        <Route path="landen/:countryId" element={<CountryHubsPage />} />
        <Route path="reizen" element={<TripsPage />} />
        <Route path="reizen/:variantId" element={<TripBuilderPage />} />
        <Route path="reismap" element={<TravelMapPage />} />
        <Route path="delen" element={<SharePage />} />
        <Route path="*" element={<Navigate to="/landen" replace />} />
      </Route>
    </Routes>
  );
}
