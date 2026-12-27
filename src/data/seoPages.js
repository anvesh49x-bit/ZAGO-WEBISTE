import { PASSENGER_APP_URL, RIDER_APP_URL } from '../constants/links.js';

export const foodFAQ = {
  q: 'Does ZAGO provide food delivery?',
  a: 'Yes. ZAGO delivers food from local restaurants in Kanchikacherla, Andhra Pradesh. Open Food in the ZAGO app to see which restaurants deliver to your address.',
}
const foodLink = { label: 'Food delivery in Kanchikacherla', href: '/food-delivery-kanchikacherla' }

export const SEO_PAGES = {
  '/food-delivery-kanchikacherla': {
    path: '/food-delivery-kanchikacherla',
    title: 'ZAGO Food Delivery in Kanchikacherla | How to Order',
    metaDescription: foodFAQ.a,
    breadcrumbLabel: 'Food delivery',
    eyebrow: 'NEW IN THE ZAGO APP',
    h1: 'Food delivery in Kanchikacherla',
    lead: 'ZAGO delivers meals from local restaurants in Kanchikacherla, Andhra Pradesh. Order in the same app you use for rides and parcels.',
    ctas: [{label: 'Get ZAGO on Google Play', href: PASSENGER_APP_URL, external: true, primary: true}],
    sections: [
      {heading: '1. Pick a restaurant', body: 'Open Food to see which restaurants are available. Browse the menu and check prices before adding dishes.'},
      {heading: '2. Make it yours', body: 'Choose quantities and add a note for the kitchen, such as a request for less spice.'},
      {heading: '3. Confirm delivery', body: 'Check your delivery pin, address and order total. Place your order and a ZAGO rider will bring it to you.'},
    ],
    faqs: [
      foodFAQ,
      {q: 'How do I check delivery availability?', a: 'Open Food and check your delivery address in the app. Restaurant options can vary by location and time.'},
      {q: 'Where can I see my order total?', a: 'Add dishes to your cart and review the total in the app before you confirm the order.'},
      {q: 'Do I need a separate app?', a: 'No. You can order food, book rides and send parcels in the ZAGO passenger app.'}],
  },
  '/passenger-app': {
    path: '/passenger-app',
    title: 'ZAGO Passenger App – Book Bike Taxi Rides Easily',
    metaDescription:
      'Get ZAGO on Android to order food, send parcels and book bike taxis in Kanchikacherla. Choose your ride fare and track your rider.',
    breadcrumbLabel: 'ZAGO Passenger App',
    eyebrow: 'OFFICIAL PASSENGER APP',
    h1: 'ZAGO Passenger App',
    lead: 'Order food, send parcels or book a bike taxi in Kanchikacherla, Andhra Pradesh. View a suggested fare range, adjust your offer, track your assigned rider live, and verify trip start with your 4-digit Ride PIN.',
    ctas: [
      {
        label: 'Download ZAGO Passenger on Google Play',
        href: PASSENGER_APP_URL,
        external: true,
        primary: true,
      },
      {
        label: 'Bike Taxi in Kanchikacherla',
        href: '/kanchikacherla-bike-taxi',
        external: false,
        primary: false,
      },
    ],
    sections: [
      {
        heading: 'How to Order Food',
          body: 'Tap Food, pick a local restaurant and add dishes to your cart. Check the address and order total before confirming delivery.',
        },
        {
          heading: 'How to Book a Ride',
        body: 'Open ZAGO Passenger, enter your pickup and drop locations within the supported Kanchikacherla service area, review the suggested fare range, and send your ride request.',
      },
      {
        heading: 'Suggested & Adjustable Fares',
        body: 'Rides are priced at ₹7/km with a ₹20 minimum fare. Adjust your offer in ₹5 increments or optionally boost by ₹10, ₹20, or ₹30 while searching.',
      },
      {
        heading: 'Live Tracking & 4-Digit Ride PIN',
        body: 'Track your assigned rider live on the map and share your permanent 4-digit Ride PIN at pickup to verify the start of your trip.',
      },
      {
        heading: 'Direct Cash or UPI Payment',
        body: 'Pay your rider directly using Cash or direct UPI. ZAGO charges 0% platform commission and does not require an in-app wallet.',
      },
    ],
    faqs: [
      {
        q: 'Where can I use the ZAGO Passenger app?',
        a: 'ZAGO Passenger is currently live in Kanchikacherla, Andhra Pradesh, with Vijayawada and more cities coming soon.',
      },
      {
        q: 'How is trip start verified?',
        a: 'Every passenger has a permanent 4-digit Ride PIN used to verify the start of the trip with the assigned rider.',
      },
      {
        q: 'How do I pay for my ride?',
        a: 'You pay the rider directly via Cash or direct UPI at the end of the trip.',
      },
    ],
    relatedLinks: [
        foodLink,
      { label: 'ZAGO Rider App', href: '/rider-app' },
      { label: 'Bike Taxi in Kanchikacherla', href: '/kanchikacherla-bike-taxi' },
      { label: 'How to Book a Bike Taxi', href: '/blog/how-to-book-bike-taxi-in-kanchikacherla' },
      { label: 'ZAGO Passenger vs ZAGO Rider', href: '/blog/zago-passenger-vs-zago-rider' },
    ],
  },
  '/rider-app': {
    path: '/rider-app',
    title: 'ZAGO Rider App – Join ZAGO and Earn with Bike Rides',
    metaDescription:
      'Download ZAGO Rider on Google Play. Complete document verification, go online in Kanchikacherla, accept bike ride requests, and keep 100% of your fare with 0% commission.',
    breadcrumbLabel: 'ZAGO Rider App',
    eyebrow: 'OFFICIAL RIDER APP',
    h1: 'ZAGO Rider App',
    lead: 'Join ZAGO Rides as a verified two-wheeler rider in Kanchikacherla. Receive nearby ride requests, accept directly, and keep 100% of every fare with 0% platform commission.',
    ctas: [
      {
        label: 'Download ZAGO Rider on Google Play',
        href: RIDER_APP_URL,
        external: true,
        primary: true,
      },
      {
        label: 'How to Become a Rider',
        href: '/blog/how-to-become-a-bike-taxi-rider',
        external: false,
        primary: false,
      },
    ],
    sections: [
      {
        heading: 'Rider Registration & Documents',
        body: 'Submit personal details, vehicle information, a live selfie, Driving Licence, Registration Certificate (RC), and Vehicle Insurance directly in the app.',
      },
      {
        heading: 'Admin Verification',
        body: 'All rider applications undergo admin verification before you can go online and access ride operations.',
      },
      {
        heading: '0% Platform Commission',
        body: 'ZAGO charges 0% commission per trip. Riders receive payment directly from passengers via Cash or direct UPI.',
      },
      {
        heading: 'OTP / Ride PIN Verification',
        body: 'Verify trip start at pickup by entering the passenger’s 4-digit Ride PIN before beginning the ride.',
      },
    ],
    faqs: [
      {
        q: 'What documents are required to join ZAGO Rider?',
        a: 'You need a Driving Licence, Registration Certificate (RC), Vehicle Insurance, personal details, vehicle info, and a live selfie.',
      },
      {
        q: 'Does ZAGO charge commission on rides?',
        a: 'No. ZAGO operates on a 0% platform commission model—riders keep 100% of the fare.',
      },
      {
        q: 'How do riders get paid?',
        a: 'Passengers pay riders directly via Cash or direct UPI.',
      },
    ],
    relatedLinks: [
        foodLink,
      { label: 'ZAGO Passenger App', href: '/passenger-app' },
      { label: '0% Commission Model', href: '/blog/what-is-a-0-percent-commission-bike-taxi-platform' },
      { label: 'About ZAGO Rides', href: '/about-zago' },
    ],
  },
  '/kanchikacherla-bike-taxi': {
    path: '/kanchikacherla-bike-taxi',
    title: 'Bike Taxi in Kanchikacherla – ZAGO Rides',
    metaDescription:
      'Book reliable bike taxi rides in Kanchikacherla, Andhra Pradesh with ZAGO Rides. Transparent ₹7/km fares, live tracking, 4-digit Ride PIN, and 0% rider commission.',
    breadcrumbLabel: 'Bike Taxi in Kanchikacherla',
    eyebrow: 'LOCAL SERVICE · ANDHRA PRADESH',
    h1: 'Bike Taxi in Kanchikacherla',
    lead: 'ZAGO Rides is live in Kanchikacherla, Andhra Pradesh, connecting local commuters with verified two-wheeler riders for fast, affordable point-to-point rides.',
    ctas: [
      {
        label: 'Get ZAGO Passenger on Google Play',
        href: PASSENGER_APP_URL,
        external: true,
        primary: true,
      },
      {
        label: 'Join as a ZAGO Rider',
        href: '/rider-app',
        external: false,
        primary: false,
      },
    ],
    sections: [
      {
        heading: 'Active Coverage in Kanchikacherla',
        body: 'Both pickup and drop locations must be within the supported Kanchikacherla service area. Expansion to Vijayawada and nearby cities is planned.',
      },
      {
        heading: 'Transparent Local Pricing',
        body: 'Bike rides start at ₹7/km with a ₹20 minimum fare. View the suggested fare range and adjust your offer in ₹5 increments.',
      },
      {
        heading: 'Verified Riders & Ride PIN',
        body: 'Every ZAGO Rider completes admin document verification, and every trip starts with your 4-digit Ride PIN and live map tracking.',
      },
    ],
    faqs: [
      {
        q: 'Is ZAGO Rides available in Kanchikacherla now?',
        a: 'Yes. Kanchikacherla, Andhra Pradesh is ZAGO’s active launch location.',
      },
      {
        q: 'What is the minimum bike taxi fare in Kanchikacherla?',
        a: 'Bike rides are priced at ₹7/km with a ₹20 minimum fare.',
      },
    ],
    relatedLinks: [
        foodLink,
      { label: 'ZAGO Passenger App', href: '/passenger-app' },
      { label: 'How to Book in Kanchikacherla', href: '/blog/how-to-book-bike-taxi-in-kanchikacherla' },
      { label: 'About ZAGO Rides', href: '/about-zago' },
    ],
  },
  '/about-zago': {
    path: '/about-zago',
    title: 'About ZAGO | Bike Rides, Food and Parcel Delivery',
    metaDescription:
      'ZAGO is a local ride booking, food delivery and parcel delivery app operated by Arvex Technologies in Kanchikacherla, Andhra Pradesh.',
    breadcrumbLabel: 'About ZAGO',
    eyebrow: 'ABOUT THE PLATFORM',
    h1: 'About ZAGO',
    lead: 'ZAGO is a local app operated by Arvex Technologies in Kanchikacherla, Andhra Pradesh. You can book a bike taxi, order a meal or send a parcel from the same app.',
    ctas: [
      {
        label: 'Download ZAGO Passenger',
        href: PASSENGER_APP_URL,
        external: true,
        primary: true,
      },
      {
        label: 'Download ZAGO Rider',
        href: RIDER_APP_URL,
        external: true,
        primary: false,
      },
    ],
    sections: [
      {
        heading: 'Food and parcel delivery',
          body: 'For food, choose a restaurant and add dishes from its menu. For parcels, enter the pickup and drop addresses and the recipient details. A local rider handles delivery.',
        },
        {
          heading: 'Our Ride-Booking Model',
        body: 'Passengers receive a distance-based suggested fare range, can adjust their offer in ₹5 increments, and connect directly with nearby riders.',
      },
      {
        heading: '0% Rider Commission',
        body: 'Riders keep 100% of every fare and receive payment directly via Cash or direct UPI.',
      },
      {
        heading: 'Operated by Arvex Technologies',
        body: 'ZAGO Rides is designed and developed by Arvex Technologies, launching first in Kanchikacherla, Andhra Pradesh.',
      },
      {
        heading: 'Official Contact',
        body: 'For support, reach us at support.zago@gmail.com or +91 8520003931.',
      },
    ],
    faqs: [foodFAQ],
    relatedLinks: [
        foodLink,
      { label: 'ZAGO Passenger App', href: '/passenger-app' },
      { label: 'ZAGO Rider App', href: '/rider-app' },
      { label: 'Bike Taxi in Kanchikacherla', href: '/kanchikacherla-bike-taxi' },
      { label: 'ZAGO Rides Blog', href: '/blog' },
    ],
  },
};
