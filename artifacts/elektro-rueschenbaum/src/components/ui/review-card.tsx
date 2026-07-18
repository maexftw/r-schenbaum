import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Review {
  name: string;
  content: string;
}

export const reviews: Review[] = [
  {
    name: "Stefan Graf",
    content: "Der Monteur hat einwandfrei gearbeitet, war sehr sachkundig und umsichtig. Es wurde alles zur vollsten Zufriedenheit und schnell erledigt.",
  },
  {
    name: "Tobias Hufnagel",
    content: "Unser Schlafzimmerlicht war defekt und es ließ sich nicht durch ein neues Leuchtmittel beheben. Die Terminvergabe erfolgte sehr schnell bzw. flexibel. Die Techniker riefen vor dem etwaigen Besuchstermin an und waren dann pünktlich. Der Fehler (defekter Trafo) wurde sofort gefunden, das Ersatzteil schnell besorgt und eingebaut. Preislich für Fachkräfte durchaus angemessen.",
  },
  {
    name: "Tina Kafol",
    content: "Sehr kompetente und kundenorientierte, herzliche Hilfe. Sehr zuverlässig und schnell vor Ort. Starke Professionalität, die Problematik wird sehr anschaulich dem Kunden erklärt. Top weiter so!",
  },
  {
    name: "Grischa Rupert",
    content: "Sehr netter Hauptmeister A.H. Gute Arbeit und toll den Praktikanten erklärt gerne wieder. Waren schon 2 mal da.",
  },
  {
    name: "Ines Evers",
    content: "Sehr zuverlässige und kundenorientierte Firma. Auch in dringenden Fällen schnell vor Ort.",
  },
  {
    name: "RICO FLORIDA",
    content: "Unser Bewegungsmelder an der Garage war defekt. Es wurde schnell und professionell repariert.",
  }
];

export function ReviewCard({ review, index }: { review: Review, index: number }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <motion.div 
      className="bg-card border border-border p-6 rounded-2xl flex flex-col h-full relative overflow-hidden group hover:border-primary/30 transition-colors"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-150 duration-700" />
      
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-background border border-primary/20 flex items-center justify-center text-primary font-heading font-bold shadow-[0_0_10px_rgba(245,158,11,0.1)]">
          {initials}
        </div>
        <div>
          <h4 className="font-heading font-semibold text-foreground">{review.name}</h4>
          <div className="flex gap-1 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-3.5 h-3.5 fill-primary text-primary" />
            ))}
          </div>
        </div>
      </div>
      
      <div className="flex-1">
        <p className="text-muted-foreground text-sm leading-relaxed italic">
          "{review.content}"
        </p>
      </div>
    </motion.div>
  );
}
