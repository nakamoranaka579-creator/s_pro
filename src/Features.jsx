import React from 'react';
import { Link } from 'react-router-dom';

const faculties = ['Business Management', 'Finance and Banking', 'Economics', 'Law', 'Education, Arts and Humanities', 'Tourism and Hospitality', 'Information Technology and Science', 'Digital Technology and Telecommunications', 'Engineering', 'Architecture', 'International Relations', 'Civil Aviation', 'Chinese Language'];
const highlights = [
  { title: '13 Faculties', text: 'Choose from thirteen academic fields, from business, law and education to engineering, aviation and Chinese language.', image: '/images/biu/student-community.jpg' },
  { title: 'Learning Facilities', text: 'Study in a university environment with library, laboratories, classrooms, meeting rooms, a large hall and cafeteria.', image: '/images/biu/campus-building.jpg' },
  { title: 'Student Experiences', text: 'Explore learning beyond the classroom through study visits, internships, training and student activities.', image: '/images/biu/associate-learning.jpg' },
  { title: 'International Connections', text: 'Discover BIU’s recognition and cooperation links with educational institutions and organizations.', image: '/images/biu/student-community.jpg' },
  
];

export default function Features() {
  return <>
    <div className="container-fluid page-header pt-5 mb-5"><div className="container text-center pt-5"><div className="bg-white p-5"><h1 className="display-6 text-uppercase">Faculties &amp; Campus Life</h1><p className="mb-0">Explore the academic community and learning environment at BELTEI International University.</p></div></div></div>
    <section className="container pt-4 pb-5"><div className="text-center mx-auto mb-5" style={{maxWidth: 760}}><h2 className="display-6 text-uppercase">A university for many ambitions</h2><p>BIU offers study pathways across thirteen faculties and supports learning with campus facilities and student activities.</p></div><div className="row g-4">{highlights.map((item, i) => <div className="col-md-6 col-lg-3" key={item.title}><article className="feature-item border h-100"><img className="img-fluid w-100" style={{height: 190, objectFit: 'cover'}} src={item.image} alt={item.title}/><div className="p-4"><h5 className="text-uppercase">{item.title}</h5><p>{item.text}</p><Link className="text-primary text-uppercase small" to={i === 0 ? '/services' : '/about'}>Explore <i className="bi bi-arrow-right ms-2"/></Link></div></article></div>)}</div></section>
    <section className="container-fluid bg-light py-5"><div className="container"><h2 className="display-6 text-uppercase text-center mb-4">13 Faculties</h2><div className="row g-3">{faculties.map((faculty, i) => <div className="col-md-6 col-lg-4" key={faculty}><div className="bg-white p-3 h-100"><span className="text-primary fw-bold me-2">{String(i + 1).padStart(2, '0')}</span>{faculty}</div></div>)}</div><div className="text-center mt-4"><Link to="/contact" className="btn btn-primary py-3 px-4">Ask about programs</Link></div></div></section>
  </>;
}
