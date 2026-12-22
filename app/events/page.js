import Image from "next/image";
import { sessions, formatSessionDate } from "@/data/sessions";
import Critter from "@/components/Critter";
import { gallery } from "@/data/gallery";

export const metadata = {
  title: "Sessions",
  description: "Every sitting, workshop and outing Joka Meditates has a record of, from World Meditation Day 2024 to this term.",
};

const yogaDay = Array.from({ length: 17 }, (_, i) => `/events/yoga-day-${String(i + 1).padStart(2, "0")}.jpg`);

const yesPlus = [
  {
    title: "Day 1, 17 December.",
    photos: [
      { src: "/events/yesplus/yesplus-2026-05.jpg", w: 1280, h: 960, alt: "A facilitator speaks to participants seated on mats in the hall" },
      { src: "/events/yesplus/yesplus-2026-18.jpg", w: 1600, h: 1200, alt: "Participants on mats facing the facilitator and the screen at the far end of the hall" },
    ],
  },
  {
    title: "Day 2, 18 December.",
    photos: [
      { src: "/events/yesplus/yesplus-2026-10.jpg", w: 1280, h: 960, alt: "A wide view of the hall with participants on the white floor sheet and the facilitators at the front" },
      { src: "/events/yesplus/yesplus-2026-14.jpg", w: 1280, h: 960, alt: "Participants seated on the white floor sheet facing the facilitators at the far end of the hall" },
      { src: "/events/yesplus/yesplus-2026-11.jpg", w: 1600, h: 2134, alt: "Facilitators speaking from chairs in front of seated participants" },
    ],
  },
  {
    title: "Day 3, 19 December.",
    photos: [
      { src: "/events/yesplus/yesplus-2026-03.jpg", w: 1280, h: 960, alt: "Participants in a standing forward bend during a YES!+ practice" },
      { src: "/events/yesplus/yesplus-2026-04.jpg", w: 1280, h: 960, alt: "Participants standing in a circle with their arms stretched out during a YES!+ practice" },
      { src: "/events/yesplus/yesplus-2026-12.jpg", w: 960, h: 1280, alt: "A facilitator with a microphone speaks to participants seated on the white floor sheet" },
      { src: "/events/yesplus/yesplus-2026-13.jpg", w: 1280, h: 960, alt: "Participants seated on the white floor sheet facing the facilitators" },
      { src: "/events/yesplus/yesplus-2026-15.jpg", w: 960, h: 1280, alt: "The hall laid with the white floor sheet before the session" },
      { src: "/events/yesplus/yesplus-2026-16.jpg", w: 1280, h: 960, alt: "Participants sitting on the white floor sheet during a session" },
      { src: "/events/yesplus/yesplus-2026-19.jpg", w: 1280, h: 960, alt: "Facilitators seated on chairs talking with participants on the white floor sheet" },
      { src: "/events/yesplus/yesplus-2026-20.jpg", w: 1280, h: 960, alt: "Participants raising their hands during a conversation with the three facilitators" },
    ],
  },
  {
    title: "Day 4, 20 December.",
    photos: [
      { src: "/events/yesplus/yesplus-2026-01.jpg", w: 1600, h: 740, alt: "The YES!+ participants and facilitators standing together after the last session, hands folded" },
      { src: "/events/yesplus/yesplus-2026-02.jpg", w: 1280, h: 960, alt: "Participants seated on a white floor sheet during a YES!+ session while the facilitators speak from chairs" },
      { src: "/events/yesplus/yesplus-2026-06.jpg", w: 1280, h: 960, alt: "Participants sitting spread across the white floor sheet in the hall" },
      { src: "/events/yesplus/yesplus-2026-08.jpg", w: 1280, h: 960, alt: "Participants sitting in a close circle during a session" },
      { src: "/events/yesplus/yesplus-2026-17.jpg", w: 1600, h: 1200, alt: "Four volunteers smiling and giving a thumbs up in the hall" },
    ],
  },
  {
    title: "More from the hall.",
    photos: [
      { src: "/events/yesplus/yesplus-2026-21.jpg", w: 1280, h: 960, alt: "Participants in a downward-facing dog on the white floor sheet" },
      { src: "/events/yesplus/yesplus-2026-22.jpg", w: 1280, h: 960, alt: "Participants in cobra pose on the white floor sheet as a facilitator leads from the front" },
      { src: "/events/yesplus/yesplus-2026-23.jpg", w: 1280, h: 960, alt: "Participants moving through a yoga sequence in the hall" },
      { src: "/events/yesplus/yesplus-2026-24.jpg", w: 1280, h: 960, alt: "Participants seated in a wide circle around the facilitators" },
    ],
  },
];

