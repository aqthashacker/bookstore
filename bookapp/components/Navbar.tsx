import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        padding: "1rem",
        backgroundColor: "#000", // black background
        color: "#fff",           // white text
        display: "flex",
        alignItems: "center",
      }}
    >
      <Link href="/" style={{ marginRight: "1rem", color: "#fff", textDecoration: "none" }}>
        Home
      </Link>
   {
  /* <Link href="/books" style={{ color: "#fff", textDecoration: "none" }}>
        Books
      </Link> */
}
        <Link href="/addbook" style={{ marginRight: "1rem", color: "#fff", textDecoration: "none" }}>
        Add book
      </Link>
    </nav>
  );
}
