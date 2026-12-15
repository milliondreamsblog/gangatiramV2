import type { Metadata } from "next";
import Image from "next/image";
import { FestivalGallery } from "./FestivalGallery";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { SevaButton, SevaCheckout } from "./SevaCheckout";
import { PageShell } from "@/components/layout/PageShell";
import { SevaImages } from "./SevaImages";
import { RiverJourney } from "./RiverJourney";
import s from "./mela.module.css";

const title = "Gangasagar Mela 2027 · Where Ganga meets the Sagar";
const description = "Follow Ganga to Sagar Island in West Bengal for Makar Sankranti. Discover the sacred dip, the story of Kapil Muni and the sharing of khichdi prasad.";
const panorama = { url: "/gangasagar/golden-dawn.png", alt: "AI illustration of pilgrims along the coast at Gangasagar Mela." };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/gangasagar" },
  openGraph: { title, description, url: "/gangasagar", images: [panorama] },
  twitter: { card: "summary_large_image", title, description, images: [panorama] },
};

export default function GangasagarPage() {
  return (
    <PageShell nav="solid">
      <main className={s.page}>
        <Container>
          <section className={s.hero} aria-labelledby="event-title">
            <div>
              <div className={s.facts}>
                <span><CalendarDays size={17} aria-hidden />January 2027</span>
                <span><MapPin size={17} aria-hidden />Sagar Island, West Bengal</span>
              </div>
              <h1 id="event-title">Gangasagar Mela</h1>
              <p>Where Ganga meets the Sagar on Makar Sankranti.</p>
            </div>
            <div className={s.invitation}>
              <p>Offer a diya to Maa Ganga and serve khichdi prasad to one person for ₹101.</p>
              <div className={s.actions}>
                <SevaButton />
                <a className={s.secondary} href="#mela">Explore the Mela <ArrowDown size={17} /></a>
              </div>
            </div>
          </section>
          <FestivalGallery />

          <section id="seva" className={s.seva}>
            <div>
              <p className={s.label}>Makar Sankranti seva</p>
              <h2>One diya. One meal.</h2>
              <p>Join the Mela from home. Your ₹101 offering brings the tradition of <em>deepdan</em>, the offering of light, together with a warm meal for a pilgrim.</p>
              <div className={s.actions}><SevaButton /></div>
              <p className={s.notice}>Pay by UPI and share your payment screenshot for verification.</p>
            </div>
            <SevaImages />
          </section>

          <article id="mela" className={s.story}>
            <div className={s.intro}>
              <div>
                <p className={s.label}>The festival</p>
                <h2>A day at Gangasagar</h2>
              </div>
              <p>In the last days of Poush, the Bengali winter month, pilgrims cross the Muriganga by ferry. They travel south across Sagar Island to a stretch of sand where Ganga meets the Bay of Bengal.</p>
            </div>
            <figure className={s.melaScenes}>
              <div>
                <Image src="/gangasagar/young-woman-shore.png" fill sizes="(max-width: 740px) 50vw, 25vw"
                  alt="A woman sits with her eyes closed on the beach, facing the morning sun." />
              </div>
              <div className={s.kirtan}>
                <Image src="/gangasagar/beach-kirtan.png" fill sizes="(max-width: 740px) 100vw, 52vw"
                  alt="Friends sing kirtan by lamplight on the sand, accompanied by harmonium, drum and cymbals." />
              </div>
              <div>
                <Image src="/gangasagar/family-diya.png" fill sizes="(max-width: 740px) 50vw, 25vw"
                  alt="A family helps a little girl float a diya on the water at dusk." />
              </div>
              <figcaption className={s.artCredit}>A quiet moment by the sea, a family’s offering and kirtan on the beach · AI illustrations</figcaption>
            </figure>
            <div className={s.chapters}>
              <section>
                <h3>The sacred dip</h3>
                <p>At first light, pilgrims wade into the shallows. Some lift water in cupped hands and offer it to the sun, a prayer called <em>arghya</em>. Back on the sand, bright saris catch the wind.</p>
              </section>
              <section>
                <h3>Kapil Muni’s temple</h3>
                <p>Many pilgrims visit the temple after bathing. In the story told in <em>Ganga Tiram</em>, King Bhagiratha brought Ganga to the ashes of King Sagar’s sons near the sage’s hermitage, setting their souls free.</p>
              </section>
              <section>
                <h3>Light and prasad</h3>
                <p>Volunteers at the Mela’s community kitchens serve warm prasad to pilgrims. As the sun sets, devotees gather on the shore for prayer and light their diyas.</p>
              </section>
            </div>
          </article>

          <figure className={s.delta}>
            <Image src="/gangasagar/river-to-ocean.png" fill sizes="(max-width: 740px) 1200px, 100vw"
              alt="An imagined aerial view of Ganga winding through the Bengal delta to the open sea." />
            <figcaption className={s.reflection}>
              <p>
                <span>Every river longs for the ocean.</span>{" "}
                <span>Every soul longs for the Divine.</span>
              </p>
              <a href="https://heritage.iitk.ac.in/MNU/3.2.8">Inspired by Mundaka Upanishad 3.2.8 <ArrowUpRight size={15} /></a>
              <small>AI illustration</small>
            </figcaption>
          </figure>
        </Container>

        <section className={s.book}>
          <Container>
            <div className={s.intro}>
              <div>
                <p className={s.label}>Inside Ganga Tiram · Pages 208–209</p>
                <h2>From Gomukh to the sea</h2>
              </div>
              <p>On page 8, Alaka and her father trace Ganga through a painted pattachitra. Follow six stops on their 2,525 km journey, from the glacier at Gomukh to Gangasagar.</p>
            </div>
            <RiverJourney />
            <Link className={s.pill} href="/#the-book">Explore the book <ArrowUpRight size={17} /></Link>
          </Container>
        </section>
        <SevaCheckout />
        <aside className={s.credits}>
          <p>Festival reading &nbsp; · &nbsp; <cite>Ganga Tiram</cite>, pp. 6–8, 208–210 &nbsp; · &nbsp; <a href="https://s24pgs.gov.in/tourist-place/sagar-mela/">South 24 Parganas</a> &nbsp; · &nbsp; <a href="https://www.incredibleindia.gov.in/en/festivals-and-events/west-bengal/gangasagar-mela">Incredible India</a></p>
          <p>Photographs from Gangasagar &nbsp; · &nbsp; <a href="https://commons.wikimedia.org/wiki/File:The_eternal_rise_at_Gangasagar_(RAJ_2873).jpg">Sunrise</a> and <a href="https://commons.wikimedia.org/wiki/File:Sacred_Makar_Sankranti_(RAJ_4200).jpg">sunset</a> by Rajesh Dhar (Rdp5.6), <a href="https://commons.wikimedia.org/wiki/File:Devotees_drying_up_their_sarees_after_a_holy_dip_at_Gangasagar.jpg">saris</a> by Sgayensrci. Via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cropped to fit under the same license.</p>
        </aside>
      </main>
    </PageShell>
  );
}
