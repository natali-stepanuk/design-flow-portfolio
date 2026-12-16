import { getDictionary, type Locale } from "@/i18n";
import type { StampOption } from "../StampPicker/StampPicker";
import kamianets from "../../assets/stamps/kamianets.webp";
import mallows from "../../assets/stamps/mallows.webp";
import sich from "../../assets/stamps/sich.webp";
import sophia from "../../assets/stamps/sophia.webp";

/* Авторська колекція «Україна крізь час»: готові ілюстрації з теки images, фон вирізано,
   зубчасті краї збережено (docs/contact.md, «Марки»). */
const stamps = [
  { id: "kamianets", src: kamianets },
  { id: "sophia", src: sophia },
  { id: "sich", src: sich },
  { id: "mallows", src: mallows },
] as const;

export const getContactStamps = (locale: Locale): StampOption[] =>
  stamps.map(({ id, src }) => ({ id, src, title: getDictionary(locale).stamps.names[id] }));

export const CONTACT_STAMPS = getContactStamps("uk");
