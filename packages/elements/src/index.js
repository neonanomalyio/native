/**
 * @neonanomaly/native-elements: small scripts for the patterns HTML can't do
 * on its own yet. Each one wraps markup that already works without it, so the
 * page stays usable before the script loads or if it never does.
 *
 * Importing this file defines every element. Import one file to get just that one.
 */
import { NativeCombobox } from "./combobox.js";
import { NativeMenu } from "./menu.js";

export { NativeCombobox, NativeMenu };

if (!customElements.get("native-combobox")) customElements.define("native-combobox", NativeCombobox);
if (!customElements.get("native-menu")) customElements.define("native-menu", NativeMenu);
