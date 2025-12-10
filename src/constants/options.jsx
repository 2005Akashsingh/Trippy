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

export const AIprompt = `Generate Travel Plan for Location: {location}, for {days} days for {traveller} with a {budget} budget. Give me a Hotels options list with HotelName, Hotel address. Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName,place details, place image url , geo coordinates , ticket pricing , time to travel each of location for 3 days with each day plan with best time to visit in JSON format`