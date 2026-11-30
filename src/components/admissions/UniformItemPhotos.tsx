import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const uniformItems = [
  {
    filename: 'grey-tracksuit-white-stripes.jpg',
    name: 'Grey tracksuit',
    stripes: 'White stripes along the sleeves and trouser legs.',
    alt: 'Zip-up jacket and matching trousers laid flat',
    width: 457,
    height: 427,
  },
  {
    filename: 'white-socks-navy-blue-stripes.jpg',
    name: 'White socks',
    stripes: 'Two navy blue stripes at the top.',
    alt: 'Pair of ribbed, knee-length socks with dark bands',
    width: 250,
    height: 381,
  },
  {
    filename: 'white-socks-royal-blue-stripes.jpg',
    name: 'White socks',
    stripes: 'Two royal blue stripes at the top.',
    alt: 'Tall socks displayed side by side with bright blue bands',
    width: 397,
    height: 295,
  },
  {
    filename: 'navy-pullover-white-stripes.jpg',
    name: 'Navy blue pullover',
    stripes: 'Two white stripes on the neck, cuffs and waist.',
    alt: 'Front view of a long-sleeved V-neck pullover with light trim',
    width: 305,
    height: 392,
  },
  {
    filename: 'navy-pullover-sky-blue-stripes.jpg',
    name: 'Navy blue pullover',
    stripes: 'Two sky blue stripes on the neck, cuffs and waist.',
    alt: 'V-neck pullover laid flat with blue trim and extended sleeves',
    width: 546,
    height: 367,
  },
] as const;

export default function UniformItemPhotos() {
  return (
    <ul
      role="list"
      aria-label="Uniform reference photos"
      className="mt-5 grid gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      {uniformItems.map(({ filename, name, stripes, alt, width, height }) => {
        const src = `/images/uniform/${filename}`;

        return (
          <li key={filename} className="min-w-0">
            <figure className="m-0 h-full rounded-lg border border-slate-200 bg-slate-50">
              <a
                href={src}
                target="_blank"
                rel="noreferrer"
                aria-label={`Full-size photo: ${name}. ${stripes} Opens in a new tab.`}
                className="group relative block aspect-[4/3] rounded-t-lg border-b border-slate-200 bg-white"
              >
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="(min-width: 1280px) 220px, (min-width: 1024px) 33vw, (min-width: 420px) 50vw, calc(100vw - 4.5rem)"
                  className="block h-full w-full object-contain p-3"
                />
                <span aria-hidden="true" className="absolute top-2 right-2 grid size-7 place-items-center rounded-full border border-slate-200 bg-white text-primary group-hover:border-primary">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </a>
              <figcaption className="px-3 py-3 sm:px-4">
                <span className="block font-serif text-base leading-snug font-bold text-slate-900">
                  {name}
                </span>
                <span className="mt-1 block text-sm leading-snug text-slate-700">
                  {stripes}
                </span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
