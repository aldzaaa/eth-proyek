import type { Post } from "./portal";

export const period = "2026–2027";
function member(name: string, role = "Anggota") {
  return { name, role };
}
export const divisions = [
  {
    id: "BPH",
    name: "BPH",
    people: [
      member("Arya Kharisudin Irfani", "Ketua"),
      member("Sony Ilyas", "Wakil Ketua"),
      member("Aldza Salwatul Aisy", "Bendahara"),
      member("Nafil Tamaamul", "Sekretaris"),
    ],
  },
  {
    id: "Network",
    name: "Network Layer",
    people: [
      member("Agni Galuh Essa Vandriya", "Ketua"),
      member("Zentica Putri Destani"),
      member("Sri Mustika Indah Permata Putri"),
      member("Nailah Nafisah Dewi"),
      member("Ichlasul Amal"),
      member("Ahmad Harits Albaihaqi"),
      member("Fazar Rayhan Ardani"),
      member("Muhammad Anwarul Hayyin Wafiq"),
    ],
  },
  {
    id: "Creative",
    name: "Creative",
    people: [
      member("Mochammad Zidney Mas'ariellah"),
      member("Toni Abiyu Daffa"),
      member("Raditya Bintang Maulana"),
      member("Nadya Clarisa Az-zahra"),
    ],
  },
  {
    id: "DNS",
    name: "DNS",
    people: [
      member("Achmad Ibnu Ubaedillah"),
      member("Dimas Setia Adi"),
      member("Rafiq Alhariri Andriansyah"),
      member("Farhanshar Alghifari"),
      member("Alia Julyanti"),
      member("Farrel Faiziaulhaq Azmi"),
    ],
  },
];

export const roster = divisions.flatMap((group) =>
  group.people.map((person) => ({
    ...person,
    division: group.name,
    label: [period, group.name, person.role].join(" | "),
  })),
);
export function matchesMember(
  post: Pick<Post, "kind" | "title" | "label">,
  name: string,
) {
  const term = post.label.split("|")[0].trim().replaceAll("-", "–");
  return (
    post.kind === "Pengurus" &&
    term === period &&
    post.title.trim().toLowerCase() === name.toLowerCase()
  );
}

export const coverSlots = ["Sampul tim", ...divisions.map((d) => d.name)].map(
  (title) => ({ title, label: period + " | " + title }),
);
