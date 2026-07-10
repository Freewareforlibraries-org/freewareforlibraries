import React from 'react'

const services = () => {
  return (
    <main className="fade-in">

      {/* Page Header */}
      <div className="page-header-section py-5 text-center">
        <div className="container">
          <h1 className="display-3 text-teal-mid fw-bolder">What do we offer?</h1>
          <p className="fs-5 text-teal-dark mx-auto" style={{ maxWidth: '600px' }}>
            Tools and services designed to help libraries serve their communities better.
          </p>
        </div>
      </div>

      {/* Service Cards */}
      <div className="container py-5">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="service-card h-100">
              <div className="service-icon">🖨️</div>
              <span className="badge bg-success mb-3">Live</span>
              <h2 className="fw-bolder text-teal-mid">Wireless Printing</h2>
              <p className="text-teal-dark flex-grow-1">
                Our web application seamlessly integrates with local libraries to offer patrons
                convenient wireless printing services.
              </p>
              <a
                href="https://wp.freewareforlibraries.org"
                className="btn-teal-primary hvr-grow mt-3 d-inline-block"
              >
                Try it Now
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="service-card h-100">
              <div className="service-icon">🔒</div>
              <span className="badge bg-warning text-dark mb-3">Coming Soon</span>
              <h2 className="fw-bolder text-teal-mid">Security Incident Report System</h2>
              <p className="text-teal-dark flex-grow-1">
                A streamlined system for logging and managing security incidents across your
                library's digital infrastructure.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="service-card h-100">
              <div className="service-icon">✍️</div>
              <span className="badge bg-warning text-dark mb-3">Coming Soon</span>
              <h2 className="fw-bolder text-teal-mid">Library Blog</h2>
              <p className="text-teal-dark flex-grow-1">
                Insights, guides, and news about free software adoption in libraries around
                the world.
              </p>
            </div>
          </div>

        </div>
      </div>

    </main>
  )
}

export default services
