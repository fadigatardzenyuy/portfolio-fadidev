export interface Project {
    slug: string;
    title: string;
    tagline: string;
    category: string;
    stack: string[];
    year: string;
    status: 'Live' | 'In Progress' | 'Archived';
    coverImage: string;
    /** Phone-size capture of the live site, for the case study's Live site panel. */
    phoneImage?: string;
    /** 16:10 capture of the live site for the laptop mock-ups (cards, case-study hero). */
    laptopImage?: string;
    description: string;
    problem: string;
    approach: string;
    outcome: string;
    href?: string;
    githubHref?: string;
    client?: string;
    screenshots?: string[];
    keyCapabilities?: string[];
    technicalHighlights?: string[];
}

export const PROJECTS: Project[] = [
    {
        slug: 'zigex',
        title: 'Zigex',
        tagline: 'One profile for every internship, training program and event in Bamenda and across Cameroon, with the internship itself run on the platform.',
        category: 'Web Application',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
        year: '2025',
        status: 'Live',
        coverImage: '/projects/zigex/home.png',
        phoneImage: '/projects/zigex/phone.jpg',
        laptopImage: '/projects/zigex/laptop.jpg',
        href: 'https://www.zigexconnect.com/',
        description: "Zigex is where students in Bamenda and across Cameroon find real work experience before they graduate. Internships, training programs, events and remote roles from verified companies sit in one feed, students apply with one profile, and once they're in, the internship itself (check-ins, daily logs, supervisor feedback) runs on Zigex too.",
        problem: "Opportunities for students in Cameroon mostly travel by word of mouth. Internships, bootcamps and hackathons show up in WhatsApp groups and are gone before most students see them, every application means retyping the same CV, and there's no easy way to tell whether a company posting a role is real. Once an internship starts, the logbook schools ask for is usually kept on paper.",
        approach: "I built Zigex in Next.js and React with Tailwind, on a REST API that serves students, companies and the Zigex team. Students fill in their school, skills and CV once and reuse that one profile for every application, then follow each one's status from their dashboard. Opportunities are typed (internship, training, program, event, competition, job) so the feed can be filtered and searched by title, company, skill or town. Companies only get to post after the Zigex team verifies them, and they review applicants and schedule interviews from their own dashboard.",
        outcome: "Zigex is live at zigexconnect.com with 800+ students signed up, free for students, and opportunities from organisations like SEED, the Cameroon Investment Forum and the Global Youth Leadership Center, covering the whole country rather than just Bamenda.",
        keyCapabilities: [
            'One profile (school, skills and CV) that students reuse for every internship, program and event they apply to',
            'An opportunities feed with types, search by title, company, skill or town, and a free-only filter',
            'Verified companies only: the Zigex team checks every company before it can post',
            "An internship workspace: daily check-ins and logs, supervisor feedback, and a logbook students download when they finish",
            'A company dashboard to review applicants, schedule interviews and track interns\' attendance and reports',
        ],
        technicalHighlights: [
            'Next.js App Router and React with Tailwind, laid out to work as well on a phone as on a laptop',
            'A REST API with separate roles for students, companies and the Zigex team, including the company verification step',
            'Application status tracking from apply to interview, and daily logs that export as a downloadable logbook',
        ],
        screenshots: ['/projects/zigex/home.png', '/projects/zigex/opportunities.png', '/projects/zigex/features.png', '/projects/zigex/companies.png'],
        githubHref: 'https://github.com/fadigatardzenyuy',
    },
    {
        slug: 'rinork',
        title: 'Rinork',
        tagline: 'The company website for an engineering team in Bamenda that does software, solar and networks, and vehicle care.',
        category: 'Company Website',
        stack: ['Next.js', 'React', 'English & French (i18n)', 'Nginx'],
        year: '2026',
        status: 'Live',
        client: 'Rinork Inc',
        coverImage: '/projects/rinork/home.png',
        phoneImage: '/projects/rinork/phone.jpg',
        laptopImage: '/projects/rinork/laptop.jpg',
        href: 'https://rinork.com',
        description: "Rinork runs three departments under one name: Rinork Solutions for software and cloud, Rinork Electricals for solar, wiring and internet through KontriWiFi, and Rinork Automotive for vehicle care. The site brings all three together, so a visitor can see what each team does and reach the right one from a single place.",
        problem: "With three very different services under one company, it was easy for a visitor to land on the wrong page or not know who to contact. The site had to make the three departments clear at a glance, show real work, and work for both English- and French-speaking clients across Cameroon.",
        approach: "I built it in Next.js with the App Router, with every page available in English and French. Each department gets its own section and services, projects can be filtered by department, and a single quote form asks which team you need (or lets you say you're not sure) so the enquiry reaches the right people. It's self-hosted behind Nginx.",
        outcome: "It's live at rinork.com, and it's where Rinork's clients now come to read about the departments, browse case studies and request a quote.",
        keyCapabilities: [
            'Three departments, each with its own page and list of services, under one brand',
            'Every page in English and French, with a language switch in the header',
            'A projects page with case studies you can filter by department or search',
            'One quote form that routes each enquiry to Solutions, Electricals or Automotive',
        ],
        technicalHighlights: [
            'Next.js App Router, with English and French versions of every page and the right alternate-language links for search engines',
            'Self-hosted behind Nginx rather than on a managed platform',
            'A quote flow that asks for the department first, then the service and timing, so enquiries arrive already sorted',
        ],
        screenshots: ['/projects/rinork/home.png', '/projects/rinork/departments.png', '/projects/rinork/solutions.png', '/projects/rinork/quote.png'],
    },
    {
        slug: 'sarven',
        title: 'S.ARVÉN Clinic',
        tagline: 'The website for a dental, aesthetic and hair clinic in Istanbul, built so patients can see real treatments, prices and results before they book.',
        category: 'Healthcare Website',
        stack: ['Next.js', 'React'],
        year: '2026',
        status: 'In Progress',
        client: 'S.ARVÉN Clinic',
        coverImage: '/projects/sarven/home.png',
        phoneImage: '/projects/sarven/phone.jpg',
        laptopImage: '/projects/sarven/laptop.jpg',
        href: 'https://sarven.vercel.app/',
        description: "S.ARVÉN is a clinic in Maslak, Istanbul that offers dental care, aesthetic medicine and hair restoration under one roof. The site walks a patient from 'what can you do for me' to a booked consultation: every treatment has its own page, results are shown honestly, and the clinic's licences and safety steps are up front.",
        problem: "Clinics like this one compete on trust. A patient comparing clinics wants to know what a treatment involves, how long it takes, what it costs and whether the clinic is licensed, and most clinic sites answer with stock smiles and a contact form. The site also had to cover three very different specialities without feeling like three sites.",
        approach: "I built it in Next.js with one structure for all three specialities: 27 treatments, each on its own page with typical time in clinic, downtime, number of visits and a starting price, grouped under dental care, aesthetic medicine and hair restoration. The homepage leads with Smile, Skin and Hair, then proof: a drag-to-compare before and after slider, a month-by-month hair transplant timeline, explainer videos, a tour of the clinic, and the licences and safety steps. Example photos are labelled as examples, not patients, until real cases come in with consent. Booking and WhatsApp are one tap away on every page.",
        outcome: "The site is built and running on its preview address while the clinic sets up its domain and fills in its final details: ratings, prices, licence numbers and its own before and after cases.",
        keyCapabilities: [
            '27 treatment pages across dental care, aesthetic medicine and hair restoration, each with time in clinic, downtime, visits and a starting price',
            'A drag-to-compare before and after slider, plus a month-by-month hair transplant timeline',
            'Licences, certifications, safety steps and warranty shown up front, not buried',
            'Book a consultation or message on WhatsApp from any page',
            'Example images clearly labelled until real patient cases are added with written consent',
        ],
        technicalHighlights: [
            'Next.js, with the same page layout behind all 27 treatment pages',
            'A treatments overview grouped by speciality, with breadcrumbs that follow the same structure',
            'Laid out to work as well on a phone as on a laptop',
        ],
        screenshots: ['/projects/sarven/home.png', '/projects/sarven/implants.png', '/projects/sarven/results.png', '/projects/sarven/hair-timeline.png', '/projects/sarven/clinic.png'],
    },
    {
        slug: 'camland',
        title: 'CamLand',
        tagline: 'A digital land registry that makes it possible to actually verify who owns what land in Cameroon.',
        category: 'Geospatial / GovTech',
        stack: ['Next.js', 'TypeScript', 'Django REST Framework', 'PostgreSQL', 'PostGIS', 'Google Maps API'],
        year: '2026',
        status: 'In Progress',
        client: 'Rinork Inc',
        coverImage: '/projects/camland/map.png',
        phoneImage: '/projects/camland/phone.jpg',
        laptopImage: '/projects/camland/laptop.jpg',
        description: "CamLand turns the land registry into something you can actually search. Every parcel is mapped as a polygon with its ownership history, documents, and boundaries attached, so pulling up a record takes seconds instead of weeks in a paper archive.",
        problem: "Land ownership records in Cameroon are still mostly on paper. They're slow to check, easy to lose, and a big part of why land disputes and duplicate sales keep happening. Verifying a single parcel can mean weeks of digging through physical archives.",
        approach: "I modeled the parcel data in PostgreSQL with PostGIS so boundaries and spatial queries hold up, then served it through a Django REST API to a Next.js/TypeScript frontend. Parcels show up as polygons on an interactive Google Maps view, so boundaries are something you look at rather than read out of a document.",
        outcome: "It's currently in internal testing at Rinork Inc, running through real parcel data before it goes out to a pilot.",
        keyCapabilities: [
            'Parcels rendered as polygons on an interactive map, boundary coordinates and all, powered by PostGIS',
            'Each parcel carries its title documents, transfer history, and owner details',
            'You can look up a parcel by reference number, owner name, or just by clicking the map',
            "Registry officials and the public see different views, depending on what they're allowed to touch",
        ],
        technicalHighlights: [
            'PostgreSQL with PostGIS for storing parcel polygons and running spatial queries',
            'A Django REST API in front of it, feeding parcel geometry and ownership data to the Next.js/TypeScript frontend',
            'Map rendering on the Google Maps API, tuned so polygon overlays stay smooth as parcel counts grow',
        ],
        screenshots: ['/projects/camland/map.png', '/projects/camland/country.png', '/projects/camland/parcel.png', '/projects/camland/browse.png'],
    },
    {
        slug: 'logistics-tracking',
        title: 'GlobalTrack',
        tagline: 'Real-time package tracking from dispatch to delivery.',
        category: 'Web Application',
        stack: ['Next.js', 'React', 'Express', 'JavaScript', 'Tailwind CSS', 'Supabase', 'Leaflet'],
        year: '2024',
        status: 'Live',
        coverImage: '/projects/logistics-tracking/home.png',
        phoneImage: '/projects/logistics-tracking/phone.jpg',
        laptopImage: '/projects/logistics-tracking/laptop.jpg',
        href: 'https://getglobaltrack.com/',
        description: "A shipment tracking system — customers punch in a tracking code and see exactly where their package is, from dispatch to delivery.",
        problem: "A regional logistics company was tracking shipments by hand. Customers called in dozens of times a day just asking where their package was, and staff spent more time on those calls than on actually moving packages.",
        approach: "I built the frontend in Next.js and React with Tailwind CSS, backed by an Express REST API and Supabase for the database. Shipment locations render on a Leaflet map, warehouse staff update status from a simple mobile-friendly screen, and customers get an SMS when something changes.",
        outcome: "Support call volume dropped 60% in the first month, and the operations team processes tracking updates about 4x faster now. The admin dashboard shows pipeline bottlenecks as they happen instead of after the fact.",
        keyCapabilities: [
            'Customers track a shipment live on a map by entering their tracking code',
            'A step-by-step status view — pending, picked up, in transit, delivered',
            'Coverage across active logistics corridors and country hubs',
            'Direct line to a logistics specialist for support on any shipment',
        ],
        screenshots: ['/projects/logistics-tracking/home.png', '/projects/logistics-tracking/tracking-detail.png', '/projects/logistics-tracking/corridors.png', '/projects/logistics-tracking/quote.png', '/projects/logistics-tracking/routes.png'],
        githubHref: 'https://github.com/fadigatardzenyuy',
    },
    {
        slug: 'pet-rental',
        title: 'Roxy Puppy Club',
        tagline: 'Turned a pet business that ran entirely out of DMs into a proper online storefront.',
        category: 'E-Commerce',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        year: '2025',
        status: 'Live',
        client: 'Client Project',
        coverImage: '/projects/pet-rental/home.png',
        phoneImage: '/projects/pet-rental/phone.jpg',
        laptopImage: '/projects/pet-rental/laptop.jpg',
        href: 'https://roxypuppyclub.com',
        description: "Customers can browse the catalog, filter by breed, check pricing and availability, and go straight from a listing into a purchase conversation without any extra steps.",
        problem: "The client's pet business ran entirely on word of mouth and DMs. There was nowhere for customers to browse what was available or compare options, every inquiry meant manual back-and-forth, and once a dog sold, people who hadn't heard yet would still message asking about it.",
        approach: "I built the storefront in Next.js and TypeScript, with an admin dashboard behind it so the client can post and update listings without needing me. Customers browse by breed, add dogs to a cart-style list, and jump straight into a WhatsApp conversation instead of typing out a cold message. If nothing in the catalog fits, there's a request form for breed, gender, age, and budget so we can still follow up.",
        outcome: "It's live at roxypuppyclub.com now, so the client has a storefront customers can browse any time, instead of hoping people catch an Instagram post before the dog is gone.",
        keyCapabilities: [
            'A catalog with breed filtering, where each breed gets its own page',
            'Customers build up a list of dogs they like and submit it as one inquiry instead of messaging about each one separately',
            'Prices and availability — sold, discounted, available — update per listing',
            'One tap from any listing straight into a WhatsApp chat',
            "A request form for when nothing in stock matches what someone's after",
            'FAQ, policies, a photo gallery, and testimonials, all part of the same site',
        ],
        technicalHighlights: [
            'Next.js and TypeScript, with Open Graph metadata and real page titles so listings actually show up well when shared or searched',
            'Dynamic routes for each breed category and each individual listing',
            'Availability and discount states handled consistently across the whole catalog',
            'An admin dashboard on top of a database, so the client posts and edits listings without touching code',
        ],
        screenshots: ['/projects/pet-rental/home.png', '/projects/pet-rental/catalog.png', '/projects/pet-rental/dog.png', '/projects/pet-rental/gallery.png', '/projects/pet-rental/request.png'],
    },
];

export function getProjectBySlug(slug: string): Project | undefined {
    return PROJECTS.find(p => p.slug === slug);
}

export function getAllProjects(): Project[] {
    return PROJECTS;
}
