// Footer component — shown at the bottom of every page that uses it
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© {year} MyApp. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#1a1a2e",
    color: "rgba(255,255,255,0.5)",
    textAlign: "center" as const,
    padding: "20px",
    fontSize: "0.85rem",
  } as React.CSSProperties,

  text: {
    margin: 0,
  } as React.CSSProperties,
};
