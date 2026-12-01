// Client testimonials. The home page shows a testimonials section only when
// this list has at least one entry, so it stays hidden until real quotes are added.
//
// Add real client quotes only, with the client's permission, for example:
//   { quote: 'What the client actually said.', name: 'First L.', role: 'Owner, Business Name' },

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
}

export const testimonials: Testimonial[] = [];
