import { Golos_Text } from "next/font/google";

// Golos Text — єдиний шрифт сайту (Warm Pearl Glass): змінна CSS --font-golos,
// токени --font-body, --font-heading і --font-pearl у globals.css. Підтримує українську кирилицю.
export const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-golos",
});
