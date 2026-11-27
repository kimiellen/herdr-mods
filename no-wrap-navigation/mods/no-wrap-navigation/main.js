import { View, div } from "gpui-kit";
import { checking, nextCommand, run, spaces } from "herdr";

function target(list, delta) {
  const index = list.findIndex((item) => item.active);
  if (index < 0) return null;
  return list[index + delta] ?? null;
}

function moveSpace(delta) {
  const space = target(spaces(), delta);
  if (space) run("space.select", { id: space.id });
}

function moveTab(delta) {
  const space = spaces().find((s) => s.active);
  if (!space) return;
  const tabs = space.tabs.filter((t) => !t.settled);
  const tab = target(tabs, delta);
  if (tab) run("tab.select", { id: tab.id });
}

function goFirst() {
  const space = spaces()[0];
  if (!space) return;
  run("space.select", { id: space.id });
  const tab = space.tabs.filter((t) => !t.settled)[0];
  if (tab) run("tab.select", { id: tab.id });
}

export default class NoWrapNavigation extends View {
  init(_props, cx) {
    if (checking()) return;
    cx.spawn(async () => {
      for (;;) {
        const command = await nextCommand();
        if (command === "space-prev") moveSpace(-1);
        else if (command === "space-next") moveSpace(1);
        else if (command === "tab-prev") moveTab(-1);
        else if (command === "tab-next") moveTab(1);
        else if (command === "first") goFirst();
      }
    });
  }

  render() {
    return div();
  }
}
