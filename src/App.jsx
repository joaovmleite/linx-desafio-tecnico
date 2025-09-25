import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Breweries from "./components/Breweries/Breweries";
import BreweryDetails from "./components/BreweryDetails/BreweryDetails";

const App = () => {
  const [selectedBrewery, setSelectedBrewery] = useState(null);
  const [filter, setFilter] = useState("micro");

  const handleSelectBrewery = (brewery) => setSelectedBrewery(brewery);
  const handleBack = () => setSelectedBrewery(null);
  const handleFilterChange = (newFilter) => setFilter(newFilter);

  return (
    <div className="App">
      <Header />
      {selectedBrewery ? (
        <BreweryDetails brewery={selectedBrewery} onBack={handleBack} />
      ) : (
        <Breweries
          onSelectBrewery={handleSelectBrewery}
          filter={filter}
          onFilterChange={handleFilterChange}
        />
      )}
    </div>
  );
};

export default App;
