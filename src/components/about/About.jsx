import "./About.css"
import girl from "../../assets/girl.svg"

const About = () => {
  return (
    <section className="about">
        <div className="about__content">
            <h2 className="about__title">Acerca de mí</h2>
            <p className="about__paragraph">Soy desarrolladora</p>
            <p className="about__paragraph">Aprendizaje continuo</p>
            <a href="#" className="btn btn__light">Ver mi GitHub</a>
        </div>
        <figure className="about__figure">
            <img src={girl} alt="developer" className="about_picture"/>
        </figure>
    </section>
  )
}

export default About