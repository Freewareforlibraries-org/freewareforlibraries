import React from 'react'

const about = () => {
  return (
    <div className="fade-in">

      {/* Page Header */}
      <div className="page-header-section py-5 text-center">
        <div className="container">
          <h1 className="display-1 text-teal-mid fw-bolder">About Us</h1>
          <p className="fs-5 text-teal-dark mx-auto" style={{ maxWidth: '700px' }}>
            Founded with the vision of promoting free applications for libraries, we have been on a
            quest to democratize access to technology.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="container py-5">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="about-card h-100">
              <div className="about-card-icon">🚀</div>
              <h2 className="fw-bolder text-teal-mid">Our Journey</h2>
              <p className="text-teal-dark">
                Founded with the vision of promoting applications for libraries to use for free, we have
                been on a quest to democratize access to technology. Over the years, we have built a
                diverse team of passionate individuals dedicated to empowering libraries and strengthening
                their impact.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="about-card h-100">
              <div className="about-card-icon">🎯</div>
              <h2 className="fw-bolder text-teal-mid">Our Purpose</h2>
              <p className="text-teal-dark">
                Our purpose is clear: to support libraries in their mission to serve as hubs of knowledge
                and learning. By offering a wide range of applications for free, we strive to enable
                libraries to thrive in the digital age and continue to be vital community resources.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="about-card h-100">
              <div className="about-card-icon">🌟</div>
              <h2 className="fw-bolder text-teal-mid">Our Goals</h2>
              <p className="text-teal-dark">
                We are committed to expanding our offerings, forging partnerships with developers, and
                reaching libraries worldwide. Our goal is to ensure that every library, regardless of
                their budget, can benefit from the latest software solutions and create enriching
                experiences for their patrons.
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default about
