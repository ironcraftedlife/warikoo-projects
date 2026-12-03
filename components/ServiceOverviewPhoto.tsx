import Image from "next/image";

const photos: Record<string, { src: string; alt: string; position: string }> = {
  "project-programme-planning": {
    src: "/images/final/Image 03 - Programme Planning.png",
    alt: "Programme charts on a desk with rolled drawings and a computer displaying a project schedule.",
    position: "50% 50%",
  },
  "project-management-construction-advisory": {
    src: "/images/final/Image 02 - Construction Project Management.png",
    alt: "Two construction professionals in safety helmets and high-visibility jackets reviewing a drawing on site.",
    position: "50% 38%",
  },
  "hse-advisory": {
    src: "/images/final/Image 05 - Construction Advisory.png",
    alt: "A construction professional wearing a safety helmet and high-visibility jacket holding a large drawing beside scaffolding.",
    position: "50% 34%",
  },
  "project-performance-control": {
    src: "/images/final/Image 06 - Project Performance Control.png",
    alt: "A project performance chart on a desk overlooking a construction site through office windows.",
    position: "50% 55%",
  },
  "project-documentation-information-management": {
    src: "/images/final/Image 07 - Technical Documentation.png",
    alt: "Shelves of labelled document folders with stacked drawings and papers.",
    position: "50% 50%",
  },
};

export default function ServiceOverviewPhoto({ slug }: { slug: string }) {
  const photo = photos[slug];
  if (!photo) return null;
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 1280px) 720px, (min-width: 1024px) 60vw, 100vw"
        loading="lazy"
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}
