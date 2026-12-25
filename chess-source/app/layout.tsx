import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={
 title:"Limitless Chess",
 description:"Practise chess tactics with legal moves, immediate feedback and evidence-based review."
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
 return <html lang="en"><body>{children}</body></html>;
}
