import profilePicture from "/assets/img/profile-picture.jpg";
import { useTranslation } from 'react-i18next';
import { mdiArrowDown, mdiGithub, mdiLinkedin } from '@mdi/js';
import Icon from "@mdi/react";
import WireframeBackground from "../../components/WireframeBackground";

// =============================================================================
// HERO / BANNER — Accroche rétrofuturiste
// Profil hybride : Dev / Design / 3D
// =============================================================================
function Banner() {
    const { t } = useTranslation();

    // CTA : scroll doux vers la section projets
    const scrollToProjects = () => {
        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            className="hero is-fullheight section"
            style={{ position: 'relative', overflow: 'hidden' }}
        >
            {/* Arrière-plan 3D wireframe exclusif au Hero */}
            <WireframeBackground />

            <div className="hero-body is-flex is-justify-content-center is-align-items-center" style={{ position: 'relative', zIndex: 1, padding: '1rem' }}>
                {/* ── Hero Card — même structure et style qu'une Project Card ── */}
                <article
                    id="hero-card"
                    className="card"
                    data-aos="zoom-in"
                    data-aos-mirror="true"
                    data-aos-delay="50"
                    data-aos-duration="1000"
                    data-aos-easing="ease-in-out"
                >
                    <div className="card-content">
                        {/* En-tête : Avatar + Titre & Sous-titre */}
                        <div className="media is-align-items-center mb-4">
                            <div className="media-left">
                                <figure className="image hero-avatar-figure">
                                    <img
                                        id="profile"
                                        className="is-rounded"
                                        alt="Hugo Montandon — Profile"
                                        src={profilePicture}
                                    />
                                </figure>
                            </div>
                            <div className="media-content">
                                <h1 className="title is-4 is-size-4-tablet is-size-5-mobile pxl-cursor mb-1">
                                    {t('banner.title')}
                                </h1>
                            </div>
                        </div>

                        {/* Badges de compétences */}
                        <div className="mb-4 is-flex is-flex-wrap-wrap" style={{ gap: '0.25rem' }}>
                            <span className="pxl-badge">Dev Full-Stack</span>
                            <span className="pxl-badge">UI/UX Design</span>
                            <span className="pxl-badge">Game Dev</span>
                            <span className="pxl-badge">3D</span>
                        </div>

                        {/* CTAs */}
                        <div className="is-flex is-flex-wrap-wrap" style={{ gap: '0.5rem' }}>
                            <button
                                className="button pxl-btn is-small"
                                onClick={scrollToProjects}
                                aria-label="Voir mes projets"
                            >
                                {t('navbar.part2')}
                            </button>
                            <a
                                href="https://github.com/HM22-code"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button pxl-btn is-small"
                                aria-label="GitHub"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                            >
                                <Icon path={mdiGithub} size={0.7} />
                                GitHub
                            </a>
                            <a
                                href="https://www.linkedin.com/in/hugo-montandon/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button pxl-btn is-small"
                                aria-label="LinkedIn"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                            >
                                <Icon path={mdiLinkedin} size={0.7} />
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </article>

                {/* ── Scroll indicator ── */}
                <div className="scroll-indicator" aria-hidden="true">
                    <span className="icon">
                        <Icon path={mdiArrowDown} title="Scroll" size={1} />
                    </span>
                </div>
            </div>
        </section>
    );
}

export default Banner;
