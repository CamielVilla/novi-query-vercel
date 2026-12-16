import type {Metadata} from "next";
import "./globals.css";
import Providers from "@/app/providers";

export const metadata: Metadata = {
    title: "Ideeënbord",
    description: "Ideeën voor de opleiding, en stemmen op wat je het beste vindt",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="nl">
        <body>
        <Providers>{children}
        </Providers>
        </body>
        </html>
    );
}
