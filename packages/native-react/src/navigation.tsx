import { useId, type ComponentPropsWithRef, type ElementType, type ReactNode } from "react";
import { Button } from "./button.js";
import { toItems } from "./shared.js";

type NavProps = Omit<ComponentPropsWithRef<"nav">, "aria-label">;

export type SkipLinkProps = ComponentPropsWithRef<"a">;

/** Lets keyboard users jump past the header. Put it first in <body>, and give <main> id="content". */
export function SkipLink({ href = "#content", children = "Skip to content", ...props }: SkipLinkProps) {
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

export type BreadcrumbsProps = NavProps & { label?: string };

/** Where the page sits. Its children are links, from the top down. Put aria-current="page" on the last. */
export function Breadcrumbs({ label = "Breadcrumb", children, ...props }: BreadcrumbsProps) {
  return (
    <nav aria-label={label} {...props}>
      <ol>
        {toItems(children).map(({ key, node }) => (
          <li key={key}>{node}</li>
        ))}
      </ol>
    </nav>
  );
}

export type PaginationProps = Omit<NavProps, "children"> & {
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  count: number;
  /** The address of a page. */
  href: (page: number) => string;
  /** Your router's link, like next/link. */
  linkAs?: ElementType;
  label?: string;
  previousLabel?: ReactNode;
  nextLabel?: ReactNode;
};

/** Links to the pages of a long list. It shows the first, the last and the ones around the current page. */
export function Pagination({
  page,
  count,
  href,
  linkAs: Link = "a",
  label = "Pagination",
  previousLabel = "Previous",
  nextLabel = "Next",
  ...props
}: PaginationProps) {
  const near = Array.from({ length: count }, (_, i) => i + 1).filter((n) => n === 1 || n === count || Math.abs(n - page) <= 1);
  return (
    <nav aria-label={label} {...props}>
      <ul>
        {page > 1 && (
          <li>
            <Link href={href(page - 1)} rel="prev">
              {previousLabel}
            </Link>
          </li>
        )}
        {near.flatMap((n, i) => {
          const before = near[i - 1] ?? 0;
          // A gap of one page is that page, not dots.
          const between = n - before === 2 ? [n - 1] : [];
          return [
            n - before > 2 && <li key={`gap-${n}`}>…</li>,
            ...[...between, n].map((to) => (
              <li key={to}>
                <Link href={href(to)} aria-current={to === page ? "page" : undefined}>
                  {to}
                </Link>
              </li>
            )),
          ];
        })}
        {page < count && (
          <li>
            <Link href={href(page + 1)} rel="next">
              {nextLabel}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export type StepsProps = NavProps & {
  /** Names the process, like "Checkout progress". */
  label: string;
  /** The step people are on, from 1. The ones before it are marked done. */
  current: number;
};

/** Progress through a set of steps. Each child is one step: text, or a link to it. */
export function Steps({ label, current, children, ...props }: StepsProps) {
  return (
    <nav aria-label={label} {...props}>
      <ol>
        {toItems(children).map(({ key, node }, i) => (
          <li key={key} aria-current={i + 1 === current ? "step" : undefined}>
            {node}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export type ContentsProps = Omit<NavProps, "children"> & {
  label?: string;
  /** The sections to link to: each heading's id and text. */
  links: readonly { id: string; label: ReactNode }[];
};

/** Links to the page's sections, marking the one in view. Needs `@neonanomaly/native/contents.css`, and an <aside> around it. */
export function Contents({ label = "On this page", links, ...props }: ContentsProps) {
  return (
    <nav aria-label={label} {...props}>
      <ul>
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export type SearchFormProps = Omit<ComponentPropsWithRef<"form">, "children"> & {
  /** The field's label, like "Search the docs". */
  label: ReactNode;
  /** The name the search is sent under. */
  name?: string;
  defaultValue?: string;
  buttonLabel?: ReactNode;
};

/** A search field and its button, which people can jump to with a screen reader. */
export function SearchForm({ label, name = "q", defaultValue, buttonLabel = "Search", ...props }: SearchFormProps) {
  const id = useId();
  return (
    <search>
      <form {...props}>
        <div>
          <label htmlFor={id}>{label}</label>
          <input id={id} name={name} type="search" enterKeyHint="search" defaultValue={defaultValue} />
        </div>
        <Button type="submit">{buttonLabel}</Button>
      </form>
    </search>
  );
}

export type ToolbarProps = Omit<ComponentPropsWithRef<"menu">, "aria-label"> & {
  /** Names the set of commands, like "Formatting". */
  label: string;
};

/** A row of related buttons. Add an <hr /> to divide them. Tab moves through them. */
export function Toolbar({ label, children, ...props }: ToolbarProps) {
  return (
    <menu aria-label={label} {...props}>
      {toItems(children).map(({ key, node }) => (
        <li key={key}>{node}</li>
      ))}
    </menu>
  );
}
