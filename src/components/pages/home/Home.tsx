/* Home: the full-bleed hero from Figma (desktop 8:19, phone 103:2033), the original Intro and Mood art, then the rest
   of the page in the About page's editorial language: spaced mono labels, centered serif lines, two columns of copy, pill
   buttons, thin ink rules. Desktop 1440 and phone 390 frames (the phone frame also covers tablet). */
import Link from "next/link";
import type { ReactNode } from "react";
import { asset } from "@/lib/site";
import { Plus } from "@/components/icons";
import { HeaderDesktop } from "@/components/site/Chrome";
import { Button, TextLink } from "@/components/site/ui";

const INK = "text-[#2b231f]";
const SERIF = `absolute font-serif font-normal whitespace-nowrap ${INK}`;
const LABEL = `absolute fn-label whitespace-nowrap ${INK}`;
const RULE = "absolute bg-[#2b231f] h-px left-0";
function Abs({ x, y, w, className = "", children }: { x: number; y: number; w?: number; className?: string; children: ReactNode }) {
  return <div className={`absolute ${className}`} style={{ left: x, top: y, width: w }}>{children}</div>;
}

/* Outlined pills, as on About */
const PILL = "absolute flex items-center justify-center rounded-[999px] border border-solid border-[#2b231f] transition-colors duration-200 group";
const PILL_OUT = `${PILL} hover:bg-[#2b231f]`;
const PILL_OUT_TEXT = `font-sans font-normal leading-[1.5] text-[16px] whitespace-nowrap ${INK} transition-colors duration-200 group-hover:text-[#f4f0e8]`;
const BODY = `absolute font-sans font-normal text-[14px] ${INK}`;

const img = (name: string) => asset(`/img/home/${name}`);

