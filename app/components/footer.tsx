import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="footer-modern mt-auto">
      <div className="container py-5">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-lg-4">
            <h5 className="fw-bolder text-teal-light mb-3">🏛️ Freeware for Libraries</h5>
            <p className="text-cream-light footer-description">
              Empowering libraries through open-source technology. We believe access to valuable
              software should not be limited by financial constraints.
            </p>
          </div>

          {/* Navigation */}
          <div className="col-lg-2 col-6">
            <h6 className="fw-bold text-cream-dark mb-3 text-uppercase footer-col-header">Navigation</h6>
            <ul className="list-unstyled footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-lg-3 col-6">
            <h6 className="fw-bold text-cream-dark mb-3 text-uppercase footer-col-header">Resources</h6>
            <ul className="list-unstyled footer-links">
              <li><Link href="/digital-resources/library-management">Library Management</Link></li>
              <li><Link href="/digital-resources/pc-management">PC Management</Link></li>
              <li><Link href="/community-resources/professional-development">Professional Development</Link></li>
              <li><Link href="/community-resources/budgeting-grants">Budgeting & Grants</Link></li>
              <li><Link href="/alternatives">Alternatives Guide</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3">
            <h6 className="fw-bold text-cream-dark mb-3 text-uppercase footer-col-header">Services</h6>
            <ul className="list-unstyled footer-links mb-4">
              <li><a href="https://wp.freewareforlibraries.org">Wireless Printing</a></li>
              <li><Link href="/services">All Services</Link></li>
            </ul>
            <Link href="/contact" className="btn-teal-outline-light hvr-grow">
              Get in Touch
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom py-3">
        <div className="container">
          <p className="text-center mb-0 text-teal-light fw-bold" style={{ fontSize: '0.875rem' }}>
            © 2024 www.freewareforlibraries.org — All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
