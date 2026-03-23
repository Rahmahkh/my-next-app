// AboutSection component — displays the main content of the About page
export default function AboutSection() {
  return (
    <section style={styles.section}>

      <h2 style={styles.heading}>Who We Are</h2>
      <p style={styles.text}>
        We are a team of passionate developers building modern web applications
        using the latest technologies like Next.js and the App Router.
      </p>

      <div style={styles.cardsRow}>
        <Card icon="🎯" title="Our Mission" text="Deliver clean, fast, and accessible web experiences." />
        <Card icon="💡" title="Our Vision"  text="Make web development simple and enjoyable for everyone." />
        <Card icon="🤝" title="Our Values" text="Transparency, quality, and continuous learning." />
      </div>

    </section>
  );
}

// Small card used inside AboutSection
function Card({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardText}>{text}</p>
    </div>
  );
}

const styles = {
  section: {
    maxWidth: "860px",
    margin: "0 auto",
    padding: "60px 24px",
    textAlign: "center" as const,
  } as React.CSSProperties,

  heading: {
    fontSize: "2rem",
    fontWeight: 800,
    color: "#1a1a2e",
    marginBottom: "16px",
  } as React.CSSProperties,

  text: {
    fontSize: "1rem",
    color: "#555",
    lineHeight: "1.7",
    maxWidth: "580px",
    margin: "0 auto 48px",
  } as React.CSSProperties,

  cardsRow: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap" as const,
    justifyContent: "center",
  } as React.CSSProperties,

  card: {
    backgroundColor: "#fff",
    borderRadius: "14px",
    padding: "28px 24px",
    width: "220px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
    textAlign: "center" as const,
  } as React.CSSProperties,

  icon: {
    fontSize: "2rem",
    marginBottom: "12px",
  } as React.CSSProperties,

  cardTitle: {
    fontSize: "1rem",
    fontWeight: 700,
    color: "#1a1a2e",
    marginBottom: "8px",
  } as React.CSSProperties,

  cardText: {
    fontSize: "0.85rem",
    color: "#777",
    lineHeight: "1.5",
  } as React.CSSProperties,
};
