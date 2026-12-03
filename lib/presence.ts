export type EventId = 'heures-troubles' | 'panic-room' | 'gambetta-club' | 'fete-de-la-musique'

export type ArtistId = 'casae' | 'letche' | 'lessovik'

export interface PresenceEvent {
  id: EventId
  name: string
  date: string
  venue: string
  href: string
}

export interface PresenceEntry {
  eventId: EventId
  photo: { src: string; alt: string; position?: string }
}

export const EVENTS: Record<EventId, PresenceEvent> = {
  'heures-troubles': {
    id: 'heures-troubles',
    name: 'Small Records × Heures Troubles',
    date: 'Nov 27, 2026',
    venue: 'Punk Paradise, Paris 11',
    href: '/events/#heures-troubles',
  },
  'panic-room': {
    id: 'panic-room',
    name: 'Small Party @ Panic Room',
    date: 'Sept 11, 2026',
    venue: 'Panic Room, Paris 11',
    href: '/events/#panic-room',
  },
  'gambetta-club': {
    id: 'gambetta-club',
    name: 'Early Reflections × Small Records',
    date: 'Apr 30, 2026',
    venue: 'Gambetta Club, Paris 20',
    href: '/events/#gambetta-club',
  },
  'fete-de-la-musique': {
    id: 'fete-de-la-musique',
    name: 'Fête de la Musique',
    date: 'June 2025',
    venue: 'Sornettes, Paris',
    href: '/events/#fete-de-la-musique',
  },
}

// To add a new event: add an entry to EVENTS above + an entry at the top of
// the list of each artist who played, and add a matching `id` on the target section on /events/.
export const PRESENCE: Record<ArtistId, PresenceEntry[]> = {
  casae: [
    {
      eventId: 'heures-troubles',
      photo: {
        src: '/images/heures-troubles/casae-gnome.jpg',
        alt: 'Casæ holding the Small Records gnome at Punk Paradise',
        position: 'object-[50%_40%]',
      },
    },
    {
      eventId: 'panic-room',
      photo: {
        src: '/images/panic-room/casae-pro.jpg',
        alt: 'Casæ at the decks at Panic Room',
        position: 'object-[65%_center]',
      },
    },
    {
      eventId: 'gambetta-club',
      photo: {
        src: '/images/early-reflection/casae-gambetta.jpg',
        alt: 'Casæ in a Small Records tee at Gambetta Club',
        position: 'object-[50%_30%]',
      },
    },
    {
      eventId: 'fete-de-la-musique',
      photo: {
        src: '/images/fete-musique/casae-live.jpg',
        alt: 'Casæ at the decks at Sornettes',
        position: 'object-[40%_center]',
      },
    },
  ],
  letche: [
    {
      eventId: 'panic-room',
      photo: {
        src: '/images/panic-room/letche-decks.jpg',
        alt: 'Letché at the decks at Panic Room',
        position: 'object-[65%_center]',
      },
    },
    {
      eventId: 'gambetta-club',
      photo: {
        src: '/images/early-reflection/letche-portrait.jpg',
        alt: 'Letché at Gambetta Club',
        position: 'object-[30%_center]',
      },
    },
    {
      eventId: 'fete-de-la-musique',
      photo: {
        src: '/images/fete-musique/duo-sornettes.jpg',
        alt: 'Letché and Casæ at Sornettes',
        position: 'object-[35%_center]',
      },
    },
  ],
  lessovik: [
    {
      eventId: 'heures-troubles',
      photo: {
        src: '/images/lessovik/punk-paradise.jpg',
        alt: 'Lessovik at the decks at Punk Paradise',
        position: 'object-[50%_30%]',
      },
    },
    {
      eventId: 'panic-room',
      photo: {
        src: '/images/lessovik/with-letche.jpg',
        alt: 'Lessovik with Letché behind the decks at Panic Room',
        position: 'object-[12%_center]',
      },
    },
  ],
}
