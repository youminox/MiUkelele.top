export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/miukelele-chat";

export const OPEN_CHAT_EVENT = "miukelele-open-chat";
export const TOOL_TAB_EVENT = "miukelele-tool-tab";

export type UkuleleToolTab = "recomendador" | "afinador" | "acordes";

export function openChatWithPrompt(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToTool(tab: UkuleleToolTab = "recomendador") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOOL_TAB_EVENT, { detail: { tab } }));
  const el = document.getElementById("herramientas") || document.getElementById("recomendador");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = `/${tab}/`;
  }
}
