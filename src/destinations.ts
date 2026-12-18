// Countries I have visited, shown as stamps in the Passport.

export interface Destination {
  code: string; // 3-letter code shown in the stamp
  name: string;
  pending?: boolean; // a trip that is booked but has not happened yet
}

export const destinations: Destination[] = [
  { code: 'NOR', name: 'Norway – grew up in Halden' },
  { code: 'SWE', name: 'Sweden' },
  { code: 'DNK', name: 'Denmark' },
  { code: 'DEU', name: 'Germany' },
  { code: 'POL', name: 'Poland' },
  { code: 'BLR', name: 'Belarus' },
  { code: 'BUL', name: 'Bulgaria'},
  { code: 'GBR', name: 'England' },
  { code: 'FRA', name: 'France' },
  { code: 'ITA', name: 'Italy' },
  { code: 'GRC', name: 'Greece – Kos' },
  { code: 'ESP', name: 'Spain – Gran Canaria & Tenerife' },
  { code: 'USA', name: 'USA – exchange in Utah' },
  { code: 'AUS', name: 'Australia – exchange in Brisbane' },
  { code: 'IND', name: 'India – Goa, January 2027', pending: true },
];
