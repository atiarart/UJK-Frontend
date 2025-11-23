export default function Footer() {
  return (
    <footer className="bg-primary text-center text-light py-1 fixed-bottom">
      <span>
        © {new Date().getFullYear()} All Right Reserved.
      </span>
    </footer>
  );
}
