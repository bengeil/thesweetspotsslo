export type Member = {
  name: string;
  role: string;
  src: string;
  width: number;
  height: number;
};

export const members: Member[] = [
  {
    name: "Ben Geil",
    role: "Bass / Vocals",
    src: "/photos/ben.jpg",
    width: 675,
    height: 900,
  },
  {
    name: "Ryan Nolan",
    role: "Guitar / Vocals",
    src: "/photos/ryan.jpg",
    width: 900,
    height: 675,
  },
  {
    name: "William Hartman",
    role: "Drums",
    src: "/photos/william.jpg",
    width: 900,
    height: 675,
  },
  {
    name: "Will Last",
    role: "Keys / Alto Sax",
    src: "/photos/will.jpg",
    width: 900,
    height: 654,
  },
  {
    name: "Colleen Rhatigan",
    role: "Vocals",
    src: "/photos/colleen.jpg",
    width: 675,
    height: 900,
  },
];
