import Image from "next/image";
import Link from "next/link";
import logo from '../public/logo.png';

export default function Home() {
  return (
    <main className="d-flex mt-auto mb-auto fade-in">
      <div className="container text-center py-5">
        <div className="d-flex justify-content-center mb-4">
          <Image src={logo} alt="Freeware for Libraries logo" />
        </div>
        <h1 className="display-3 text-teal-mid fw-bolder mb-3">
          Empowering libraries through technology
        </h1>
        <p className="fs-5 text-teal-mid mx-auto" style={{ maxWidth: '720px' }}>
          At Freeware for Libraries, we believe that access to valuable applications should not be
          limited by financial constraints. Our mission is to share essential software with libraries
          of all sizes, providing them with the tools they need to enhance their services and support
          their communities.
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap mt-4">
          <Link href="/digital-resources/library-management" className="btn bg-teal-mid text-white shadow hvr-grow">
            Explore Resources
          </Link>
          <Link href="/about" className="btn btn-outline-secondary hvr-grow">
            About Us
          </Link>
        </div>
      </div>
    </main>
  );
}
