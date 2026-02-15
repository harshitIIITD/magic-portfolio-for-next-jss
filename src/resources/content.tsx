import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Priya",
  lastName: "Sharma",
  name: `Priya Sharma`,
  role: "Travel Storyteller",
  avatar: "/images/avatar.jpg",
  email: "example@gmail.com",
  location: "Asia/Kolkata", // IST timezone - Kolkata, India
  languages: ["English", "Hindi", "Bengali"], // Indian languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/once-ui-system",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/company/once-ui/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/once_ui/",
    essential: false,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@once_ui",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `India Travel Chronicles - ${person.name}`,
  description: `Exploring India's diversity through travel stories, cultural insights, and photography`,
  headline: <>17,000 Kilometers Across India's Soul</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Featured Journey</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="accent-medium">
          Latest expedition
        </Text>
      </Row>
    ),
    href: "/work/ladakh-little-tibet-himalayas",
  },
  subline: (
    <>
    I'm Priya, a travel storyteller exploring the <Text as="span" size="xl" weight="strong">incredible diversity</Text> of India.
    <br />7 years · 28 states · 8 union territories · 10,000+ photographs documenting our nation's soul.
</>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Namaste",
    description: (
      <>
        Based between Mumbai and the road, I've spent the last 7 years traversing India's
        incredible diversity. What started as a solo backpacking trip to Ladakh in 2017
        has become a full-time passion - documenting stories, faces, and flavors that make
        each corner unique. From chai with monks in Tawang to photographing silk weavers in
        Varanasi, from tracking tigers in Bandhavgarh to dancing at Hornbill Festival in
        Nagaland, every journey reveals new layers of this extraordinary country.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Travel Expeditions",
    experiences: [
      {
        company: "Incredible India Magazine",
        timeframe: "2022 - Present",
        role: "Senior Travel Writer & Photographer",
        achievements: [
          <>
            Led 15+ major travel assignments across all 6 geographical regions of India,
            producing in-depth travel guides covering UNESCO World Heritage Sites including
            Taj Mahal, Hampi ruins, Khajuraho temples, Ajanta-Ellora caves, and Konark Sun Temple.
          </>,
          <>
            Created comprehensive cultural documentation of major festivals: Durga Puja (Kolkata),
            Pushkar Camel Fair (Rajasthan), Onam (Kerala), and Hornbill Festival (Nagaland),
            with articles featured in National Geographic India and Travel+Leisure India.
          </>,
          <>
            Built portfolio of 10,000+ photographs showcasing India's architectural heritage,
            diverse landscapes, regional festivals, and daily life across 28 states and 8 union territories.
          </>,
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "India Travel Photography Portfolio",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Himalayan Trails Expedition",
        timeframe: "2020 - 2021",
        role: "Documentary Photographer & Writer",
        achievements: [
          <>
            Completed 12-month expedition documenting life in high-altitude Himalayan regions:
            Ladakh, Spiti Valley, Uttarakhand, Sikkim, and Arunachal Pradesh, covering 15,000+ kilometers.
          </>,
          <>
            Created photographic essay "Reflections in the High Desert" featuring Buddhist monasteries,
            mountain communities, and traditional practices at elevations between 10,000-17,000 feet.
          </>,
          <>
            Documented climate change impacts on Himalayan communities for environmental NGO,
            highlighting challenges faced by mountain villages and monasteries.
          </>,
        ],
        images: [],
      },
      {
        company: "Heritage Crafts Documentation Project",
        timeframe: "2018 - 2019",
        role: "Cultural Anthropologist & Photographer",
        achievements: [
          <>
            Traveled 8,000+ km documenting traditional Indian crafts: Banarasi silk weaving (Varanasi),
            Kutch embroidery (Gujarat), Madhubani painting (Bihar), and Chola bronze casting (Tamil Nadu).
          </>,
          <>
            Interviewed 50+ master artisans across 12 states, capturing their stories, techniques,
            and concerns about vanishing traditional crafts and the challenges of preserving heritage skills.
          </>,
          <>
            Published coffee-table book "Hands of India: Stories in Thread and Clay" featuring
            150+ photographs and narratives celebrating India's artisan communities.
          </>,
        ],
        images: [],
      },
      {
        company: "South India Backpacking Circuit",
        timeframe: "2017 - 2018",
        role: "Independent Travel Blogger",
        achievements: [
          <>
            Completed 8-month solo journey through South India covering Tamil Nadu, Kerala,
            Karnataka, Andhra Pradesh, and Telangana, focusing on sustainable travel and cultural immersion.
          </>,
          <>
            Created popular blog series "Temple Towns & Beach Villages" reaching 500,000+ readers,
            featuring detailed guides to lesser-known destinations, homestay experiences, and regional cuisines.
          </>,
          <>
            Specialized in authentic local experiences including cooking classes with village families,
            traditional Kathakali and Bharatanatyam performances, and Ayurvedic wellness practices.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Background",
    institutions: [
      {
        name: "University of Delhi",
        description: <>Studied History and Anthropology with specialization in Indian cultural studies and heritage preservation.</>,
      },
      {
        name: "National Institute of Travel & Tourism",
        description: <>Certified in Travel & Tourism Management, Heritage Conservation, and Cultural Documentation.</>,
      },
      {
        name: "Delhi School of Photography",
        description: <>Advanced Photography Course specializing in documentary photography, visual storytelling, and drone videography.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Expertise",
    skills: [
      {
        title: "Regional Photography & Visual Storytelling",
        description: (
          <>Specialized in capturing India's diverse landscapes, architectural marvels, vibrant festivals, and intimate portraits of local communities. Expert in low-light temple photography, dynamic festival action shots, and documentary-style storytelling that reveals cultural depth.</>
        ),
        tags: [
          {
            name: "Documentary Photography",
            icon: "camera",
          },
          {
            name: "Travel Photography",
            icon: "camera",
          },
          {
            name: "Drone Videography",
            icon: "airplane",
          },
          {
            name: "Photo Editing",
            icon: "camera",
          },
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Travel Photography Portfolio",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Documentary Photography",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Regional Indian Cuisines & Food Culture",
        description: (
          <>Deep knowledge of India's culinary diversity from Kashmiri Wazwan to Chettinad cuisine, from Bengali sweets to Goan seafood. Documented street food cultures in 15+ cities including Delhi, Mumbai, Kolkata, Chennai, and Amritsar, with expertise in food photography and culinary storytelling.</>
        ),
        tags: [
          {
            name: "Food Photography",
            icon: "map",
          },
          {
            name: "Culinary Tours",
            icon: "mapPin",
          },
          {
            name: "Street Food Culture",
            icon: "map",
          },
          {
            name: "Recipe Documentation",
            icon: "journal",
          },
        ],
        images: [],
      },
      {
        title: "Indian Classical Arts & Performance",
        description: (
          <>Documented Indian classical dance forms including Bharatanatyam, Kathak, Odissi, Kathakali, and Manipuri, along with classical music traditions, folk performances, and contemporary interpretations. Experienced in capturing the nuances of performance art and cultural expression.</>
        ),
        tags: [
          {
            name: "Cultural Documentation",
            icon: "camera",
          },
          {
            name: "Performance Photography",
            icon: "camera",
          },
          {
            name: "Arts Writing",
            icon: "journal",
          },
        ],
        images: [],
      },
      {
        title: "Indian Architecture & UNESCO Sites",
        description: (
          <>Expert knowledge of Indian architectural styles from Mughal-era monuments to Dravidian temples, colonial architecture to modern India. Visited and documented 25+ UNESCO World Heritage Sites including Taj Mahal, Hampi, Khajuraho, Ajanta-Ellora, Fatehpur Sikri, and Sanchi Stupa.</>
        ),
        tags: [
          {
            name: "Architectural Photography",
            icon: "camera",
          },
          {
            name: "Heritage Documentation",
            icon: "map",
          },
          {
            name: "Historical Research",
            icon: "journal",
          },
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Architectural Photography",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Adventure & Outdoor Activities",
        description: (
          <>Experienced in trekking Himalayan trails (Markha Valley, Chadar Trek, Valley of Flowers), wildlife photography in national parks (Bandhavgarh, Ranthambore, Kaziranga), water sports on Indian coasts, and desert expeditions in Thar and Rann of Kutch. Comfortable in extreme weather and remote locations.</>
        ),
        tags: [
          {
            name: "Trekking",
            icon: "mapPin",
          },
          {
            name: "Wildlife Photography",
            icon: "camera",
          },
          {
            name: "Adventure Travel",
            icon: "airplane",
          },
          {
            name: "Nature Documentation",
            icon: "map",
          },
        ],
        images: [],
      },
      {
        title: "Cultural Anthropology & Storytelling",
        description: (
          <>Skilled in conducting respectful cultural documentation, in-depth interviews with local communities, understanding social contexts, and translating complex cultural experiences into engaging narratives for global audiences. Fluent in English, Hindi, and Bengali with working knowledge of regional languages.</>
        ),
        tags: [
          {
            name: "Cultural Research",
            icon: "journal",
          },
          {
            name: "Interview Techniques",
            icon: "journal",
          },
          {
            name: "Travel Writing",
            icon: "journal",
          },
          {
            name: "Multimedia Storytelling",
            icon: "camera",
          },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Yatra Journal",
  title: "Stories from across India",
  description: `Tales of culture, cuisine, and discovery from the Indian subcontinent`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Destinations",
  title: "Indian Destinations Explored",
  description: `From Himalayan villages to coastal retreats, explore India's diverse regions`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Photo Gallery",
  title: "Colors of India",
  description: `A visual journey through India's festivals, landscapes, and daily life`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/taj-mahal-sunrise.jpg",
      alt: "Taj Mahal at sunrise with reflection in fountain",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/indian-woman-portrait.jpg",
      alt: "Portrait of Indian woman in colorful traditional sari with jewelry",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/kerala-backwaters-wide.jpg",
      alt: "Traditional houseboat in Kerala backwaters surrounded by palm trees",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/temple-gopuram-details.jpg",
      alt: "Intricate South Indian temple gopuram tower with colorful deities",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/rajasthan-desert-panorama.jpg",
      alt: "Golden sand dunes of Thar Desert at sunset",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/spice-market-overhead.jpg",
      alt: "Overhead view of colorful spices in wooden containers at market",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/varanasi-ghats-evening.jpg",
      alt: "Varanasi ghats along Ganges river at evening aarti ceremony",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/sadhu-portrait.jpg",
      alt: "Holy sadhu with traditional tilak markings and marigold garlands",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/mumbai-street-scene.jpg",
      alt: "Busy Mumbai street scene with colorful buildings and auto-rickshaws",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/kathakali-dancer-closeup.jpg",
      alt: "Close-up of Kathakali dancer with elaborate makeup and costume",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/darjeeling-tea-gardens.jpg",
      alt: "Rolling tea plantations in Darjeeling with Himalayan mountains backdrop",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/monastery-prayer-flags.jpg",
      alt: "Colorful Buddhist prayer flags at Himalayan monastery",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/goa-beach-fishing-boats.jpg",
      alt: "Traditional colorful fishing boats on Goan beach at dawn",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/indian-street-vendor.jpg",
      alt: "Street food vendor with cart selling traditional snacks",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/hampi-boulder-landscape.jpg",
      alt: "Ancient ruins of Hampi with dramatic boulder landscape",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/holi-celebration-action.jpg",
      alt: "Person throwing colored powder during Holi festival celebration",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
