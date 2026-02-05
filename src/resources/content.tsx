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
  headline: <>Discovering India, One Journey at a Time</>,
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
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
    I'm Priya, a travel storyteller exploring the <Text as="span" size="xl" weight="strong">incredible diversity</Text> of India,
    <br /> from Himalayan peaks to coastal paradises, ancient temples to modern cities.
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
        Based in Mumbai, I'm a travel writer and photographer passionate about showcasing
        India's incredible diversity. From the snow-capped Himalayas to Kerala's backwaters,
        from Rajasthan's golden deserts to Northeast's lush valleys, I document the colors,
        flavors, and stories that make India extraordinary.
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
        role: "Travel Writer & Photographer",
        achievements: [
          <>
            Documented 28 states and 8 union territories, covering heritage sites, cuisines,
            festivals, and local traditions through 200+ published articles and 5000+ photographs.
          </>,
          <>
            Created immersive travel guides for UNESCO World Heritage Sites including Taj Mahal,
            Hampi, Khajuraho, and Ajanta-Ellora Caves, increasing visitor engagement by 45%.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "India Travel Photography",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Regional Heritage Tours",
        timeframe: "2019 - 2022",
        role: "Cultural Guide & Content Creator",
        achievements: [
          <>
            Led experiential tours focusing on regional cuisines, textile traditions, and
            classical arts across South India, Rajasthan, and Northeast regions.
          </>,
          <>
            Built digital archive of 150+ traditional crafts and artisan stories, helping
            preserve intangible cultural heritage.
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
        description: <>Studied History and Anthropology, specializing in Indian cultural studies.</>,
      },
      {
        name: "National Institute of Travel & Tourism",
        description: <>Certified Travel & Tourism Management, Heritage Conservation.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Expertise",
    skills: [
      {
        title: "Travel Photography",
        description: (
          <>Capturing India's architectural marvels, festivals, landscapes, and people through visual storytelling.</>
        ),
        tags: [
          {
            name: "Photography",
            icon: "camera",
          },
          {
            name: "Drone Videography",
            icon: "airplane",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Travel Photography",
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
        title: "Regional Indian Cuisines",
        description: (
          <>Expert in identifying and documenting regional food traditions from Kashmir to Kanyakumari.</>
        ),
        tags: [
          {
            name: "Food Culture",
            icon: "map",
          },
          {
            name: "Street Food",
            icon: "mapPin",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Digital Storytelling",
        description: (
          <>Creating immersive travel content through blogs, videos, and interactive maps.</>
        ),
        tags: [
          {
            name: "Content Creation",
            icon: "journal",
          },
          {
            name: "Video Editing",
            icon: "camera",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Digital Content",
            width: 16,
            height: 9,
          },
        ],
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
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
