import React from 'react';
import { Link } from 'react-router-dom';

const programs = [
  ['English & Computer Foundation', 'Build English and computer foundations to support your next step in higher education.', '/images/biu/foundation-class.jpg'],
  ['Associate Degree', 'Begin university study and develop knowledge and practical skills in your chosen area.', '/images/biu/associate-learning.jpg'],
  ["Bachelor’s Degree", 'Pursue an undergraduate degree across BIU’s thirteen faculties.', '/images/biu/bachelor-graduate.jpg'],
  ["Master’s Degree", 'Advance your subject knowledge through postgraduate study.', '/images/biu/postgraduate-graduates.jpg'],
  ['Doctoral Degree', 'Continue to the highest level of academic study and research.', '/images/biu/university-graduation.jpg'],
];

export default function Services() {
  return <>
    <div className="container-fluid page-header pt-5 mb-5"><div className="container text-center pt-5"><div className="bg-white p-5"><h1 className="display-6 text-uppercase">Study Programs</h1><p className="mb-0">Explore five study levels at BELTEI International University.</p></div></div></div>
    <section className="container service pt-3 pb-5"><div className="text-center mx-auto mb-5" style={{maxWidth: 760}}><h2 className="display-6 text-uppercase">Find your pathway</h2><p>From foundation learning to doctoral study, BIU offers opportunities for students at different stages of their academic journey. Program availability and admission details may vary by intake.</p></div><div className="row g-4">{programs.map(([title, text, image], i) => <div className="col-md-6 col-lg-4" key={title}><article className="service-item h-100"><div className="service-inner pb-4 h-100"><img className="img-fluid w-100" src={image} alt={title} style={{height: 220, objectFit: 'cover'}}/><div className="px-4 pt-4"><span className="text-primary fw-bold">LEVEL {i + 1}</span><h5 className="text-uppercase mt-2">{title}</h5><p>{text}</p><Link className="btn btn-light px-3" to="/contact">Ask about admissions <i className="bi bi-chevron-double-right ms-1"/></Link></div></div></article></div>)}</div></section>
    <section className="container-fluid bg-light py-5"><div className="container text-center"><h2 className="display-6 text-uppercase">Study across 13 faculties</h2><p>Business, finance, economics, law, education, tourism, technology, engineering, architecture, international relations, civil aviation and Chinese language.</p><Link to="/features" className="btn btn-primary py-3 px-4">View all faculties</Link></div></section>
    <section className="container py-5 text-center"><h2 className="display-6 text-uppercase">Need help choosing a program?</h2><p>Contact BIU’s academic team for student services and program confirmation.</p><a href="mailto:biu.academic@beltei.edu.kh" className="btn btn-primary py-3 px-4">biu.academic@beltei.edu.kh</a></section>
  </>;
}
