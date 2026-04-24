import Navbar from "@/feature/landing/components/Navbar";
import Footer from "@/feature/landing/components/Footer";
import { BookingProvider } from "@/feature/landing/context/BookingContext";
import BookingModal from "@/feature/landing/components/BookingModal";

export default function LandingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <BookingProvider>
            <Navbar />
            <main className="flex-1 pt-[100px]">
                {children}
            </main>
            <Footer />
            <BookingModal />
        </BookingProvider>
    );
}