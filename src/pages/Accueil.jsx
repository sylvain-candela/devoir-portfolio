import React, { useState } from 'react';
import ModalAccueil from '../Components/ModalAccueil';
import '../assets/css/accueil.css'
import Button from 'react-bootstrap/Button';


function Accueil() {
    const [modalShow, setModalShow] = useState(false);

    return (
        <>
            <section className="hero">
                <img className="hero-image img-fluid" src="src/assets/img/hero-bg.jpg" alt="john doe" />
                <div className="hero-text text-center">
                    <h2>Bonjour, je suis John Doe</h2>
                    <h2 className="hero-text-dev">Développeur Web full-stack</h2>
                    <Button variant="primary" onClick={() => setModalShow(true)}>
                        En savoir plus
                    </Button>
                    <ModalAccueil show={modalShow} onHide={() => setModalShow(false)} />
                </div>
            </section>

            <div className="container my-5">
                <div className="row">
                    {/* Colonne gauche */}
                    <div className="col-12 col-md-6 mb-4">
                        <section className="about">
                            <h3>À propos</h3>
                            <hr />
                            <img className="img-fluid mb-3" src="src/assets/img/john-doe-about.jpg" alt="john doe about" />
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
                        </section>
                    </div>

                    {/* Colonne droite */}
                    <div className="col-12 col-md-6">
                        <section className="skills">
                            <h3>Mes compétences</h3>
                            <hr />
                            <ul className="list-unstyled">
                                <li>HTML : 90%
                                    <div className="progress">
                                        <div className="progress-bar bg-success" style={{ width: "90%" }}></div>
                                    </div>
                                </li>
                                <li>CSS : 80%
                                    <div className="progress">
                                        <div className="progress-bar bg-info" style={{ width: "80%" }}></div>
                                    </div>
                                </li>
                                <li>JavaScript : 70%
                                    <div className="progress">
                                        <div className="progress-bar bg-warning" style={{ width: "70%" }}></div>
                                    </div>
                                </li>
                                <li>PHP : 60%
                                    <div className="progress">
                                        <div className="progress-bar bg-danger" style={{ width: "60%" }}></div>
                                    </div>
                                </li>
                                <li>React : 50%
                                    <div className="progress">
                                        <div className="progress-bar bg-primary" style={{ width: "50%" }}></div>
                                    </div>
                                </li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Accueil;
