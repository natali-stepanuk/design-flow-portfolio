import type { StampOption } from "../StampPicker/StampPicker";
import kamianets from "../../assets/stamps/kamianets.webp";
import mallows from "../../assets/stamps/mallows.webp";
import sich from "../../assets/stamps/sich.webp";
import sophia from "../../assets/stamps/sophia.webp";

/* Авторська колекція «Україна крізь час»: готові ілюстрації з теки images, фон вирізано,
   зубчасті краї збережено (docs/contact.md, «Марки»). */
export const CONTACT_STAMPS: StampOption[] = [
  { id: "kamianets", title: "Кам’янець-Подільська фортеця", src: kamianets },
  { id: "sophia", title: "Софія Київська", src: sophia },
  { id: "sich", title: "Запорозька Січ", src: sich },
  { id: "mallows", title: "Мальви — краса рідної землі", src: mallows },
];
