import "./style.css";
export const metadata = {
  title: "Fieldnote — Early access",
  description: "A quiet place to collect ideas. Join the Fieldnote waitlist.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
