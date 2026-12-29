// Marks words and lists that the owner can change in the admin's live preview, and applies their alignment.
import { previewing } from "../lib/previewMode.js";
import { canAlignText } from "./rules.js";

// props for one piece of text: <h3 {...words(align, "plans:essential", "name")}>
export function words(align, item, field) {
  const key = `${item.startsWith("texts") ? "texts" : item}.${field.split(".")[0]}`;
  const side = align[key];
  return {
    "data-edit": field,
    "data-align": key,
    style: side && {
      display: field === "buyNote" ? "block" : undefined,
      textAlign: side, justifyContent: side,
      marginLeft: side === "left" ? 0 : "auto", marginRight: side === "right" ? 0 : "auto",
    },
  };
}
export const heading = (content, field) => ({
  "data-sm": `texts:${field}`,
  ...(canAlignText(field) ? words(content.align, "texts", field) : { "data-edit": field }),
});
export const draggable = (group, id) => ({ "data-drag": group, "data-id": id });

// "+ Add" buttons exist only in the preview, never on the real website
export const AddHere = ({ group, children }) => (previewing ? <span className="sm-add" role="button" data-add={group}>+ {children}</span> : null);
// a real <button> swallows the space key while typing in it, so the preview uses a plain element
export const ButtonTag = previewing ? "div" : "button";
