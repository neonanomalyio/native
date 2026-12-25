// The page browser.test.mjs drives. esbuild bundles it.
import { createElement as h, useState } from "react";
import { createRoot } from "react-dom/client";
import * as N from "../dist/index.js";

const log = (...entry) => (window.log ??= []).push(entry.join(" "));

function Controlled() {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  return h(
    N.Dialog,
    { id: "controlled", open, onOpenChange: (next) => (log("controlled", next), locked || setOpen(next)) },
    h(N.Button, { onClick: () => setOpen(true) }, "Open from state"),
    h(N.DialogContent, { title: "Controlled" }, h(N.Button, { onClick: () => setLocked(!locked) }, "Lock"), h(N.DialogClose, null, "Close it")),
  );
}

function Form() {
  const [errors, setErrors] = useState([]);
  const [attempt, setAttempt] = useState(0);
  const [text, setText] = useState("");
  const action = async () => {
    await new Promise((done) => setTimeout(done, 300));
    log("action");
    setErrors([{ id: "email", message: "Enter an email." }]);
    setAttempt((n) => n + 1);
  };
  return h(
    "form",
    { action },
    h(N.ErrorSummary, { errors: [...errors], attempt }),
    h(N.TextField, { id: "email", label: "Email", error: errors[0]?.message, value: text, onChange: (e) => setText(e.target.value) }),
    h(N.SubmitButton, { pendingLabel: "Saving…" }, "Save"),
  );
}

createRoot(document.getElementById("root")).render(
  h(
    "main",
    null,
    h(N.Dialog, { id: "confirm", onOpenChange: (open) => log("confirm", open) }, h(N.DialogTrigger, null, "Delete…"), h(N.AlertDialogContent, { title: "Delete it?", confirmLabel: "Delete project", onConfirm: () => log("deleted") })),
    h(Controlled),
    h(N.Drawer, { label: "Main", id: "drawer" }, h(N.DialogTrigger, null, "Site menu"), h(N.DialogContent, { title: "Site" }, h("a", { href: "#x", onClick: (e) => e.preventDefault() }, "Pricing"), h(N.DialogClose, null, "Close menu"))),
    h(N.Menu, { id: "menu", onOpenChange: (open) => log("menu", open) }, h(N.MenuTrigger, null, "More"), h(N.MenuContent, null, h(N.Button, { onClick: () => log("renamed") }, "Rename"))),
    h(N.Tooltip, { content: "Saves a copy" }, h(N.Button, null, "Hint me")),
    h(N.Tabs, { defaultValue: "one", onValueChange: (value) => log("tab", value) }, h(N.TabList, { label: "Plan" }, h(N.Tab, { value: "one" }, "One"), h(N.Tab, { value: "two", disabled: true }, "Two"), h(N.Tab, { value: "three" }, "Three")), ["one", "two", "three"].map((v) => h(N.TabPanel, { key: v, value: v }, `Panel ${v}`))),
    h(N.Checkbox, { label: "Some", indeterminate: true }),
    h(N.ToggleButton, { onPressedChange: (on) => log("bold", on) }, "Bold"),
    h(N.Button, { onClick: () => N.toast("Changes saved.", { action: { label: "Undo", onClick: () => log("undone") } }) }, "Toast"),
    h(N.Button, { onClick: () => N.toast("Second.") }, "Toast 2"),
    h(Form),
    h(N.Toaster),
  ),
);