const yesPlusClips = [
  {
    title: "An evening bhajan jam session, an initiative by juniors, as part of the promotion.",
    clips: [
      { src: "/events/yesplus/jam-session.mp4", poster: "/events/yesplus/jam-session-poster.jpg", label: "Bhajan jam session, clip 1 of 4" },
      { src: "/events/yesplus/jam-02.mp4", wide: true, poster: "/events/yesplus/jam-02.jpg", label: "Bhajan jam session, clip 2 of 4" },
      { src: "/events/yesplus/jam-03.mp4", wide: true, poster: "/events/yesplus/jam-03.jpg", label: "Bhajan jam session, clip 3 of 4" },
      { src: "/events/yesplus/jam-04.mp4", poster: "/events/yesplus/jam-04.jpg", label: "Bhajan jam session, clip 4 of 4" },
    ],
  },
  {
    title: "In the hall.",
    clips: [
      { src: "/events/yesplus/hall-01.mp4", wide: true, poster: "/events/yesplus/hall-01.jpg", label: "Participants moving through an exercise in the hall" },
      { src: "/events/yesplus/hall-02.mp4", wide: true, poster: "/events/yesplus/hall-02.jpg", label: "A sharing circle with the facilitators at the front" },
      { src: "/events/yesplus/hall-03.mp4", poster: "/events/yesplus/hall-03.jpg", label: "Participants kneeling with their arms raised during a breathing practice" },
    ],
  },
  {
    title: "The volunteers, without sound.",
    clips: [
      { src: "/events/yesplus/volunteer-01.mp4", poster: "/events/yesplus/volunteer-01.jpg", silent: true, label: "A volunteer speaking to the camera, no sound" },
      { src: "/events/yesplus/volunteer-02.mp4", poster: "/events/yesplus/volunteer-02.jpg", silent: true, label: "A volunteer speaking to the camera, no sound" },
      { src: "/events/yesplus/volunteer-03.mp4", poster: "/events/yesplus/volunteer-03.jpg", silent: true, label: "A volunteer speaking to the camera, no sound" },
    ],
  },
  {
    title: "The last morning, without sound.",
    clips: [
      { src: "/events/yesplus/last-morning-01.mp4", wide: true, poster: "/events/yesplus/last-morning-01.jpg", silent: true, label: "Participants and facilitators posing for the final group photo, no sound" },
      { src: "/events/yesplus/last-morning-02.mp4", wide: true, poster: "/events/yesplus/last-morning-02.jpg", silent: true, label: "A short clip of the final group photo, no sound" },
    ],
  },
];

