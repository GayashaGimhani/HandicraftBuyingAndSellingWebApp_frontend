import { useState, useEffect, useRef } from "react";
import Nav from "../Nav/Nav";
import axios from "axios";
import Artisan from "../Artisan/Artisan"; // Component to display single artisan
import { useReactToPrint } from "react-to-print";

const URL = "http://localhost:5001/artisans"; // Update this to your artisan API endpoint

const fetchHandler = async () => {
  return await axios.get(URL).then((res) => res.data);
};

function ArtisanDetails() {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    fetchHandler().then((data) => setArtisans(data.artisans));
  }, []);

  // Download PDF
  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "Artisans Report",
    onAfterPrint: () => alert("Artisans Report Successfully Downloaded!"),
  });

  // Search function
  const [searchQuery, setSearchQuery] = useState("");
  const [noResults, setNoResults] = useState(false);

  const handleSearch = () => {
    fetchHandler().then((data) => {
      const filteredArtisans = data.artisans.filter((artisan) =>
        Object.values(artisan).some((field) =>
          field.toString().toLowerCase().includes(searchQuery.toLowerCase())
        )
      );

      setArtisans(filteredArtisans);
      setNoResults(filteredArtisans.length === 0);
    });
  };

  return (
    <div>
      <Nav />
      <h1>Artisan Details</h1>

      <input
        type="text"
        name="search"
        placeholder="Search Artisan Details"
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      {noResults ? (
        <div>
          <p>No Artisans Found</p>
        </div>
      ) : (
        <div ref={componentRef}>
          {artisans &&
            artisans.map((artisan, i) => (
              <div key={i}>
                <Artisan artisan={artisan} />
              </div>
            ))}
        </div>
      )}

      <button
        style={{ position: "relative", zIndex: 1000 }}
        onClick={handlePrint}
      >
        Download Report
      </button>
    </div>
  );
}

export default ArtisanDetails;
