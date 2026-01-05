import { 
  Hotel, 
  Plane, 
  Moon, 
  Globe, 
  FileCheck, 
  ShieldCheck, 
  GraduationCap 
} from 'lucide-react';

export const LOGO_URL = "https://i.imgur.com/kS9Qj6L.jpeg"; // Assuming this is the logo provided

export const NAV_LINKS = [
  { name: 'Accueil', href: '#hero' },
  { name: 'Services', href: '#services' },
  { name: 'Pourquoi nous ?', href: '#why-us' },
  { name: 'Contact', href: '#contact' },
  
];

export const SERVICES = [
  {
    id: 'hotel',
    title: 'Réservation d’hôtel',
    icon: Hotel,
    description: 'Des séjours inoubliables dans les meilleurs hôtels, adaptés à vos envies.'
  },
  {
    id: 'billetterie',
    title: 'Billetterie',
    icon: Plane,
    description: 'Trouvez les meilleurs vols aux meilleurs prix vers toutes les destinations.'
  },
  {
    id: 'omra',
    title: 'Omra',
    icon: Moon,
    description: 'Un accompagnement spirituel complet pour votre pèlerinage en toute sérénité.'
  },
  {
    id: 'voyages',
    title: 'Voyages organisés',
    icon: Globe,
    description: 'Des circuits clés en main pour découvrir le monde sans soucis.'
  },
  {
    id: 'visa',
    title: 'Rendez-vous visa',
    icon: FileCheck,
    description: 'Assistance administrative pour l’obtention de vos documents de voyage.'
  },
  {
    id: 'assurance',
    title: 'Assurance voyage',
    icon: ShieldCheck,
    description: 'Partez l’esprit tranquille avec nos solutions d’assurance complètes.'
  },
  {
    id: 'sejour',
    title: 'Séjour linguistique',
    icon: GraduationCap,
    description: 'Apprenez une nouvelle langue en immersion totale à l’étranger.'
  },
];

export const CONTACT_INFO = {
  address: "Arret Sademi centre commercial Haddag 1er sous-sol ,Azazga, Tizi Ouzou, Algérie",
  phone: [
    "+213 550 05 92 86",
    "+213 670 90 13 23",
    "+213 774 17 14 59"
  ],
  email: "paradisevoyage15@gmail.com",
  hours: [
    "Dimanche - Samedi | 08:30 - 16:30",
    "Samedi | 08:30 - 16:30",
    "Vendredi | Fermé",
  ]
};