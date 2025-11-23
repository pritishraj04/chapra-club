export const properties = [
    {
        id: 1,
        title: 'Luxury Villa - Type A',
        price: '$1,200,000',
        beds: 4,
        baths: 5,
        area: 4500,
        image: '/hero-bg.png', // Reusing hero for now
        description: 'Experience the pinnacle of luxury living in this spacious Type A Villa. Featuring modern architecture, premium finishes, and a private garden.',
        features: ['Private Pool', 'Smart Home System', 'Double Height Ceiling', 'Maid\'s Room'],
        floorPlans: [
            { name: 'Ground Floor', image: '/floor-ground.png' },
            { name: 'First Floor', image: '/floor-first.png' }
        ]
    },
    {
        id: 2,
        title: 'Modern Apartment - 3BHK',
        price: '$850,000',
        beds: 3,
        baths: 3,
        area: 2200,
        image: '/amenities-bg.png', // Reusing amenities for now
        description: 'A stunning 3-bedroom apartment with panoramic city views. Designed for contemporary lifestyles with open-plan living areas.',
        features: ['Balcony', 'Gym Access', 'Parking', 'Concierge'],
        floorPlans: [
            { name: 'Layout Plan', image: '/floor-ground.png' }
        ]
    },
    {
        id: 3,
        title: 'Penthouse Suite',
        price: '$2,500,000',
        beds: 5,
        baths: 6,
        area: 6000,
        image: '/hero-bg.png',
        description: 'The ultimate in exclusivity. This penthouse offers unmatched luxury, a private terrace, and bespoke interiors.',
        features: ['Private Elevator', 'Rooftop Terrace', 'Jacuzzi', 'Home Theater'],
        floorPlans: [
            { name: 'Lower Level', image: '/floor-ground.png' },
            { name: 'Upper Level', image: '/floor-first.png' }
        ]
    }
];
