import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

// This file is the /about route
// Next.js App Router automatically maps src/app/about/page.tsx → /about
export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#f5f7fa" }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}
