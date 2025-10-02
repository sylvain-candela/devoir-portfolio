import React from "react";
import '../assets/css/portfolio.css'

function Portfolio() {
    return (
        <>
            <img className="banner" src="src/assets/img/banner.jpg" alt="banner"/>
            <h1>Portfolio</h1>
            <span>Voici quelques-une de mes réalisation.</span>
            <hr/>
            <section className="container-box">
                <fieldset className="projet">
                    <img src="src/assets/img/fresh-food.jpg" alt="fresh-food" className="img-fresh-food"/>
                    <h2><strong>Fresh-food</strong></h2>
                    <span className="span-box1">Site de vente de produits frais</span>
                    <a href="#">Voir le site</a>
                    <span className="legend-box1">Site réalisé avec PHP et MySQL</span>
                </fieldset>

                <fieldset className="projet">
                    <img src="src/assets/img/restaurant-japonais.jpg" alt="restaurant-japonais" className="img-fresh-food"/>
                    <h2><strong>Restaurant Akira</strong></h2>
                    <span className="span-box1">Site de vente de produits frais</span>
                    <a href="#">Voir le site</a>
                    <span className="legend-box1">Site réalisé avec WordPress</span>
                </fieldset>

                <fieldset className="projet">
                    <img src="src/assets/img/espace-bien-etre.jpg" alt="espace-bien-etre" className="img-fresh-food"/>
                    <h2><strong>Espace bien-être</strong></h2>
                    <span className="span-box1">Site de vente de produits frais</span>
                    <a href="#">Voir le site</a>
                    <span className="legend-box1">Site réalisé avec LAVAREL</span>
                </fieldset>

                <fieldset className="projet">
                    <img src="src/assets/img/seo.jpg" alt="seo" className="img-fresh-food"/>
                    <h2><strong>SEO</strong></h2>
                    <span className="span-box2">Amelioration du référencement d'un site e-commerce</span>
                    <a href="#">Voir le site</a>
                    <span className="legend-box2">Utilisation d'outils SEO</span>
                </fieldset>

                <fieldset className="projet">
                    <img src="src/assets/img/coder.jpg" alt="API" className="img-fresh-food"/>
                    <h2><strong>Création d'une API</strong></h2>
                    <span className="span-box2">Création d'une API RESTFULL publique</span>
                    <a href="#">Voir le site</a>
                    <span className="legend-box2">PHP - SYMFONY</span>
                </fieldset>

                <fieldset className="projet">
                    <img src="src/assets/img/screens.jpg" alt="maquette" className="img-fresh-food"/>
                    <h2><strong>Maquette d'un site web</strong></h2>
                    <span className="span-box2">Création du prototype d'un site</span>
                    <a href="#">Voir le site</a>
                    <span className="legend-box2">Réalisé avec FIGMA</span>
                </fieldset>
                
            </section>
        </>
    );
}

export default Portfolio;