export type Doctor = {
  id: number;
  name: string;
  specialty: string;
  desc: string;
  img: string;
  rating: number;
  delay?: number;
};

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dra. Elena Vargas",
    specialty: "Cardiología",
    desc: "Especialista en prevención y tratamiento de enfermedades cardiovasculares con más de 15 años de experiencia.",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    delay: 0,
  },
  {
    id: 2,
    name: "Dr. Carlos Mendoza",
    specialty: "Neurología",
    desc: "Experto en trastornos del sistema nervioso, migrañas crónicas y rehabilitación neurológica avanzada.",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    delay: 0.2,
  },
  {
    id: 3,
    name: "Dra. Sofía Reyes",
    specialty: "Pediatría",
    desc: "Dedicada al cuidado integral, crecimiento y desarrollo de niños desde recién nacidos hasta la adolescencia.",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    delay: 0.4,
  }
];