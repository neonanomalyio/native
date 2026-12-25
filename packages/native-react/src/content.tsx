import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { toItems, type HeadingLevel } from "./shared.js";

export type PageHeaderProps = Omit<ComponentPropsWithRef<"hgroup">, "title" | "children"> & {
  title: ReactNode;
  description: ReactNode;
  level?: HeadingLevel;
};

/** A heading with the line that belongs to it. */
export function PageHeader({ title, description, level = 1, ...props }: PageHeaderProps) {
  const Heading = `h${level}` as const;
  return (
    <hgroup {...props}>
      <Heading>{title}</Heading>
      <p>{description}</p>
    </hgroup>
  );
}

export type TableProps = ComponentPropsWithRef<"table"> & {
  /** Names the table. */
  caption: ReactNode;
};

/** A table that scrolls sideways when it's too wide, by keyboard too. Its children are <thead> and <tbody>. */
export function Table({ caption, children, ...props }: TableProps) {
  const id = useId();
  return (
    <div role="region" aria-labelledby={id} tabIndex={0}>
      <table {...props}>
        <caption id={id}>{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export type DescriptionListProps = Omit<ComponentPropsWithRef<"dl">, "children"> & {
  items: readonly { term: ReactNode; details: ReactNode }[];
};

/** Names with their values, like settings or specs. */
export function DescriptionList({ items, ...props }: DescriptionListProps) {
  return (
    <dl {...props}>
      {items.flatMap((item, i) => [<dt key={`term-${i}`}>{item.term}</dt>, <dd key={`details-${i}`}>{item.details}</dd>])}
    </dl>
  );
}

export type CardGridProps = ComponentPropsWithRef<"ul">;

/** Cards in as many equal columns as fit. Its children are Cards. */
export function CardGrid({ children, ...props }: CardGridProps) {
  return (
    <ul {...props}>
      {toItems(children).map(({ key, node }) => (
        <li key={key}>{node}</li>
      ))}
    </ul>
  );
}

export type CardProps = Omit<ComponentPropsWithRef<"article">, "title"> & {
  title: ReactNode;
  level?: HeadingLevel;
};

/** One self-contained piece of content, inside a CardGrid. */
export function Card({ title, level = 3, children, ...props }: CardProps) {
  const Heading = `h${level}` as const;
  return (
    <article {...props}>
      <Heading>{title}</Heading>
      {children}
    </article>
  );
}

export type CarouselProps = Omit<ComponentPropsWithRef<"ul">, "aria-label"> & {
  /** Names the set, like "Highlights". */
  label: string;
  /** Names each item, and its dot. */
  itemLabel?: (item: number, count: number) => string;
};

/** A row to swipe through. Each child is one item. */
export function Carousel({ label, itemLabel = (item, count) => `${item} of ${count}`, children, ...props }: CarouselProps) {
  const items = toItems(children);
  return (
    <ul aria-roledescription="carousel" aria-label={label} tabIndex={0} {...props}>
      {items.map(({ key, node }, i) => (
        <li key={key} aria-label={itemLabel(i + 1, items.length)}>
          {node}
        </li>
      ))}
    </ul>
  );
}

export type GalleryProps = CarouselProps;

/** A carousel on a stage: the item in the middle faces you. Each child is a <figure> or <article>. Needs `@neonanomaly/native/gallery.css`. */
export function Gallery(props: GalleryProps) {
  return <Carousel aria-roledescription="gallery carousel" {...props} />;
}

export type CompareProps = Omit<ComponentPropsWithRef<"figure">, "children"> & {
  /** The image on the start side. */
  before: ReactNode;
  /** The other image, the same size. */
  after: ReactNode;
  /** Says what moving the slider shows, like "Show more of the noon picture". */
  sliderLabel: string;
  caption?: ReactNode;
};

/** Two images in one frame, with a slider between them. Needs `@neonanomaly/native/compare.css`. */
export function Compare({ before, after, sliderLabel, caption, ...props }: CompareProps) {
  return (
    <figure {...props}>
      {before}
      {after}
      <input type="range" aria-label={sliderLabel} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export type TimelineProps = ComponentPropsWithRef<"ol">;

/** Events in order, joined by a line. Its children are TimelineItems. Needs `@neonanomaly/native/timeline.css`. */
export function Timeline(props: TimelineProps) {
  return <ol {...props} />;
}

export type TimelineItemProps = Omit<ComponentPropsWithRef<"li">, "title"> & {
  /** The time as people read it. */
  time: ReactNode;
  /** The same time for software, like "2026-12-25" or "09:30". */
  dateTime: string;
  title: ReactNode;
  level?: HeadingLevel;
  /** Fills in its dot: this is happening now. */
  current?: boolean;
};

export function TimelineItem({ time, dateTime, title, level = 3, current, children, ...props }: TimelineItemProps) {
  const Heading = `h${level}` as const;
  return (
    <li aria-current={current || undefined} {...props}>
      <time dateTime={dateTime}>{time}</time>
      <Heading>{title}</Heading>
      {children}
    </li>
  );
}

export type TreeItem = {
  label: ReactNode;
  /** What's inside. Without it, the item is a leaf. */
  items?: readonly TreeItem[];
  defaultOpen?: boolean;
};

export type TreeProps = Omit<ComponentPropsWithRef<"ul">, "children"> & { items: readonly TreeItem[] };

/** Nested lists that fold, like a file browser. Needs `@neonanomaly/native/tree.css`. */
export function Tree({ items, ...props }: TreeProps) {
  return (
    <ul {...props}>
      {items.map((item, i) => (
        <li key={i}>
          {item.items ? (
            <details open={item.defaultOpen}>
              <summary>{item.label}</summary>
              <Tree items={item.items} />
            </details>
          ) : (
            item.label
          )}
        </li>
      ))}
    </ul>
  );
}
