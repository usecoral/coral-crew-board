// One view in several blocks of the window. The layout gives each block its own `props`, and each block runs its
// own copy of this file: `cheers` below is one block's alone. The strip's buttons turn the stack beside the
// terminal and show or hide the block under the sidebar: the layout's own actions, by the nodes' ids.
import { stack, row, text, shape, spacer, button } from "coral/primitives";

const ink = "#DDEFE8", dim = "#7FA39A", mint = "#6FE3B4", ground = "#0E1C19";
const tone = { needsYou: "#F5B14C", working: "#619EFF", done: mint };
const words = { needsYou: "needs you", working: "working", done: "done" };
const label = (value) => text(value, { font: "mono", size: 11, weight: "medium", color: mint });
const count = (agents, status) => agents.filter(a => a.status === status).length;

export const state = { cheers: 0 };

export function onEvent(name, payload, state) {
  if (name === "cheer") return { cheers: state.cheers + 1 };
}

function wall(project, agents, state) {
  return stack({ gap: 10, padding: { x: 14, y: 16 }, fill: ground, grow: true, label: "Crew" },
    row({ gap: 8 }, label("CREW"), spacer(), text(agents.length + " on shift", { font: "mono", size: 10.5, color: dim })),
    agents.map(a => stack({ key: a.id, gap: 6, padding: 12, radius: 10, fill: "#FFFFFF0D", stroke: "#6FE3B424", strokeWidth: 1,
        label: a.name + ", " + (words[a.status] || a.status) },
      row({ gap: 8 },
        shape({ kind: "circle", fill: tone[a.status] || dim, width: 7, height: 7 }),
        text(a.name, { size: 13, weight: "semibold", color: ink }),
        spacer(),
        text(words[a.status] || a.status, { font: "mono", size: 10.5, color: tone[a.status] || dim })),
      text(a.title, { size: 12, color: dim }))),
    spacer(),
    row({ gap: 8 },
      text(state.cheers + " cheers from this block", { font: "mono", size: 10.5, color: dim }),
      spacer(),
      button("Cheer", { onPress: "cheer" })));
}

const turn = (child) => ({ action: "layout.select", args: { stack: "board", child } });

function header(project, agents) {
  return row({ gap: 10, padding: { x: 16, y: 8 }, fill: ground, grow: true, label: "Crew Board" },
    label("CREW BOARD"),
    text(project.name || "", { size: 12.5, color: ink }),
    spacer(),
    text(count(agents, "needsYou") + " need you", { font: "mono", size: 10.5, color: tone.needsYou }),
    button("Crew", { action: turn("wall") }),
    button("Done", { action: turn("shift") }),
    button("Today", { action: { action: "layout.toggle", args: { id: "today" } } }));
}

function shift(project, agents) {
  const done = agents.filter(a => a.status === "done");
  return stack({ gap: 12, padding: { x: 14, y: 16 }, fill: ground, grow: true, label: "Done" },
    row({ gap: 8 }, label("DONE"), spacer(), text(done.length + " finished", { font: "mono", size: 10.5, color: dim })),
    done.map(a => stack({ key: a.id, gap: 2, label: a.name + ", " + a.title },
      text(a.name, { size: 13, weight: "semibold", color: ink }),
      text(a.title, { size: 12, color: dim }))),
    spacer());
}

function today(project, agents) {
  const line = (name, value, color) => row({ key: name, gap: 8 },
    text(name, { size: 12.5, color: dim }), spacer(), text(String(value), { font: "mono", size: 12, color: color || ink }));
  return stack({ gap: 9, padding: 14, fill: ground, grow: true, label: "Today" },
    label("TODAY"),
    line("Done", count(agents, "done")),
    line("Waiting on you", count(agents, "needsYou"), tone.needsYou),
    line("Working", count(agents, "working")),
    // Takes what is left, so the ground reaches the block's foot.
    spacer());
}

// A row in the middle of its block's height: a row is as tall as what it holds, so a stack with a spacer on
// either side carries it.
const centered = (props, line) => stack({ ...props, grow: true }, spacer(), line, spacer());

// Along the window's top, in a look that draws its own bar: the window buttons are over its first points, so it
// starts clear of them. With `ground` it is the whole strip, and says the project and the counts too.
function title(project, agents, props) {
  return centered({ fill: props.ground ? ground : undefined, label: "Crew Board" },
    row({ gap: 10, padding: { x: 14 }, align: "center" },
      row({ width: 62 }),
      label("CREW BOARD"),
      text(props.ground ? project.name || "" : agents.length + " on shift", { size: 12.5, color: ink, lines: 1 }),
      spacer(),
      props.ground && text(count(agents, "needsYou") + " need you", { font: "mono", size: 10.5, color: tone.needsYou }),
      props.ground && text(count(agents, "working") + " working", { font: "mono", size: 10.5, color: dim })));
}

// The strip over the terminal with no buttons: for a layout that has no stack to turn.
function head(project, agents) {
  return row({ gap: 10, padding: { x: 16, y: 8 }, fill: ground, grow: true, label: "Crew Board" },
    label("CREW BOARD"),
    text(project.name || "", { size: 12.5, color: ink, lines: 1 }),
    spacer(),
    text(count(agents, "needsYou") + " need you", { font: "mono", size: 10.5, color: tone.needsYou }),
    text(count(agents, "working") + " working", { font: "mono", size: 10.5, color: dim }));
}

// One line of words for a thin strip along the window's bottom.
function status(project, agents) {
  return centered({ label: "Crew status" },
    row({ gap: 8, padding: { x: 4 }, align: "center" },
      text(count(agents, "done") + " done · " + count(agents, "working") + " working", { font: "mono", size: 10.5, color: dim, lines: 1 }),
      spacer()));
}

export function view({ project, agents, props, state }) {
  if (props.role === "title") return title(project, agents, props);
  if (props.role === "head") return head(project, agents);
  if (props.role === "status") return status(project, agents);
  if (props.role === "header") return header(project, agents);
  if (props.role === "today") return today(project, agents);
  if (props.role === "shift") return shift(project, agents);
  return wall(project, agents, state);
}
