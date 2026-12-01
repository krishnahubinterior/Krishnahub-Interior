export const photos = {
  hero: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=88',
  living: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=82',
  dining: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=82',
  kitchen: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=82',
  bedroom: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=82',
  details: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=82',
  office: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=82',
  cafe: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1100&q=82',
  villa: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=82',
  journal: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=82',
};

export const services = [
  { slug: 'modular-kitchen', name: 'Modular Kitchen Design', category: 'Residential', image: photos.kitchen, description: 'A considered kitchen makes everyday rituals feel effortless. We balance intuitive storage, durable finishes, and a layout tailored to the way you cook.' },
  { slug: 'bedroom-interiors', name: 'Bedroom Interior Design', category: 'Residential', image: photos.bedroom, description: 'Thoughtful lighting, tactile materials, and considered storage come together in a restful personal retreat.' },
  { slug: 'living-room-interiors', name: 'Living Room Interior Design', category: 'Residential', image: photos.living, description: 'A welcoming living room finds the balance between generous comfort, useful flow, and details that reflect your personality.' },
  { slug: 'wardrobe-storage', name: 'Wardrobe & Storage', category: 'Residential', image: photos.details, description: 'Clever, made-for-you storage that makes the most of every centimetre without compromising on calm, cohesive design.' },
  { slug: 'false-ceiling', name: 'False Ceiling Design', category: 'Residential', image: photos.dining, description: 'Purposeful ceiling details frame a room, soften light, and bring architectural character to the spaces below.' },
  { slug: 'painting-color', name: 'Painting & Color Consultation', category: 'Residential', image: photos.villa, description: 'A thoughtful palette connects rooms and responds beautifully to daylight, materials, and the mood you want to create.' },
  { slug: 'furniture-furnishing', name: 'Furniture & Furnishing', category: 'Residential', image: photos.living, description: 'Furniture, textiles, and finishing touches chosen to make a thoughtfully designed space feel complete and personal.' },
  { slug: 'turnkey-interiors', name: 'Turnkey Interior Design', category: 'Residential', image: photos.dining, description: 'A coordinated journey from initial concept through execution, with considered decisions at each stage.' },
  { slug: 'office-interiors', name: 'Office Interior Design', category: 'Commercial', image: photos.office, description: 'Workplaces designed around focus, collaboration, and a clear sense of identity for the people who use them.' },
  { slug: 'restaurant-cafe-interiors', name: 'Restaurant & Cafe Design', category: 'Commercial', image: photos.cafe, description: 'Atmospheric hospitality spaces that welcome guests, support service, and bring your brand to life.' },
  { slug: 'villa-interiors', name: 'Villa Interior Design', category: 'Residential', image: photos.villa, description: 'A considered whole-home approach that brings coherence, comfort, and character to generous spaces.' },
  { slug: '3d-visualization', name: '3D Interior Visualization', category: 'Design', image: photos.details, description: 'Explore spatial ideas, finishes, and lighting through visual concepts before moving forward with decisions.' },
];

export const homes = ['2BHK', '3BHK', '4BHK', '5BHK', 'Villa'].map((type, i) => ({
  type,
  image: [photos.living, photos.bedroom, photos.villa, photos.dining, photos.hero][i],
  description: `A personalized ${type} interior solution shaped around your rooms, routines, priorities, and preferred finishes.`,
}));

export const projects = [
  { title: 'The Quiet Courtyard', category: 'Full Home', location: 'Sample project', type: 'Residence', style: 'Warm contemporary', scope: 'Living, dining & kitchen', image: photos.living },
  { title: 'A Softer Morning', category: 'Bedroom', location: 'Sample project', type: 'Residence', style: 'Modern organic', scope: 'Bedroom & wardrobe', image: photos.bedroom },
  { title: 'The Everyday Table', category: 'Kitchen', location: 'Sample project', type: 'Residence', style: 'Natural minimal', scope: 'Kitchen & dining', image: photos.kitchen },
  { title: 'A Place to Pause', category: 'Living Room', location: 'Sample project', type: 'Residence', style: 'Contemporary', scope: 'Living room', image: photos.dining },
  { title: 'Work, Reimagined', category: 'Commercial', location: 'Sample project', type: 'Workplace', style: 'Modern', scope: 'Office interiors', image: photos.office },
  { title: 'Slow Coffee', category: 'Commercial', location: 'Sample project', type: 'Hospitality', style: 'Warm contemporary', scope: 'Cafe interiors', image: photos.cafe },
];

export const posts = [
  { slug: 'plan-a-modern-modular-kitchen', category: 'Planning', date: 'Design journal', title: 'How to Plan a Modern Modular Kitchen', image: photos.kitchen, excerpt: 'A practical starting point for creating a kitchen that feels as good to use as it looks.' },
  { slug: 'choosing-interior-colors', category: 'Materials & color', date: 'Design journal', title: 'Choosing Interior Colors for Your Home', image: photos.journal, excerpt: 'A thoughtful palette starts with the light, materials, and feeling you want in each room.' },
  { slug: 'compact-apartment-ideas', category: 'Small spaces', date: 'Design journal', title: 'Thoughtful Ideas for Compact Apartments', image: photos.bedroom, excerpt: 'Make a smaller home feel generous with purposeful planning and furniture that works harder.' },
];

export const processSteps = [
  ['01', 'Initial consultation', 'A first conversation to understand your space, ideas, priorities, and questions.'],
  ['02', 'Requirement gathering', 'We learn about your routines, needs, and preferences before shaping a direction.'],
  ['03', 'Space planning', 'Layouts and concepts explore how your space can work beautifully for you.'],
  ['04', '3D visualization', 'Visual concepts help you picture materials, proportions, and atmosphere.'],
  ['05', 'Materials & finishes', 'Select finishes and details with your preferences and practical needs in mind.'],
  ['06', 'Project execution', 'A coordinated process brings the agreed design into your space.'],
  ['07', 'Final handover', 'A final review helps ensure the finished details feel considered and complete.'],
];

export const faqs = [
  ['What interior design services do you offer?', 'We offer residential and commercial interior design, including kitchens, bedrooms, living spaces, storage, turnkey interiors, office and hospitality design, and 3D visualization.'],
  ['How does the consultation process work?', 'Start by sharing a little about your space and what you have in mind. The team will follow up to understand your requirements and discuss possible next steps.'],
  ['Can I customize the design?', 'Yes. Design choices are developed around your space, needs, preferences, and the conversations we have together.'],
  ['Are 3D visualizations available?', '3D interior visualization is available to help explore design concepts, spatial ideas, finishes, and lighting.'],
  ['Can I request a complete turnkey project?', 'Turnkey interior design is among the services offered. Share your scope in the consultation form to start a conversation.'],
  ['Which locations do you serve?', 'Service locations have not yet been confirmed. Please share your project location in the enquiry form and the team can confirm availability.'],
  ['How can I request a project estimate?', 'Use the consultation form to share your property type, size, required services, and project description. A team member can then discuss your requirements.'],
];

export const values = [
  ['Personal by design', 'A space should reflect the people who live, work, and gather in it.'],
  ['Function comes first', 'Thoughtful planning makes beautiful rooms work better every day.'],
  ['Details matter', 'Materials, light, proportion, and finish shape the feeling of a room.'],
  ['Clear communication', 'A considered process makes every decision easier to understand.'],
  ['Coordinated execution', 'Connected decisions help carry a design vision through each stage.'],
  ['Made for living', 'Comfort and longevity are part of what makes a space feel beautiful.'],
];
