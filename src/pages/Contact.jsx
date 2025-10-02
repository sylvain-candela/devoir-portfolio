import React from "react";
import '../assets/css/contact.css'

function Contact() {
    return (
        <>
            <div className="title-contact">
                <section>
                    <h2>Contact</h2>
                    <span>Pour me contacter en vue d'un future entretien ou d'une future collaboration, merci de remplir le formulaire de contact</span>
                    <hr/>
                </section>
            </div>
            <div className="container-contact">
                <div className="columm-left-contact">
                    <h2>Formulaire de contact</h2>
                    <hr className="hr-contact"/>
                    <form className="contact">
                        <div>
                            <div className="row">
                                <input type="text" className="form-control" placeholder="Votre nom" required/>
                            </div>
        
                            <div className="row">
                                <input type="text" className="form-control" placeholder="Votre adresse email" required/>
                            </div>    
                            <div className="row">
                                <input type="text" className="form-control" placeholder="Votre numéro de téléphone" required/>
                            </div>
                            <div className="row">
                                <input type="text" className="form-control" placeholder="Sujet" required/>
                            </div>
                            <div className="row">
                                <textarea className="form-control" placeholder="Message" required></textarea >
                            </div>
                            <div className="button">
                                <a href="#">Envoyer</a>
                            </div>
                        </div> 
                    </form>
                </div>
                <div className="columm-right-contact">
                    <h2>Mes Coordonnées</h2>
                    <hr className="hr-contact"/>
                    <nav>
                        <table>
                            <thead>
                                <tr>
                                <th><strong>John doe</strong></th>  
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>
                                        <address>40 rue Laure Dielbold <br />
                                        69009 Lyon, France
                                        </address>
                                    </td>
                                </tr>
                            
                                <tr>
                                    <td>10 20 30 40 50</td>
                                </tr>
                                <tr>
                                    <td>john.doe@gmail.com</td>
                                </tr>
                            </tbody>

                        </table>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5565.254304924354!2d4.796403976122984!3d45.77866197108085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1757337775967!5m2!1sfr!2sfr" 
                            style={{ width:"430px",height:"350px",border:"0"}} 
                            allowFullScreen 
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </nav>
                </div>  
            </div>
        </>
    );
}

export default Contact;
