/** Upcoming public shows. `when` is already written in Pacific time. */
export type Show = {
  when: string;
  title: string;
  place: string;
};

export const shows: Show[] = [
  {
    when: "Fri Dec 18, 2026, 5:00–8:00 PM",
    title: "Christmas show with Dirty Old Man Band",
    place: "Linnaea's Cafe, San Luis Obispo",
  },
  {
    when: "Thu Dec 31, 2026, 9:00–11:55 PM",
    title: "NYE at Libertine",
    place: "Libertine Brewing Company - 1234 Broad St, San Luis Obispo",
  },
  {
    when: "Sun Jan 24, 2027, 2:00–4:00 PM",
    title: "Mulligan's Bar & Grill",
    place: "Avila Beach Golf Resort - 6464 Ana Bay Road, Avila Beach",
  },
];
