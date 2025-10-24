// Example property data
// You can later replace this with real data from your backend or an API
window.PROPERTIES = [
    {
        id: 'p-001',
        name: 'Kilimanjaro Heights',
        address: '101 Summit Ave',
        price: 9500,
        beds: 2,
        baths: 1,
        thumbnail: 'images/indoor/d1.jpeg',
        rating: 4.2,
        amenities: ['Wi‑Fi', 'Laundry', 'CCTV'],
        photos: [
            'images/indoor/d1.jpeg',
            'images/indoor/d2.jpeg',
            'images/outdoors/2.jpeg'
        ],
        description: 'Affordable and quiet apartments with a view of the hills.',
        location: { country: 'Kenya',  city: 'Muranga' }
    },
    {
        id: 'p-002',
        name: 'Mk Villas',
        address: '42 Chagga Rd',
        price: 13500,
        beds: 3,
        baths: 2,
        thumbnail: 'images/indoor/d3.jpeg',
        rating: 4.7,
        amenities: ['Wi‑Fi', 'Parking', 'Kitchen', '24/7 Security'],
        photos: [
            'images/indoor/d3.jpeg',
            'images/indoor/d4.jpeg',
            'images/outdoors/3.jpeg'
        ],
        description: 'Spacious villas near Marangu with modern amenities for students.',
        location: { country: 'Kenya', city: 'Muranga' }
    },
    {
        id: 'p-003',
        name: 'Serengeti Suites',
        address: '8 Savannah Lane',
        price: 8000,
        beds: 1,
        baths: 1,
        thumbnail: 'images/indoor/d5.jpeg',
        rating: 3.9,
        amenities: ['Wi‑Fi', 'Laundry'],
        photos: [
            'images/indoor/d5.jpeg',
            'images/indoor/d6.jpeg',
            'images/outdoors/4.jpeg'
        ],
        description: 'Budget-friendly single rooms close to transit and campus.',
        location: { country: 'Kenya'  , city: 'Muranga '
            
        } 
    }, 

    {
        id: 'p-004',
        name: 'Nairobi Central Residences',
        address: '200 Kenyatta Ave',
        price: 19000,
        beds: 4,
        baths: 3,
        thumbnail: 'images/indoor/d7.jpeg',
        rating: 4.8,
        amenities: ['Wi‑Fi', 'Gym', 'Elevator', 'CCTV', 'Parking'],
        photos: [
            'images/indoor/d7.jpeg',
            'images/indoor/images.jpeg',
            'images/outdoors/5.jpeg'
        ],
        description: 'Premium multi-room units downtown with great connectivity.',
        location: { country: 'Kenya',  city: 'Muranga' }
    },
    {
        id: 'p-005',
        name: 'Moshi Garden Apartments',
        address: '55 Uhuru St',
        price: 11000,
        beds: 2,
        baths: 2,
        thumbnail: 'images/outdoors/d8.jpeg',
        rating: 4.4,
        amenities: ['Wi‑Fi', 'Kitchen', 'Parking'],
        photos: [
            'images/outdoors/d8.jpeg',
            'images/outdoors/download.jpeg',
            'images/indoor/d4.jpeg'
        ],
        description: 'Green courtyard apartments with shared kitchen facilities.',
        location: { country: 'Kenya', city: 'Muranga' }
    },
    {
    id: 'p-003',
    name: 'Greenwood Apartments',
    address: '9 Kangema Rd',
    price: 11000,
    beds: 2,
    baths: 1,
    thumbnail: 'images/indoor/d1.jpeg',
    rating: 4.3,
    amenities: ['Wi-Fi', 'Laundry', 'Balcony', '24/7 Security'],
    photos: [
      'images/indoor/d1.jpeg',
      'images/indoor/d2.jpeg',
      'images/outdoors/2.jpeg'
    ],
    description: 'Quiet apartments surrounded by greenery, ideal for small families.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-004',
    name: 'Sunrise Suites',
    address: 'Makuyu Heights',
    price: 15000,
    beds: 3,
    baths: 2,
    thumbnail: 'images/indoor/d5.jpeg',
    rating: 4.8,
    amenities: ['Wi-Fi', 'Gym', 'Swimming Pool', 'Parking'],
    photos: [
      'images/indoor/d5.jpeg',
      'images/indoor/d6.jpeg',
      'images/outdoors/4.jpeg'
    ],
    description: 'Modern suites offering scenic sunrise views and premium comfort.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-005',
    name: 'Muranga View Apartments',
    address: 'Muranga Town CBD',
    price: 12500,
    beds: 2,
    baths: 1,
    thumbnail: 'images/indoor/d7.jpeg',
    rating: 4.5,
    amenities: ['Wi-Fi', 'Lift', 'Kitchen', 'Security Cameras'],
    photos: [
      'images/indoor/d7.jpeg',
      'images/indoor/d8.jpeg',
      'images/outdoors/5.jpeg'
    ],
    description: 'Affordable apartments located within the town, close to all services.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-006',
    name: 'Palm Court Residences',
    address: 'Kahuro Estate',
    price: 18000,
    beds: 3,
    baths: 2,
    thumbnail: 'images/outdoors/purple.webp',
    rating: 4.9,
    amenities: ['Wi-Fi', 'Parking', 'Garden', '24/7 Security'],
    photos: [
      'images/indoor/d9.jpeg',
      'images/indoor/d10.jpeg',
      'images/outdoors/6.jpeg'
    ],
    description: 'Elegant residences with a peaceful garden and ample parking space.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-007',
    name: 'Hilltop Haven',
    address: 'Kiru Hills',
    price: 9500,
    beds: 1,
    baths: 1,
    thumbnail: 'images/indoor/d11.jpeg',
    rating: 4.2,
    amenities: ['Wi-Fi', 'Balcony', 'Laundry', 'Parking'],
    photos: [
      'images/indoor/d11.jpeg',
      'images/indoor/d12.jpeg',
      'images/outdoors/7.jpeg'
    ],
    description: 'Perfect for solo tenants or couples seeking a peaceful environment.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-008',
    name: 'Riverside Flats',
    address: 'Near Mathioya River',
    price: 14000,
    beds: 2,
    baths: 2,
    thumbnail: 'images/indoor/d13.jpeg',
    rating: 4.6,
    amenities: ['Wi-Fi', 'Parking', 'Kitchen', 'Security Guard'],
    photos: [
      'images/indoor/d13.jpeg',
      'images/indoor/d14.jpeg',
      'images/outdoors/8.jpeg'
    ],
    description: 'Serene riverside flats offering a refreshing natural ambiance.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-009',
    name: 'Elmwood Residence',
    address: 'Muranga East Rd',
    price: 16000,
    beds: 3,
    baths: 2,
    thumbnail: 'images/indoor/d15.jpeg',
    rating: 4.7,
    amenities: ['Wi-Fi', 'Gym', '24/7 Security', 'Parking'],
    photos: [
      'images/indoor/d15.jpeg',
      'images/indoor/d16.jpeg',
      'images/outdoors/9.jpeg'
    ],
    description: 'Spacious family-friendly apartments with modern facilities.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-010',
    name: 'Maragua Heights',
    address: 'Maragua Town Center',
    price: 12000,
    beds: 2,
    baths: 1,
    thumbnail: 'images/indoor/d17.jpeg',
    rating: 4.4,
    amenities: ['Wi-Fi', 'Kitchen', 'Laundry', 'Parking'],
    photos: [
      'images/indoor/d17.jpeg',
      'images/indoor/d18.jpeg',
      'images/outdoors/10.jpeg'
    ],
    description: 'Conveniently located apartments with easy access to public transport.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-011',
    name: 'Royal Nest Apartments',
    address: 'Muranga University Area',
    price: 10000,
    beds: 1,
    baths: 1,
    thumbnail: 'images/indoor/d19.jpeg',
    rating: 4.5,
    amenities: ['Wi-Fi', 'Study Area', 'Laundry', '24/7 Security'],
    photos: [
      'images/indoor/d19.jpeg',
      'images/indoor/d20.jpeg',
      'images/outdoors/11.jpeg'
    ],
    description: 'Popular choice for university students seeking comfort and safety.',
    location: { country: 'Kenya', city: 'Muranga' }
  },

  {
    id: 'p-012',
    name: 'Cedar Grove Homes',
    address: 'Kariara Road',
    price: 17000,
    beds: 3,
    baths: 2,
    thumbnail: 'images/indoor/d21.jpeg',
    rating: 4.8,
    amenities: ['Wi-Fi', 'Parking', 'Garden', 'Security Cameras'],
    photos: [
      'images/indoor/d21.jpeg',
      'images/indoor/d22.jpeg',
      'images/outdoors/12.jpeg'
    ],
    description: 'Luxury family homes offering tranquility and modern architecture.',
    location: { country: 'Kenya', city: 'Muranga' }
  }
];

