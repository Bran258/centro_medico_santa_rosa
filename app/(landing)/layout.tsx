import Navbar from "@/feature/landing/components/Navbar";
import Footer from "@/feature/landing/components/Footer";

export default function LandingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            <main className="flex-1 pt-[100px]">
                {children}
            </main>
            <Footer />
        </>
    );
}