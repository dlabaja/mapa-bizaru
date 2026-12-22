import type {Metadata} from "next";
import {Patrick_Hand} from "next/font/google";
import "./globals.scss";
import {Footer} from "@/compositions/footer/footer";
import {MainContent} from "@/compositions/main-content/main-content";
import {Header} from "@/compositions/header/header";
import {ContainerProvider} from "@/providers/container-provider";
import {Portals} from "@/compositions/portals/portals";

const patrickHand = Patrick_Hand({
    subsets: ["latin", "latin-ext"],
    weight: ["400"]
});
export const metadata: Metadata = {
    title: "Mapa bizáru",
    description: "Sdílení míst, kde se psaly dějiny",
    manifest: "/site.webmanifest"
};

export default async function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="cs" className={patrickHand.className}>
        <body>
        <ContainerProvider>
            <Header/>
            <MainContent>
                {children}
            </MainContent>
            <Footer/>
            <Portals/>
        </ContainerProvider>
        </body>
        </html>
    );
}
