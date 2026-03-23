import Link from "next/link";

// Navbar component — shown at the top of every page that uses it
export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>MyApp</div>
      <div style={styles.links}>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/about" style={styles.link}>About</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    backgroundColor: "#1a1a2e",
    color: "#fff",
  } as React.CSSProperties,

  brand: {
    fontSize: "1.3rem",
    fontWeight: 800,
    color: "#e94560",
    letterSpacing: "1px",
  } as React.CSSProperties,

  links: {
    display: "flex",
    gap: "24px",
  } as React.CSSProperties,

  link: {
    color: "rgba(255,255,255,0.75)",
    textDecoration: "none",
    fontSize: "0.95rem",
    fontWeight: 500,
    transition: "color 0.2s",
  } as React.CSSProperties,
};
