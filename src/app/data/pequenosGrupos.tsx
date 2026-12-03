export type PequenoGrupo = {
  slug: string;
  nome: string;
  publico?: string;
  frequencia: "Semanal" | "Quinzenal" | "Mensal";
  dia: string;
  hora: string;
  lider: { nome: string; telefone: string };
};

export const pequenosGrupos: PequenoGrupo[] = [
  {
    slug: "arcozelo",
    nome: "Arcozelo",
    frequencia: "Semanal",
    dia: "Quinta",
    hora: "20:30",
    lider: { nome: "Pastor Jailton", telefone: "+351 913 485 222" },
  },
  {
    slug: "uni",
    nome: "UNI",
    publico: "Adolescentes",
    frequencia: "Semanal",
    dia: "Sábado",
    hora: "18:00",
    lider: { nome: "Raianne", telefone: "+351 968 899 782" },
  },
  {
    slug: "varzea",
    nome: "Várzea",
    frequencia: "Quinzenal",
    dia: "Sábado",
    hora: "18:30",
    lider: { nome: "Wendell", telefone: "+351 961 468 509" },
  },
  {
    slug: "galegos-santa-maria",
    nome: "Galegos Santa Maria",
    frequencia: "Quinzenal",
    dia: "Sábado",
    hora: "18:30",
    lider: { nome: "Breno", telefone: "+351 931 303 398" },
  },
  {
    slug: "relevantes",
    nome: "Relevantes",
    publico: "Jovens",
    frequencia: "Quinzenal",
    dia: "Sábado",
    hora: "19:00",
    lider: { nome: "Pastor Italonei", telefone: "+351 912 892 912" },
  },
  {
    slug: "aliancados",
    nome: "Aliançados",
    publico: "Casais",
    frequencia: "Mensal",
    dia: "Sábado",
    hora: "19:00",
    lider: { nome: "Kleber", telefone: "+351 933 385 541" },
  },
];