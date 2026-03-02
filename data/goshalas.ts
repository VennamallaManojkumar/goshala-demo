export interface Goshala {
  id: number;
  slug: string;
  name: string;
  area: string;
  shortDescription: string;
  fullDescription: string[];
  needs: string[];
  visitingHours: string;
  phone: string;
  email: string;
  image: string;
  bannerImage: string;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
}

export const goshalas: Goshala[] = [
  {
    id: 1,
    slug: "sri-gokula-goshala",
    name: "Sri Gokula Goshala",
    area: "Gachibowli",
    shortDescription:
      "A peaceful shelter caring for over 120 rescued cows, focusing on medical treatment and nutrition.",
    fullDescription: [
      "Sri Gokula Goshala was established with a single mission — to provide rescued cows with a safe, dignified, and loving home. Nestled in the calm surroundings of Gachibowli, this shelter has been a sanctuary for over 120 cows that were abandoned, injured, or at risk of harm.",
      "The team at Sri Gokula Goshala is driven by compassion and spiritual commitment. Trained caretakers work tirelessly every day, providing proper nutrition, veterinary care, and emotional attention to each animal. Special focus is given to elder and injured cows who require extended medical care.",
      "The goshala follows a holistic approach — from organic fodder cultivation on-site to regular health check-ups by empanelled veterinarians. Volunteers and donors from across Hyderabad come together here to support the daily operations.",
      "Your support, whether through a monthly donation, a bag of green fodder, or simply spreading the word — makes a meaningful difference to every cow under this shelter's care.",
    ],
    needs: ["Green fodder", "Veterinary medicines", "Monthly sponsors"],
    visitingHours: "8 AM – 5 PM (Monday to Sunday)",
    phone: "+91 90000 00001",
    email: "gokulagoshala@example.com",
    image:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1563506699141-fb26cec46dab?auto=format&fit=crop&w=1920&q=80",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Gachibowli,+Hyderabad,+Telangana,+India&output=embed&z=15",
    mapDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Gachibowli,+Hyderabad,+Telangana",
  },
  {
    id: 2,
    slug: "shanti-gau-seva-trust",
    name: "Shanti Gau Seva Trust",
    area: "Kukatpally",
    shortDescription:
      "Community-supported goshala working towards cow protection and sustainable dairy practices.",
    fullDescription: [
      "Shanti Gau Seva Trust has been at the heart of Kukatpally's community-driven cow protection efforts for over a decade. Founded by local residents and spiritual volunteers, the trust operates with complete transparency and grassroots support.",
      "The shelter is home to over 80 cows, including several that were rescued from slaughterhouses and abandoned farms. Each cow is registered, named, and given a dedicated care profile. The trust follows strict ethical guidelines and does not engage in any commercial exploitation of the animals.",
      "Shanti Gau Seva Trust has pioneered sustainable dairy practices — the small amount of milk produced by healthy cows is distributed free of charge to local temples and underprivileged families. The trust believes in a circular model of care and community benefit.",
      "If you are looking to volunteer your time, contribute essentials, or simply want to spend a peaceful morning among these gentle animals, Shanti Gau Seva Trust welcomes you with open arms.",
    ],
    needs: ["Dry fodder", "Donations for shed maintenance", "Volunteers"],
    visitingHours: "9 AM – 6 PM (Monday to Sunday)",
    phone: "+91 90000 00002",
    email: "shantigauseva@example.com",
    image:
      "https://images.unsplash.com/photo-1596522868827-678785f7cd45?auto=format&fit=crop&w=800&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1920&q=80",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Kukatpally,+Hyderabad,+Telangana,+India&output=embed&z=15",
    mapDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Kukatpally,+Hyderabad,+Telangana",
  },
  {
    id: 3,
    slug: "kamadhenu-cow-shelter",
    name: "Kamadhenu Cow Shelter",
    area: "Secunderabad",
    shortDescription:
      "Focused on rescuing abandoned cattle and providing lifelong care and medical support.",
    fullDescription: [
      "Named after Kamadhenu — the sacred cow of abundance in Hindu tradition — this shelter in Secunderabad stands as a symbol of devotion and compassion. Every cow that arrives here is treated as sacred, receiving the best possible care regardless of age or health condition.",
      "The Kamadhenu Cow Shelter specializes in emergency rescue operations. They work closely with the Hyderabad Municipal Corporation and local communities to identify and rescue abandoned or injured cattle from roads, construction sites, and other unsafe environments.",
      "Medical care is central to Kamadhenu's mission. The shelter has a small on-site clinic staffed by part-time veterinarians who conduct daily health assessments. Cows with chronic ailments receive long-term treatment, and no animal is ever turned away due to a lack of funds.",
      "Running on the generosity of donors and the dedication of volunteers, Kamadhenu Cow Shelter is always in need of essential supplies and financial support. Every contribution directly translates into better lives for these gentle, deserving animals.",
    ],
    needs: ["Emergency medical fund", "Cow feed", "Water tanks"],
    visitingHours: "7 AM – 4 PM (Monday to Sunday)",
    phone: "+91 90000 00003",
    email: "kamadhenu@example.com",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=1920&q=80",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Secunderabad,+Hyderabad,+Telangana,+India&output=embed&z=15",
    mapDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Secunderabad,+Hyderabad,+Telangana",
  },
  {
    id: 4,
    slug: "goseva-foundation",
    name: "Goseva Foundation",
    area: "LB Nagar",
    shortDescription:
      "A growing shelter dedicated to protecting and nurturing cows with community participation.",
    fullDescription: [
      "Goseva Foundation is one of Hyderabad's most rapidly growing cow shelters, built entirely on community participation. Located in LB Nagar, this foundation was born from a simple belief: that caring for cows is not just a religious duty but a social responsibility that binds communities together.",
      "Since its founding, Goseva has grown from a small rescue operation to a full-fledged shelter caring for over 60 cows. The foundation is led by a committee of local leaders, spiritual practitioners, and animal welfare advocates who guide its mission with integrity and vision.",
      "Education is a key pillar of Goseva Foundation. The shelter regularly hosts community visits, school programs, and awareness campaigns to build a new generation of conscious citizens who value compassion towards animals. Children from nearby schools visit every month to learn about sustainable and ethical living.",
      "With a growing infrastructure and a dedicated team, Goseva Foundation is on a mission to become a model goshala for all of Telangana. Your support helps them get closer to that vision every single day.",
    ],
    needs: ["Financial contributions", "Fodder", "Infrastructure support"],
    visitingHours: "8 AM – 5 PM (Monday to Sunday)",
    phone: "+91 90000 00004",
    email: "goseva@example.com",
    image:
      "https://images.unsplash.com/photo-1722372088330-37dc669808d6?auto=format&fit=crop&w=800&q=80",
    bannerImage:
      "https://images.unsplash.com/photo-1678004840464-4aadcfd56927?auto=format&fit=crop&w=1920&q=80",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=LB+Nagar,+Hyderabad,+Telangana,+India&output=embed&z=15",
    mapDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=LB+Nagar,+Hyderabad,+Telangana",
  },
];

export function getGoshalaBySlug(slug: string): Goshala | undefined {
  return goshalas.find((g) => g.slug === slug);
}
