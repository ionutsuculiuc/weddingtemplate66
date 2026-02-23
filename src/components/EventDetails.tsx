import { OrnamentDivider, OrnamentSmall, SectionWrapper } from "./Ornament";

function EventCard({
  icon,
  title,
  location,
  address,
  time,
  mapsUrl,
}: {
  icon: React.ReactNode;
  title: string;
  location: string;
  address: string;
  time: string;
  mapsUrl: string;
}) {
  return (
    <div className="event-card flex h-full flex-col items-center rounded-sm px-6 py-10 text-center sm:px-8 sm:py-12">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/20 text-gold">
        {icon}
      </div>

      <h3 className="min-h-[3.5rem] font-heading text-xl font-bold sm:text-2xl gold-text">
        {title}
      </h3>

      <OrnamentSmall className="py-2" />

      {/* Zona de detalii — flex-1 ca să ocupe spațiu egal */}
      <div className="flex flex-1 flex-col items-center">
        <p className="font-heading text-lg text-brown-dark">{location}</p>
        <p className="mt-1.5 text-sm text-brown-light/70">{address}</p>

        <div className="mt-5 flex items-center gap-2.5 rounded-sm border border-gold/15 bg-cream-light/40 px-5 py-2.5">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-gold/60"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span className="font-heading text-lg tracking-wider text-gold">
            {time}
          </span>
        </div>
      </div>

      {/* Buton locație — mt-auto îl pune mereu pe același nivel */}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-sm border border-gold/25 px-5 py-2.5 font-heading text-sm tracking-wider text-gold transition-all hover:border-gold/50 hover:bg-gold/5"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Vezi locația
      </a>
    </div>
  );
}

/* Biserica — cruce + clădire */
const ChurchIcon = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 21V8l-6-6-6 6v13" />
    <path d="M2 21h20" />
    <path d="M9 21v-6h6v6" />
    <path d="M12 2v4" />
    <path d="M10 4h4" />
  </svg>
);

/* Primărie — clădire oficială cu coloane */
const CivilIcon = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 21h18" />
    <path d="M5 21V7l7-4 7 4v14" />
    <path d="M9 21v-4h6v4" />
    <path d="M9 10h.01" />
    <path d="M15 10h.01" />
    <path d="M9 14h.01" />
    <path d="M15 14h.01" />
  </svg>
);

/* Petrecere — pahar de șampanie */
const PartyIcon = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 22h8" />
    <path d="M12 11v11" />
    <path d="M19.5 8c0 3-3.358 5-7.5 5S4.5 11 4.5 8" />
    <path d="M4.5 8l1-6h13l1 6" />
    <path d="M9.5 2l.5 3" />
    <path d="M14.5 2l-.5 3" />
  </svg>
);

export default function EventDetails() {
  return (
    <SectionWrapper id="eveniment">
      <p className="engraved mb-1 text-center text-xs sm:text-sm">
        Detalii
      </p>
      <h2 className="text-center font-heading text-3xl font-bold sm:text-4xl gold-text">
        Evenimentul nostru
      </h2>

      <OrnamentDivider />

      <div className="grid gap-6 sm:grid-cols-3 sm:gap-6">
        <EventCard
          icon={CivilIcon}
          title="Cununia Civilă"
          location="Primăria Sectorului 1"
          address="Bd. Banu Manta nr. 9, București"
          time="14:00"
          mapsUrl="https://maps.google.com/?q=Primaria+Sectorului+1+Bucuresti"
        />
        <EventCard
          icon={ChurchIcon}
          title="Cununia Religioasă"
          location="Biserica Sfântul Nicolae"
          address="Str. Mihai Eminescu nr. 15, București"
          time="16:00"
          mapsUrl="https://maps.google.com/?q=Biserica+Sfantul+Nicolae+Bucuresti"
        />
        <EventCard
          icon={PartyIcon}
          title="Petrecerea"
          location="Palatul Grand Ballroom"
          address="Șos. Nordului nr. 42, București"
          time="19:00"
          mapsUrl="https://maps.google.com/?q=Palatul+Grand+Ballroom+Bucuresti"
        />
      </div>
    </SectionWrapper>
  );
}
