import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#f5f7fa" }}>
      <Navbar />
      <main style={styles.main}>
        <div style={styles.card}>
          <h1 style={styles.title}>Welcome to My Next.js App 🚀</h1>
          <p style={styles.paragraph}>
            This is a clean Next.js project built with the App Router.
            The project is organized professionally with a clear folder structure
            ready to be extended with components, pages, and more.
          </p>
          <div style={styles.badge}>App Router · Next.js 15</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

const styles = {
  main: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  } as React.CSSProperties,

  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "48px 40px",
    maxWidth: "540px",
    width: "100%",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.08)",
    textAlign: "center" as const,
  } as React.CSSProperties,

  title: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#1a1a2e",
    marginBottom: "16px",
  } as React.CSSProperties,

  paragraph: {
    fontSize: "1rem",
    color: "#555",
    lineHeight: "1.7",
    marginBottom: "28px",
  } as React.CSSProperties,

  badge: {
    display: "inline-block",
    backgroundColor: "#1a1a2e",
    color: "#fff",
    fontSize: "0.8rem",
    fontWeight: 600,
    padding: "6px 18px",
    borderRadius: "50px",
    letterSpacing: "0.5px",
  } as React.CSSProperties,
};
