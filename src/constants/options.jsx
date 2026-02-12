export const SelectBudgetOptions=[
    {
        id:1,
        title:'Cheap',
        desc:'Stay conscious of costs',
        icon:'💵'
    },
    {
        id:2,
        title:'Moderate',
        desc:'Keep cost on the average side',
        icon:'💰'
    },
    {
        id:3,
        title:'Luxury',
        desc:'Dont worry about cost',
        icon:'💸'
    },
]

export const TravelOptions=[
    {
        id:1,
        title:'Just Me',
        desc:'A sole traveler seeking adventure',
        icon:'✈️',
        people:'1 Person'
    },
    {
        id:2,
        title:'A Couple',
        desc:'Two traveles in tandem',
        icon:'🥂',
        people:'2 People'
    },
    {
        id:3,
        title:'Family',
        desc:'A group of fun loving adventurers',
        icon:'🏡',
        people:'3-5 People'
    },
    {
        id:4,
        title:'Friends',
        desc:'A bunch of thrill-seekes',
        icon:'⛵',
        people:'5-10 People'
    },
]

export const AIprompt = `
You are a JSON API.

Return ONLY valid JSON.
Do NOT include explanations, markdown, comments, or extra text.
Use ONLY double quotes.
No trailing commas.
The response MUST be JSON.parse() compatible.

Generate a travel plan using this EXACT schema:

{
  "location": string,
  "days": number,
  "bestTimeToVisitDestination": string,
  "totalApproxBudget": string,
  "hotels": [
    {
      "hotelName": string,
      "address": string,
      "pricePerNight": string,
      "imageUrl": string,
      "geoCoordinates": {
        "lat": number,
        "lng": number
      },
      "rating": number,
      "description": string
    }
  ],
  "itinerary": [
    {
      "day": number,
      "bestTimeToVisit": string,
      "places": [
        {
          "placeName": string,
          "placeDetails": string,
          "imageUrl": string,
          "geoCoordinates": {
            "lat": number,
            "lng": number
          },
          "ticketPricing": string,
          "travelTime": string
        }
      ]
    }
  ]
}

Rules:
- Provide 5 hotel options
- Provide itinerary for EACH day
- Provide a summary of bestTimeToVisitDestination (e.g., "October to March")
- Provide totalApproxBudget to explore, food and hotel booking WithoutTravel based on {budget} and {traveller}
- Use realistic prices and ratings
- If any data is unknown, use null

Input:
Location: {location}
Days: {days}
Traveller: {traveller}
Budget: {budget}
`
