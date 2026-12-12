import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <h1 className="text-6xl font-medium">404</h1>
      <p className="mt-4 mb-8 text-lg">Halaman tidak ditemukan.</p>
      <Link to="/" className="btn-primary">Kembali ke beranda</Link>
    </section>
  );
}
