import Image from "next/image";
import Link from "next/link";
import logo from '../public/logo.png';

export default function Home() {
  return (
    <main className="fade-in">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container text-center py-2">
          <div className="d-flex justify-content-center mb-4">
            <Image
              src={logo}
              alt="Freeware for Libraries logo"
              className="hero-logo"
            />
          </div>
          <h1 className="display-3 fw-bolder text-teal-dark mb-3">
            Empowering libraries through <span className="text-teal-mid">technology</span>
          </h1>
          <p className="fs-5 text-teal-dark mx-auto mb-5 hero-subtitle">
            At Freeware for Libraries, we believe that access to valuable applications should not be
            limited by financial constraints. Our mission is to share essential software with libraries
            of all sizes, providing them with the tools they need to enhance their services and support
            their communities.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link href="/digital-resources/library-management" className="btn btn-teal-primary btn-lg hvr-grow">
              Explore Resources
            </Link>
            <Link href="/about" className="btn btn-teal-outline btn-lg hvr-grow">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <h2 className="text-center fw-bolder text-teal-mid mb-2">What We Offer</h2>
          <p className="text-center text-teal-dark mb-5 fs-5">
            Everything libraries need to thrive in the digital age — completely free.
          </p>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="feature-card h-100">
                <div className="feature-icon-wrap">📚</div>
                <h3 className="fw-bold text-teal-mid">Digital Resources</h3>
                <p className="text-teal-dark flex-grow-1">
                  Discover open-source tools for library management, patron computing, makerspaces,
                  IT infrastructure, and more.
                </p>
                <Link href="/digital-resources/library-management" className="btn-teal-sm hvr-grow mt-auto">
                  Browse Tools
                </Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card h-100">
                <div className="feature-icon-wrap">🏛️</div>
                <h3 className="fw-bold text-teal-mid">Community Resources</h3>
                <p className="text-teal-dark flex-grow-1">
                  Access guides on professional development, budgeting, grants, accessibility,
                  security, and library organizations.
                </p>
                <Link href="/community-resources/professional-development" className="btn-teal-sm hvr-grow mt-auto">
                  Explore Community
                </Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="feature-card h-100">
                <div className="feature-icon-wrap">🔄</div>
                <h3 className="fw-bold text-teal-mid">Alternatives Guide</h3>
                <p className="text-teal-dark flex-grow-1">
                  Find free replacements for popular paid software. Detailed comparisons and
                  migration tips for every budget.
                </p>
                <Link href="/alternatives" className="btn-teal-sm hvr-grow mt-auto">
                  View Alternatives
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <div className="stat-number">28+</div>
                <div className="stat-label">Resource Pages</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <div className="stat-number">12</div>
                <div className="stat-label">Digital Tool Categories</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <div className="stat-number">16</div>
                <div className="stat-label">Community Guides</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Free to Access</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container text-center py-2">
          <h2 className="fw-bolder text-teal-light mb-3">Ready to find free tools for your library?</h2>
          <p className="text-teal-light fs-5 mb-4">
            Browse our curated collection of open-source and freeware applications.
          </p>
          <Link href="/alternatives" className="btn btn-light btn-lg hvr-grow fw-bold text-teal-mid">
            View All Alternatives
          </Link>
        </div>
      </section>

    </main>
  );
}
