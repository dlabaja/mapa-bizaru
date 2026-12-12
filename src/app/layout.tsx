import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {Footer} from "@/compositions/footer/footer";
import {MainContent} from "@/compositions/main-content/main-content";
import {Header} from "@/compositions/header/header";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Mapa bizáru",
    description: "Sdílení míst, kde se psaly dějiny"
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="cs" className={`${geistSans.variable} ${geistMono.variable}`}>
        <body>
        <Header/>
        <MainContent>
            {children}
        </MainContent>
        <Footer/>
        </body>
        </html>
    );
}
