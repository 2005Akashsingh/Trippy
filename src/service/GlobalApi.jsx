import { Loader } from "@googlemaps/js-api-loader";

const loader = new Loader({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  version: "weekly",
  libraries: ["places"]
});

export const getPlacePhoto = async (placeName) => {
  try {
    const google = await loader.load();
    // We create an invisible div because PlacesService requires an HTML element
    const service = new google.maps.places.PlacesService(document.createElement('div'));

    return new Promise((resolve) => {
      const request = {
        query: placeName,
        fields: ['photos'],
      };

      service.findPlaceFromQuery(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results[0].photos) {
          // getUrl returns the actual image link
          const photoUrl = results[0].photos[0].getUrl({ maxWidth: 800, maxHeight: 800 });
          resolve(photoUrl);
        } else {
          resolve(null);
        }
      });
    });
  } catch (error) {
    console.error("Error loading Google Maps SDK:", error);
    return null;
  }
};