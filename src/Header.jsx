import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [pagesOpen, setPagesOpen] = useState(false);
  return <>
    <div className="container-fluid bg-primary text-white d-none d-lg-block">
      <div className="container py-3 d-flex align-items-center">
        <Link to="/" className="text-white text-decoration-none"><h2 className="fw-bold m-0">BELTEI <small className="fs-6">INTERNATIONAL UNIVERSITY</small></h2></Link>
        <div className="ms-auto d-flex gap-4 align-items-center">
          <a className="text-white text-decoration-none" href="mailto:biu.admin@beltei.edu.kh"><i className="fa fa-envelope me-2"/>biu.admin@beltei.edu.kh</a>
          <a className="btn btn-sm-square btn-light text-primary" href="https://www.facebook.com/belteiuniversity" target="_blank" rel="noreferrer" aria-label="BELTEI on Facebook"><i className="fab fa-facebook-f"/></a>
        </div>
      </div>
    </div>
    <div className="container-fluid bg-white site-navbar">
      <div className="container"><nav className="navbar navbar-expand-lg navbar-light p-lg-0">
        <Link to="/" className="navbar-brand d-lg-none"><strong>BELTEI BIU</strong></Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-label="Toggle navigation"><span className="navbar-toggler-icon"/></button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav">
            <Link to="/" className="nav-link">Home</Link><Link to="/about" className="nav-link">About BIU</Link><Link to="/services" className="nav-link">Programs</Link>
            <div className={`nav-item dropdown${pagesOpen ? ' show' : ''}`}><button className="nav-link dropdown-toggle" type="button" aria-expanded={pagesOpen} onClick={() => setPagesOpen(v => !v)}>Explore</button><div className={`dropdown-menu${pagesOpen ? ' show' : ''}`}><Link className="dropdown-item" to="/features">Faculties &amp; Campuses</Link><Link className="dropdown-item" to="/contact">Admissions &amp; Contact</Link></div></div>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div><div className="ms-auto d-none d-lg-block"><Link to="/contact" className="btn btn-primary py-2 px-3">Admissions Inquiry</Link></div>
        </div>
      </nav></div>
    </div>
  </>;
}
