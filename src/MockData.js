export const mockLawyers = [
  {
    id: 1,
    name: "John Doe",
    specialization: "Family Law",
    location: "London",
    rating: 4.5,
    fee: "£150/hr",
    description: "Experienced in divorce and child custody cases.",
    experience: "12 years",
    casesHandled: 250,
    availability: ["Mon", "Wed", "Fri"],
    reviews: [
      { id: 1, client: "Alice Smith", rating: 5, comment: "Excellent service!" },
      { id: 2, client: "Bob Johnson", rating: 4, comment: "Very professional" }
    ]
  },
  {
    id: 2,
    name: "Sarah Miller",
    specialization: "Corporate Law",
    location: "Manchester",
    rating: 4.8,
    fee: "£250/hr",
    description: "Specialist in mergers and acquisitions.",
    experience: "15 years",
    casesHandled: 180,
    availability: ["Tue", "Thu"],
    reviews: [
      { id: 1, client: "Charlie Brown", rating: 5, comment: "Outstanding expertise" }
    ]
  },
  {
    id: 3,
    name: "Robert Chen",
    specialization: "Criminal Law",
    location: "Birmingham",
    rating: 4.2,
    fee: "£180/hr",
    description: "Defense attorney with proven track record.",
    experience: "8 years",
    casesHandled: 120,
    availability: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    reviews: []
  }
];

export const legalTopics = [
  {
    id: 1,
    title: "Understanding Contracts",
    content: "A contract is a legally binding agreement between two or more parties...",
    category: "Business Law"
  },
  {
    id: 2,
    title: "Divorce Procedures",
    content: "The divorce process involves several legal steps including filing a petition...",
    category: "Family Law"
  },
  {
    id: 3,
    title: "Intellectual Property Rights",
    content: "IP rights protect creations of the mind such as inventions, literary works...",
    category: "Corporate Law"
  }
];