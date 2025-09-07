import "./Css/Welcome.css";
import manIMG from "./assests/managment.png";
import eventIMG from "./assests/event.jpg";
import comIMG from "./assests/complaint.jpg";
import contactsIMG from "./assests/contact.jpg";



function Welcome() {
  return (
    <><nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">CiviLink</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Management</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Events</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Complaints</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>
           
          </ul>

          <p>Smart web for smart pepople</p>
        </div>
      </div>
    </nav>
    
    <h1 className="welcome-title">WELCOME TO THE CIVILINK FAMILY</h1>

    <div>

      <main class="wrap hero">
    <div class="eyebrow">CiviLink</div>
    <h1 class="title">Where communities come together</h1>
    <p class="subtitle">
      CiviLink is your all-in-one hub for local community life. From raising neighborhood complaints
      to discovering events in your area, the platform creates a seamless link between residents and
      their surroundings. It’s designed not only to solve problems but also to celebrate connections
      by making local events and activities more accessible.
    </p>
  </main>











        
        {/* Projects Section */}
        <section id="projects" className="projects-section">
          <h2 className="section-title">Explore Our Features</h2>
          <div className="projects-grid">
            <div className="project-card">
              <img src={manIMG} alt="Project 1" />
              <div className="project-info">
                <h3>Society Management</h3>
                <p>Easily manage your society records.</p>
                <a
                  href="https://github.com/Chetan13334/Book-a-Bite"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get In
                </a>
              </div>
            </div>

            <div className="project-card">
              <img src={eventIMG} alt="Project 2" />
              <div className="project-info">
                <h3>Events</h3>
                <p>Stay updated with upcoming events.</p>
                <a
                  href="https://github.com/Chetan13334/Managely-"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get In
                </a>
              </div>
            </div>

            <div className="project-card">
              <img src={comIMG} alt="Project 3" />
              <div className="project-info">
                <h3>Complaints</h3>
                <p>Raise & track complaints easily.</p>
                <a
                  href="https://chetan13334.github.io/my-portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get In
                </a>
              </div>
            </div>

            <div className="project-card">
              <img src={contactsIMG} alt="Project 4" />
              <div className="project-info">
                <h3>Contact</h3>
                <p>Get insights with smart analytics.</p>
                <a
                  href="https://chetan13334.github.io/my-portfolio/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get In
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <div className="events-section">
          <h2>Upcoming Events</h2>
          <ul>
            <li>🎉 Ganesh Festival Celebration – 10th Sept</li>
            <li>📋 Monthly General Meeting – 15th Sept</li>
            <li>🛠 Maintenance Work – 20th Sept</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>&copy; 2025 CIVILINK. All Rights Reserved.</p>
          <p>Contact: civilink@gmail.com | +91 7498762072</p>
        </div>
      </div></>
  );
  
}

export default Welcome;