/* Hero pieces kept from the Figma build */
const EYEBROW = "fn-label whitespace-nowrap";
function Img({ src, className = "", alt = "", eager = false }: { src: string; className?: string; alt?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" src={img(src)} className={`absolute max-w-none object-cover ${className}`} />;
}

const ALT = {
  discovery: "The six house scents in 2 ml Discovery vials on a stone slab",
  label: "Example label: Fig Study, made for Avery M., Los Angeles, CA, on a frosted bottle",
};

const P1 =
  "Every bottle is mixed at our bench after you order, filled by hand and labeled with your name, your city and the day it was made. Nothing sits in a warehouse first. The date on the label is the proof.";
const P2 =
  "Not sure where to start? The Discovery Set puts all six house scents in 2 ml vials for $22, and the $22 comes off your first full bottle. Wear one a day, then choose.";

const PRODUCTS = [
  { name: "Library Musk", slug: "library-musk", notes: "Aldehydes, Musk", img: "bottle.webp" },
  { name: "Fig Study", slug: "fig-study", notes: "Fig Leaf, Cedar", img: "bottle.webp" },
  { name: "Field Vetiver", slug: "field-vetiver", notes: "Grapefruit, Vetiver", img: "bottle-twig.webp" },
  { name: "Late Tea", slug: "late-tea", notes: "Black Tea, Amber", img: "bottle.webp" },
];

/** Product card: square image, name row with plus, notes, price. */
function Card({ p, x, y, w }: { p: (typeof PRODUCTS)[number]; x: number; y: number; w: number }) {
  return (
    <Link href={`/scents/${p.slug}/`} className="absolute block group" style={{ left: x, top: y, width: w, height: w + 88 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={p.name} loading="lazy" decoding="async" src={img(p.img)} className="absolute left-0 top-0 max-w-none object-cover" style={{ width: w, height: w }} />
      <div className="absolute left-0 font-sans font-normal whitespace-nowrap" style={{ top: w + 18, width: w }}>
        <p className={`leading-[1.5] text-[16px] ${INK} group-hover:underline`}>{p.name}</p>
        <Plus className={`absolute right-0 top-[5px] size-[14px] ${INK} [stroke-width:1.714]`} />
        <p className="leading-[1.5] text-[14px] text-[#6b625b]">{p.notes}</p>
        <p className={`leading-[1.5] text-[14px] ${INK}`}>From $78</p>
      </div>
    </Link>
  );
}

/** A captioned photo link for the closing split. */
function SplitLink({ href, src, alt, caption, className }: { href: string; src: string; alt: string; caption: string; className: string }) {
  return (
    <Link href={href} className={`absolute block overflow-hidden group ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={alt} src={img(src)} loading="lazy" decoding="async" className="absolute inset-0 max-w-none object-cover size-full transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
      <span className="absolute inset-x-0 bottom-0 h-[140px] bg-[linear-gradient(0deg,rgba(43,35,31,0.55)_0%,rgba(43,35,31,0.32)_35%,rgba(43,35,31,0.1)_70%,rgba(43,35,31,0)_100%)] pointer-events-none" />
      <span className="absolute left-[24px] bottom-[22px] fn-label text-[#f4f0e8] whitespace-nowrap">{caption}</span>
    </Link>
  );
}

/* ───────────────────────── Desktop 1440 ───────────────────────── */

export function HomeDesktop() {
  return (
    <div className="relative pt-[35px]">
      <HeaderDesktop
        className={[
          "absolute left-0 top-0",
          "[&>div:nth-child(2)]:!bg-transparent [&>div:nth-child(2)]:!border-b-0",
          "[&_nav_a]:!text-white",
          "[&>div:nth-child(2)>a]:!text-white [&_button]:!text-white [&_button_span]:!text-white",
        ].join(" ")}
      />

      {/* Hero 8:19 */}
      <section className="[&_:is(p,h1,h2,span)]:translate-y-px relative h-[900px] w-[1440px] overflow-clip">
        <Img src="hero-d.webp" className="inset-0 size-full" eager />
        <div className="absolute left-[80px] top-[211px] flex flex-col gap-[16px] items-start">
          <div className="flex flex-col gap-[40px] items-start">
            <div className="flex flex-col gap-[28px] items-start">
              <p className={`${EYEBROW} text-[#ede6d6]`}>Fresh-filled cologne · Los Angeles</p>
              <h1 className="!translate-y-0 font-serif font-normal leading-[0.92] text-[150px] tracking-[-3px] text-[#ede6d6] whitespace-nowrap">
                Made the day<br />
                <span className="italic">you order it.</span>
              </h1>
            </div>
            <div className="flex gap-[24px] items-center">
              <Link href="/scents/#find" className="bg-white flex h-[40px] items-center justify-center px-[20px] rounded-[999px] transition-opacity hover:opacity-80">
                <span className="font-sans font-normal leading-[1.4] text-[12px] text-[#2b231f] whitespace-nowrap">Find your scent</span>
              </Link>
              <TextLink href="/build/" arrow={false} textClass="text-[16px] leading-[1.5] text-white">Make your label</TextLink>
            </div>
          </div>
          <div className="font-sans font-normal leading-[1.5] text-[14px] text-[#f4f0e8] whitespace-nowrap [&_p]:!translate-y-0">
            <p>From $78</p>
            <p>$22 Discovery Set applies to your first bottle</p>
            <p>Ships the next weekday after filling</p>
          </div>
        </div>
      </section>

      {/* Intro 30:1692 */}
      <section className="[&_:is(p,h1,h2,span)]:translate-y-px relative bg-[#ece8e1] h-[655px] w-[1440px] overflow-clip">
        <Img src="intro-light.webp" className="left-[28px] top-[67px] w-[400px] h-[520px]" />
        <Img src="intro-dark.webp" className="left-[434px] top-[67px] w-[370px] h-[520px]" />
        <div className="absolute left-[955.5px] top-[239.5px] w-[265px] flex flex-col items-center font-sans font-normal leading-[1.4] text-[12px] text-[#2b231f] text-center whitespace-nowrap">
          <h2 className="font-normal !translate-y-0">The Fieldnote process</h2>
          <p className="mt-[30px]">
            Fieldnote is scent made the day you order it.<br />
            Nothing sits on a shelf — every bottle is blended,<br />
            fresh-filled, and labeled with your name by hand.<br />
            Small batch, unhurried, and made to be yours<br />
            from the first spray to the last.
          </p>
          <Link href="/build/" className="mt-[40px] link-hover translate-y-px">Explore</Link>
        </div>
      </section>

      {/* Mood 43:1616 */}
      <section className="[&_:is(p,h1,h2,span)]:translate-y-px relative bg-[#2b231f] h-[1520px] w-[1440px] overflow-clip">
        <Img src="mood-skin-d.webp" className="left-0 top-0 w-[1440px] h-[760px]" />
        <Img src="mood-product-d.webp" className="left-0 top-[760px] w-[1440px] h-[760px]" />
        {[
          { x: 48, t: ["Worn", "Personal", "Intimate", "Unhurried"] },
          { x: 288, t: ["Skin", "Amber glass", "Morning light", "Printed labels"] },
          { x: 558, t: ["Mood:", "Grounded", "Warm", "Yours"] },
        ].map((c) => (
          <Abs key={c.x} x={c.x} y={810} className="font-sans font-normal leading-[1.5] text-[14px] text-[#f4f0e8] whitespace-nowrap [&_p]:!translate-y-0">
            {c.t.map((l) => <p key={l}>{l}</p>)}
          </Abs>
        ))}
      </section>

      {/* Below the hero: About-style editorial */}
      <section className="bg-[#f7f4f0] h-[1950px] relative w-[1440px]">
        <p className={`${LABEL} left-[92px] top-[28px]`}>NAME</p>
        <p className={`${LABEL} left-[702px] top-[28px]`}>CITY</p>
        <p className={`${LABEL} left-[1300px] top-[28px]`}>DATE</p>

        <h2 className={`${SERIF} -translate-x-1/2 leading-[1.1] left-[720px] text-[48px] text-center top-[190px]`}>
          Your name, your city,<br /><span className="italic">the day it was made.</span>
        </h2>
        <p className={`${LABEL} -translate-x-1/2 left-[720px] top-[328px]`}>Mixed in Los Angeles, California</p>
        <p className={`${BODY} leading-[1.5] left-[314px] top-[382px] w-[380px]`}>{P1}</p>
        <p className={`${BODY} leading-[1.5] left-[746px] top-[382px] w-[380px]`}>{P2}</p>
        <Link href="/discovery/" className={`${PILL_OUT} h-[50px] left-[587px] top-[574px] w-[266px]`}>
          <span className={PILL_OUT_TEXT}>Begin with all six</span>
        </Link>

        <h2 className={`${LABEL} -translate-x-1/2 left-[720px] top-[770px]`}>House scents</h2>
        {PRODUCTS.map((p, i) => <Card key={p.slug} p={p} x={84 + 324 * i} y={820} w={300} />)}
        <Link href="/scents/" className={`${PILL_OUT} h-[50px] left-[587px] top-[1250px] w-[266px]`}>
          <span className={PILL_OUT_TEXT}>See all six scents</span>
        </Link>

        <p className={`${LABEL} left-[92px] top-[1380px]`}>START</p>
        <p className={`${LABEL} left-[702px] top-[1380px]`}>WITH</p>
        <p className={`${LABEL} left-[1316px] top-[1380px]`}>SIX</p>

        <div className={`${RULE} top-[1409px] w-[1440px]`} />
        <SplitLink href="/discovery/" src="discovery.webp" alt={ALT.discovery} caption="The Discovery Set · $22" className="fn-bleed-l h-[540px] left-0 top-[1410px] w-[718px]" />
        <SplitLink href="/build/" src="label-d.webp" alt={ALT.label} caption="Make your label" className="fn-bleed-r h-[540px] left-[722px] top-[1410px] w-[718px]" />
      </section>
    </div>
  );
}

/* ───────────────────────── Phone 390 ───────────────────────── */

export function HomePhone() {
  return (
    <>
      {/* Hero 103:2033 */}
      <section className="[&_:is(p,h1,h2,span)]:translate-y-px relative bg-[#2b231f] h-[680px] w-[390px] overflow-clip">
        <Img src="hero-p.webp" className="inset-0 size-full" eager />
        <p className={`absolute left-[16px] top-[286px] ${EYEBROW} text-[#ede6d6]`}>Fresh-filled cologne · Los Angeles</p>
        <h1 className="absolute left-[16px] top-[330px] font-serif font-normal leading-[0.94] text-[64px] tracking-[-1.28px] text-[#ede6d6] whitespace-nowrap">
          Made the day<br />
          <span className="italic">you order it.</span>
        </h1>
        <div className="absolute left-[16px] top-[474px] w-[358px] font-sans font-normal leading-[1.5] text-[14px] text-[#f4f0e8] [&_p]:!translate-y-0">
          <p>From $78</p>
          <p>$22 Discovery Set applies to your first bottle</p>
          <p>Ships the next weekday after filling</p>
        </div>
        <Button href="/scents/#find" className="absolute left-[16px] top-[560px] w-[358px] h-[48px]"><span>FIND YOUR SCENT</span></Button>
        <Link href="/build/" className="absolute left-[143px] top-[620px] h-[44px] flex items-center link-hover">
          <span className="font-sans font-normal leading-[1.5] text-[16px] text-[#ede6d6] whitespace-nowrap">Make your label</span>
        </Link>
      </section>

      {/* Intro 103:2046 */}
      <section className="[&_:is(p,h1,h2,span)]:translate-y-px relative bg-[#ece8e1] h-[1366px] w-[390px] overflow-clip">
        <Img src="intro-light.webp" className="left-[16px] top-[64px] w-[358px] h-[466px]" />
        <Img src="intro-dark.webp" className="left-[16px] top-[536px] w-[358px] h-[466px]" />
        <h2 className="absolute left-0 top-[1062px] w-[390px] text-center font-sans font-normal leading-[1.4] text-[12px] text-[#2b231f]">The Fieldnote process</h2>
        <p className="absolute left-[16px] top-[1137px] w-[358px] text-center font-sans font-normal leading-[1.5] text-[14px] text-[#2b231f] !translate-y-0">
          Fieldnote is scent made the day you order it. Nothing sits on a shelf — every bottle is blended, fresh-filled, and labeled with your name by hand. Small batch, unhurried, and made to be yours from the first spray to the last.
        </p>
        <Link href="/build/" className="absolute left-[174.5px] top-[1289px] font-sans font-normal leading-[1.4] text-[12px] text-[#2b231f] link-hover translate-y-px">Explore</Link>
      </section>

      {/* Mood 103:2055 */}
      <section className="[&_:is(p,h1,h2,span)]:translate-y-px relative bg-[#2b231f] h-[1040px] w-[390px] overflow-clip">
        <Img src="mood-skin.webp" className="left-0 top-0 w-[390px] h-[520px]" />
        <Img src="mood-product.webp" className="left-0 top-[520px] w-[390px] h-[520px]" />
        <div className="absolute left-0 top-[520px] w-[390px] h-[260px] bg-[linear-gradient(180deg,rgba(43,35,31,0.55)_0%,rgba(43,35,31,0)_100%)]" />
        {[
          { y: 552, t: ["Worn", "Personal", "Intimate", "Unhurried"] },
          { y: 652, t: ["Skin", "Amber glass", "Morning light", "Printed labels"] },
          { y: 752, t: ["Mood:", "Grounded", "Warm", "Yours"] },
        ].map((c) => (
          <Abs key={c.y} x={16} y={c.y} className="font-sans font-normal leading-[1.5] text-[14px] text-[#f4f0e8] whitespace-nowrap [&_p]:!translate-y-0">
            {c.t.map((l) => <p key={l}>{l}</p>)}
          </Abs>
        ))}
      </section>

      {/* Below the hero: About-style editorial */}
      <section className="bg-[#f7f4f0] h-[2180px] relative w-[390px]">
        <p className={`${LABEL} left-[16px] top-[24px]`}>NAME</p>
        <p className={`${LABEL} left-[178px] top-[24px]`}>CITY</p>
        <p className={`${LABEL} left-[336px] top-[24px]`}>DATE</p>

        <h2 className={`${SERIF} -translate-x-1/2 leading-[1.25] left-[195px] text-[24px] text-center top-[90px]`}>
          Your name, your city,<br /><span className="italic">the day it was made.</span>
        </h2>
        <p className={`${LABEL} -translate-x-1/2 left-[195px] top-[178px]`}>Mixed in Los Angeles, California</p>
        <p className={`${BODY} leading-[1.5] left-[16px] top-[223px] w-[358px]`}>{P1}</p>
        <p className={`${BODY} leading-[1.5] left-[16px] top-[358px] w-[358px]`}>{P2}</p>
        <Link href="/discovery/" className={`${PILL_OUT} h-[48px] left-[16px] top-[478px] w-[358px]`}>
          <span className={PILL_OUT_TEXT}>Begin with all six</span>
        </Link>

        <h2 className={`${LABEL} -translate-x-1/2 left-[195px] top-[602px]`}>House scents</h2>
        {PRODUCTS.map((p, i) => <Card key={p.slug} p={p} x={i % 2 ? 203 : 16} y={i < 2 ? 642 : 918} w={171} />)}
        <Link href="/scents/" className={`${PILL_OUT} h-[48px] left-[16px] top-[1208px] w-[358px]`}>
          <span className={PILL_OUT_TEXT}>See all six scents</span>
        </Link>

        <p className={`${LABEL} left-[16px] top-[1318px]`}>START</p>
        <p className={`${LABEL} left-[178px] top-[1318px]`}>WITH</p>
        <p className={`${LABEL} left-[345px] top-[1318px]`}>SIX</p>

        <div className={`${RULE} top-[1358px] w-[390px]`} />
        <SplitLink href="/discovery/" src="discovery.webp" alt={ALT.discovery} caption="The Discovery Set · $22" className="left-0 h-[390px] top-[1359px] w-[390px]" />
        <SplitLink href="/build/" src="label-p.webp" alt={ALT.label} caption="Make your label" className="left-0 h-[428px] top-[1752px] w-[390px]" />
      </section>
    </>
  );
}
