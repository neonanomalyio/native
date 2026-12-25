"use client";

import { createContext, useContext, useId, type ComponentPropsWithRef, type MouseEvent, type ReactNode } from "react";
import { Button, IconButton, type ButtonProps } from "./button.js";
import { useMergedRef } from "./use-merged-ref.js";
import { useOpen, type OpenProps } from "./use-open.js";

type ClosedBy = "any" | "closerequest" | "none";
const DialogContext = createContext<(OpenProps & { id: string; closedBy?: ClosedBy }) | null>(null);

function useDialog(name: string) {
  const dialog = useContext(DialogContext);
  if (!dialog) throw new Error(`<${name}> must be inside a <Dialog>.`);
  return dialog;
}

const dialogState = {
  isOpen: (el: HTMLDialogElement) => el.open,
  setOpen: (el: HTMLDialogElement, open: boolean) => (open ? el.showModal() : el.close()),
  // The toggle event is newer than <dialog>, so watch the attribute itself.
  watch(el: HTMLDialogElement, changed: () => void) {
    const observer = new MutationObserver(changed);
    observer.observe(el, { attributeFilter: ["open"] });
    return () => observer.disconnect();
  },
};

/** Browsers with invoker commands open and close the dialog themselves, even before React loads. This is for the rest. */
function runCommand(event: MouseEvent, id: string, open: boolean) {
  if (event.defaultPrevented || "commandForElement" in HTMLButtonElement.prototype) return;
  const el = document.getElementById(id);
  if (el instanceof HTMLDialogElement && el.open !== open) dialogState.setOpen(el, open);
}

export type DialogProps = OpenProps & {
  children: ReactNode;
  /** The dialog's id, if something outside needs it. */
  id?: string;
};

/** Holds a DialogTrigger and a DialogContent. It adds no element of its own. */
export function Dialog({ children, id, ...open }: DialogProps) {
  const ownId = useId();
  return <DialogContext value={{ id: id ?? ownId, ...open }}>{children}</DialogContext>;
}

/** The button that opens the dialog. */
export function DialogTrigger({ onClick, ...props }: ButtonProps) {
  const { id } = useDialog("DialogTrigger");
  return (
    <Button
      commandfor={id}
      command="show-modal"
      onClick={(event) => {
        onClick?.(event);
        runCommand(event, id, true);
      }}
      {...props}
    />
  );
}

/** A button that closes the dialog it's in. */
export function DialogClose({ onClick, ...props }: ButtonProps) {
  const { id } = useDialog("DialogClose");
  return (
    <Button
      commandfor={id}
      command="close"
      onClick={(event) => {
        onClick?.(event);
        runCommand(event, id, false);
      }}
      {...props}
    />
  );
}

type SurfaceProps = Omit<ComponentPropsWithRef<"dialog">, "open" | "title" | "closedby" | "id"> & {
  /**
   * What closes it besides its buttons. "any" adds a click outside to Escape. Don't use it on a
   * dialog with fields, because one stray click would lose what was typed.
   */
  closedBy?: ClosedBy;
};

function Surface({ closedBy, ref, onClick, ...props }: SurfaceProps) {
  const { id, closedBy: usual, ...open } = useDialog("DialogContent");
  const [dialog, attach] = useMergedRef(ref);
  useOpen(dialog, open, dialogState);
  return (
    <dialog
      ref={attach}
      id={id}
      closedby={closedBy ?? usual}
      onClick={(event) => {
        onClick?.(event);
        // A router's link changes the page without a reload, which would leave the dialog open on top of it.
        if (leavesPage(event)) event.currentTarget.close();
      }}
      {...props}
    />
  );
}

function leavesPage(event: MouseEvent) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  return Boolean(link) && (!link!.target || link!.target === "_self") && !link!.hasAttribute("download");
}

export type DialogContentProps = SurfaceProps & {
  /** The heading, which also names the dialog for screen readers. */
  title: ReactNode;
  /** A sentence under the title, read out when the dialog opens. */
  description?: ReactNode;
};

/** The dialog itself. Give it a visible way to close, like a DialogClose in a <footer>. */
export function DialogContent({ title, description, children, ...props }: DialogContentProps) {
  const { id } = useDialog("DialogContent");
  return (
    <Surface aria-labelledby={`${id}-title`} aria-describedby={description ? `${id}-description` : undefined} {...props}>
      <h2 id={`${id}-title`}>{title}</h2>
      {description && <p id={`${id}-description`}>{description}</p>}
      {children}
    </Surface>
  );
}

export type AlertDialogContentProps = Omit<DialogContentProps, "role" | "title"> & {
  /** The question, like "Delete this project?". */
  title: ReactNode;
  /** The button that goes ahead. Name what it does, like "Delete project". */
  confirmLabel: ReactNode;
  cancelLabel?: ReactNode;
  /** Called when someone goes ahead. The dialog closes by itself. */
  onConfirm?: () => void;
};

/** Asks before something that can't be undone. Put it in a Dialog, in place of DialogContent. */
export function AlertDialogContent({ confirmLabel, cancelLabel = "Cancel", onConfirm, children, ...props }: AlertDialogContentProps) {
  return (
    <DialogContent role="alertdialog" {...props}>
      {children}
      <form method="dialog" onSubmit={() => onConfirm?.()}>
        <footer>
          <DialogClose>{cancelLabel}</DialogClose>
          <Button type="submit" value="confirm">
            {confirmLabel}
          </Button>
        </footer>
      </form>
    </DialogContent>
  );
}

export type DrawerProps = DialogProps &
  (
    | {
        /** Names the navigation, like "Main". */
        label: string;
        as?: "nav";
      }
    | {
        label?: never;
        /** "header" is for page tools, like filters. */
        as: "header";
      }
  );

/**
 * A dialog that slides in from the side. Use DialogTrigger and DialogContent inside it.
 * A click outside closes one that holds navigation.
 */
export function Drawer({ label, as: Place = "nav", children, id, ...open }: DrawerProps) {
  const ownId = useId();
  return (
    <Place aria-label={label}>
      <DialogContext value={{ id: id ?? ownId, closedBy: Place === "nav" ? "any" : undefined, ...open }}>{children}</DialogContext>
    </Place>
  );
}

export type LightboxProps = OpenProps & {
  /** The small image. Its alt says what the button does, like "Open photo: Red desert". */
  thumbnail: ReactNode;
  /** The large image. Its alt says what it shows. */
  image: ReactNode;
  /** Shown under the large image. It also names the dialog. */
  caption: ReactNode;
  closeLabel?: string;
};

/** A thumbnail that opens a large picture. Needs `@neonanomaly/native/lightbox.css`. */
export function Lightbox({ thumbnail, image, caption, closeLabel = "Close", ...open }: LightboxProps) {
  const id = useId();
  return (
    <Dialog id={id} {...open}>
      <DialogTrigger>{thumbnail}</DialogTrigger>
      <Surface closedBy="any" aria-labelledby={`${id}-title`}>
        <figure>
          {image}
          <figcaption id={`${id}-title`}>{caption}</figcaption>
        </figure>
        <form method="dialog">
          <IconButton type="submit" label={closeLabel}>
            <CloseIcon />
          </IconButton>
        </form>
      </Surface>
    </Dialog>
  );
}

/** Phosphor's X (MIT). */
export function CloseIcon(props: ComponentPropsWithRef<"svg">) {
  return (
    <svg viewBox="0 0 256 256" {...props}>
      <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
    </svg>
  );
}
