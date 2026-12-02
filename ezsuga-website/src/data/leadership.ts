/**
 * Central leadership configuration.
 * Names, designations, photographs and biographies are maintained here.
 */
export interface Leader {
  id: string;
  name: string;
  designation: string;
  photo: string;
  /** Optional short biography — rendered only when provided. */
  bio?: string;
  /** Fine-tunes portrait cropping (CSS object-position). */
  imagePosition?: string;
}

export const leadership: Leader[] = [
  {
    id: "ezhil-kumar",
    name: "Ezhil Kumar",
    designation: "Founder & CEO",
    photo: "/images/leadership/ezhil-kumar.jpg",
    imagePosition: "center 30%",
  },
  {
    id: "amrutha-s",
    name: "Amrutha S",
    designation: "Co-founder",
    photo: "/images/leadership/amrutha.jpg",
    imagePosition: "center 28%",
  },
  {
    id: "sagar-s",
    name: "Sagar S",
    designation: "COO – Chief Operating Officer",
    photo: "/images/leadership/sagar.jpg",
    imagePosition: "center 30%",
  },
  {
    id: "amey-raj",
    name: "Amey Raj",
    designation: "CTO – Chief Technology Officer",
    photo: "/images/leadership/amey-raj.jpg",
    imagePosition: "center 28%",
  },
];
