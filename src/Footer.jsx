import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return <footer className="container-fluid bg-dark footer py-5">
    <div className="container py-4"><div className="row g-5">
      <div className="col-lg-4 col-md-6"><h5 className="text-uppercase text-light mb-4">BELTEI International University</h5><p className="text-light">Quality education for everyone. Explore academic pathways, student life and opportunities at BIU.</p><p className="text-light mb-2"><i className="fa fa-envelope text-primary me-3"/><a className="text-light" href="mailto:biu.admin@beltei.edu.kh">biu.admin@beltei.edu.kh</a></p><p className="text-light"><i className="fa fa-graduation-cap text-primary me-3"/><a className="text-light" href="mailto:biu.academic@beltei.edu.kh">biu.academic@beltei.edu.kh</a></p></div>
      <div className="col-lg-3 col-md-6"><h5 className="text-uppercase text-light mb-4">Explore BIU</h5><Link className="btn btn-link text-light" to="/about">About the University</Link><Link className="btn btn-link text-light" to="/services">Study Programs</Link><Link className="btn btn-link text-light" to="/features">Faculties &amp; Campuses</Link><Link className="btn btn-link text-light" to="/contact">Admissions &amp; Contact</Link></div>
      <div className="col-lg-5 col-md-6"><h5 className="text-uppercase text-light mb-4">Our Campuses</h5><p className="text-light mb-2">Campus 1 — Tuol Sleng, Phnom Penh</p><p className="text-light mb-2">Campus 2 — Chom Chao Flyover, Phnom Penh</p><p className="text-light mb-4">Campus 3 — Tuol Pongro (planned project)</p><a className="btn btn-primary" href="https://www.beltei.edu.kh/biu" target="_blank" rel="noreferrer">Visit Official BIU Website <i className="fa fa-arrow-right ms-2"/></a></div>
    </div><hr className="border-secondary mt-5"/><p className="text-center text-light mb-0">BELTEI International University · Phnom Penh, Cambodia</p></div>
  </footer>;
}
