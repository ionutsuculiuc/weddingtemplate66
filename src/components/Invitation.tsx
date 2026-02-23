import {
  OrnamentDivider,
  OrnamentCorner,
  OrnamentSmall,
  SectionWrapper,
} from "./Ornament";

export default function Invitation() {
  return (
    <SectionWrapper id="invitatie">
      <div className="royal-frame relative mx-auto max-w-2xl px-8 py-14 sm:px-14 sm:py-20">
        <OrnamentCorner className="absolute top-2 left-2" />
        <OrnamentCorner className="absolute top-2 right-2 -scale-x-100" />
        <OrnamentCorner className="absolute bottom-2 left-2 -scale-y-100" />
        <OrnamentCorner className="absolute right-2 bottom-2 -scale-x-100 -scale-y-100" />

        <div className="text-center">
          <p className="engraved mb-2 text-xs sm:text-sm">
            Cu onoarea vă anunțăm
          </p>

          <h2 className="font-heading text-3xl font-bold sm:text-4xl gold-text">
            Dragi invitați
          </h2>

          <OrnamentDivider className="py-3" />

          <div className="space-y-5 font-body text-base leading-relaxed text-brown/80 sm:text-lg sm:leading-8">
            <p>Împreună cu părinții noștri,</p>

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-10">
              <div>
                <p className="engraved mb-1 text-xs sm:text-sm">
                  Părinții miresei
                </p>
                <p className="font-heading text-lg text-brown-dark sm:text-xl">
                  Maria & Ion Popescu
                </p>
              </div>
              <div>
                <p className="engraved mb-1 text-xs sm:text-sm">
                  Părinții mirelui
                </p>
                <p className="font-heading text-lg text-brown-dark sm:text-xl">
                  Elena & Gheorghe Ionescu
                </p>
              </div>
            </div>

            <p>și alături de nașii noștri,</p>

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-10">
              <p className="font-heading text-lg text-brown-dark sm:text-xl">
                Ana & Mihai Dumitrescu
              </p>
              <p className="font-heading text-lg text-brown-dark sm:text-xl">
                Cristina & Dan Vasilescu
              </p>
            </div>

            <OrnamentSmall />

            <p>
              cu bucurie și emoție, vă invităm să fiți alături de noi în cea mai
              importantă zi din viața noastră.
            </p>
            <p>
              Am ales să ne unim destinele și să pornim împreună pe drumul
              vieții, iar fericirea noastră ar fi deplină dacă veți fi acolo să
              ne împărtășiți bucuria.
            </p>
            <p className="font-heading text-brown-light italic">
              Prezența dumneavoastră este cel mai frumos dar pe care ni-l puteți
              face.
            </p>
          </div>

          <OrnamentSmall className="py-4" />

          <p className="font-script text-3xl text-gold sm:text-4xl">
            Cu drag,
          </p>
          <p className="mt-2 font-heading text-lg tracking-wider text-brown-light">
            Alexandra & Andrei
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