export default function EventsPage() {
  // a year with one or two rows shares a section with the year before it
  const groups = [];
  for (const year of [...new Set(sessions.map((s) => s.date.slice(0, 4)))]) {
    const rows = sessions.filter((s) => s.date.startsWith(year));
    const last = groups[groups.length - 1];
    if (last && rows.length < 3) {
      last.label = `${last.label} and ${year}`;
      last.rows.push(...rows);
    } else {
      groups.push({ label: year, rows });
    }
  }
  const shown = sessions.filter((s) => s.photo && s.date !== "2026-06-21").slice(0, 3);

  return (
    <>
      <section className="band page-top">
        <div className="wrap stack">
          <h1 className="head head--wide">Every session since 2024.</h1>
          <p className="lead">
            Sittings, workshops and outings, newest first. The next one:{" "}
            <span className="fill" data-fill="next-session">
              date and room to be announced
            </span>
            , in the WhatsApp circle first.
          </p>
        </div>
      </section>

      <section className="band" aria-labelledby="yp-h">
        <div className="wrap stack">
          <h2 id="yp-h" className="head head--wide">
            YES!+, 17 to 20 December 2026.
          </h2>
          <p className="lead">
            Four mornings at the Lake View Hostel mess with The Art of Living, 7 to 9 AM: yoga, pranayama and breathwork
            on a white floor sheet.
          </p>
        </div>
        {yesPlus.map((day) => (
          <div key={day.title} className="more">
            <p className="wrap title">{day.title}</p>
            <ul className="rail" tabIndex={0} aria-label={`Photographs from YES!+, ${day.title}`}>
              {day.photos.map((ph) => (
                <li key={ph.src}>
                  <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(min-width: 60rem) 34vw, 80vw" />
                </li>
              ))}
            </ul>
          </div>
        ))}
        {yesPlusClips.map((group) => (
          <div key={group.title} className="more">
            <p className="wrap title">{group.title}</p>
            <ul className="rail" tabIndex={0} aria-label={group.title}>
              {group.clips.map((c) => (
                <li key={c.src}>
                  <video
                    controls
                    preload="none"
                    playsInline
                    muted={c.silent}
                    poster={c.poster}
                    aria-label={c.label}
                    style={c.wide ? { width: "min(80vw, 34rem)", height: "auto", borderRadius: "0.75rem" } : { height: "22rem", width: "auto", maxWidth: "80vw", borderRadius: "0.75rem" }}
                  >
                    <source src={c.src} type="video/mp4" />
                  </video>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="band field-sun cut-a" aria-labelledby="yd-h">
        <div className="wrap stack">
          <h2 id="yd-h" className="head head--wide">
            Yoga Day, 21 June 2026.
          </h2>
          <p className="lead">
            A 6:30 AM session at the Lake View Hostel mess with Anandam Foundation. The Director, faculty, staff and
            students shared the floor.
          </p>
        </div>
        <ul className="rail" tabIndex={0} aria-label="Photographs from International Yoga Day 2026">
          {yogaDay.map((src, i) => (
            <li key={src}>
              <Image
                src={src}
                alt={`International Yoga Day 2026 at IIM Calcutta, photograph ${i + 1} of 17`}
                width={800}
                height={533}
                sizes="(min-width: 60rem) 34vw, 80vw"
              />
            </li>
          ))}
        </ul>
      </section>

      {groups.map((group, n) => (
        <section className="band" key={group.label} aria-labelledby={`y-${group.label.slice(0, 4)}`}>
          {n === 0 && (
            <div className="critter-edge critter-edge--right">
              <Critter name="dog" />
            </div>
          )}
          <div className="wrap split">
            <h2 id={`y-${group.label.slice(0, 4)}`} className="head split__a">
              {group.label}
            </h2>
            <ul className="rows split__b">
              {group.rows.map((s) => (
                <li key={s.date + s.title}>
                  <time className="rows__name" dateTime={s.date}>
                    {formatSessionDate(s)}
                  </time>
                  <div className="stack-s">
                    <p>
                      <b>{s.title}.</b> {s.note}
                    </p>
                    <p className="note">
                      {s.place}
                      {s.with ? `, with ${s.with}` : ""}.
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="band" aria-labelledby="more-h">
        <div className="wrap stack">
          <h2 id="more-h" className="head head--wide">
            More from the room.
          </h2>
        </div>
        {gallery.map((g) => (
          <div key={g.title} className="more">
            <p className="wrap title">
              {g.title}, {g.when}.
            </p>
            <ul className="rail" tabIndex={0} aria-label={`Photographs: ${g.title}, ${g.when}`}>
              {g.photos.map((ph, i) => (
                <li key={ph.src}>
                  <Image
                    src={ph.src}
                    alt={`${g.title}, ${g.when}, photograph ${i + 1} of ${g.photos.length}`}
                    width={ph.w}
                    height={ph.h}
                    sizes="(min-width: 60rem) 34vw, 80vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="band field-pond cut-b" aria-labelledby="seen-h">
        <div className="wrap stack">
          <h2 id="seen-h" className="head head--wide">
            Three evenings this September.
          </h2>
          <ul className="grid-3">
            {shown.map((s) => (
              <li key={s.date}>
                <figure className="photo photo--land">
                  <div className="photo__frame">
                    <Image src={s.photo.src} alt={s.photo.alt} width={s.photo.w} height={s.photo.h} sizes="(min-width: 60rem) 30vw, 92vw" />
                  </div>
                  <figcaption>
                    {s.title}, {formatSessionDate(s)}.
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
