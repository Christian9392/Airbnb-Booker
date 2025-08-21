import { FormEvent, useEffect, useState } from 'react';

export default function Home() {

  // set usestates
  const [listings, setListings] = useState<Listing[]>([]); 
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false)
  const [location, setLocation] = useState<string>("");
  const [property, setProperty] = useState<string>("");
  const [bedrooms, setBedrooms] = useState<string>("");
  const [propertyTypes, setPropertyTypes] = useState<PropertyType[]>([])
  const [numberBedrooms, setNumberBedrooms] = useState<NumberBedrooms[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Fetch data upon mount
  useEffect(() => {
    fetchInitialListings();
    fetchPropertyTypes();
    fetchNumberBedrooms();
  }, []);

  // Define types
  type Listing = {
    _id: string;
    name: string;
    summary: string;
    price: { $numberDecimal: string }; 
    review_scores: {
      review_scores_rating?: number;
    };
  };

  type PropertyType = {
    _id: string;
  };

  type NumberBedrooms = {
    _id: string;
  };


  // Fetch 20 random bookings at the start
  const fetchInitialListings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/random-listings");
      const data: Listing[] = await res.json();
      setListings(data);
    } catch (error) {
      console.error("Failed to fetch random listings", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch all property types
  const fetchPropertyTypes = async () => {
    const res = await fetch("http://localhost:3001/api/property-types");
    const data: PropertyType[] = await res.json();
    setPropertyTypes(data);
  }

  // Fetch all possible number of bedrooms
  const fetchNumberBedrooms = async () => {
    const res = await fetch("http://localhost:3001/api/bedrooms");
    const data: NumberBedrooms[] = await res.json();
    setNumberBedrooms(data);
  }
  
  // Post the user form data information
  const fetchFilters = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:3001/api/filters", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ location, property, bedrooms })
      });

      const data: Listing[] = await res.json();
      setListings(data);
    } catch (error) {
      console.error("Failed to fetch listings", error);
    } finally {
      setIsLoading(false);
    }
    setHasSubmitted(true)
  };


  // Handle user submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    fetchFilters();
  }

  return (
    <div className="container">

      <h2>Filters</h2>
      <form onSubmit={handleSubmit} className="filter-form">
        <label>
          Location
          <input name="Location" required onChange={(e) => setLocation(e.target.value)} />
        </label>
        <label>
          Property Type
          <select onChange={(e) => setProperty(e.target.value)}>
            <option value="">Select</option>
            {propertyTypes.map((type) => (
              <option key={type._id} value={type._id}>{type._id}</option>
            ))}
          </select>
        </label>
        <label>
          Number of Bedrooms
          <select onChange={(e) => setBedrooms(e.target.value)}>
            <option value="">Select</option>
            {numberBedrooms.map((number) => (
              <option key={number._id} value={number._id}>{number._id}</option>
            ))}
          </select>
        </label>
        <button type="submit">Find Listings</button>
      </form>

      <div>
        {hasSubmitted ? (
          <h2>{listings.length} Listings match your preference</h2>
        ) : (
          <h2>Random Listings</h2>
        )}
        {isLoading ? (
          <p>Loading...</p>
        ) : listings.length === 0 ? (
          <p>No listings found.</p>
        ) : (
          <div className="listings-grid">
            {listings.map((listing) => (
              <div key={listing._id} className="listing-card">
                <h3><a href={`/bookings/${listing._id}`}>{listing.name}</a></h3>
                <p><em>{listing.summary}</em></p>
                <p><strong>Daily Price:</strong> ${listing.price.$numberDecimal ?? "N/A"}</p>
                <p><strong>Review Score Rating:</strong> {listing.review_scores?.review_scores_rating ?? "N/A"}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
