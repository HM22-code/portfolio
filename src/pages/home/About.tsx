import { mdiCellphoneLink, mdiGamepadVariantOutline, mdiPaletteOutline, mdiWeb } from '@mdi/js';
import Icon from '@mdi/react';
import { useTranslation } from 'react-i18next';

// Stack technique — badges avec couleurs distinctives
const TECH_STACK = [
    // Frontend
    'React', 'TypeScript', 'Bulma', 'SCSS', 'Three.js',
    // Backend / Mobile
    'Node.js', 'Angular', 'Python',
    // Game / 3D
    'Pygame', 'Godot', 'Blender',
    // Tools
    'Git', 'Vite', 'Figma',
];

// Capacités avec icônes MDI
const CAPABILITIES = [
    { icon: mdiCellphoneLink, label: 'about.do1' },
    { icon: mdiWeb,           label: 'about.do2' },
    { icon: mdiGamepadVariantOutline, label: 'about.do3' },
    { icon: mdiPaletteOutline, label: 'about.do4' },
];

// =============================================================================
// ABOUT SECTION — Présentation technique & créative rétrofuturiste
// =============================================================================
function About() {
    const { t } = useTranslation();

    return (
        <section
            id="about"
            className="section"
            data-aos="fade-up"
            data-aos-mirror="true"
            data-aos-offset="200"
            data-aos-duration="600"
            data-aos-easing="ease-in-out"
        >
            <div className="columns">

                {/* ── Colonne gauche : Description ── */}
                <div
                    className="column"
                    data-aos="fade-right"
                    data-aos-mirror="true"
                    data-aos-offset="150"
                    data-aos-duration="700"
                >
                    <h2 className="title is-4">{t('about.title')}</h2>

                    <p style={{ marginBottom: '1.5rem' }}>
                        {t('about.description')}
                    </p>

                    {/* Stack technique — badges pixelisés */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0' }}>
                        {TECH_STACK.map((tech) => (
                            <span key={tech} className="pxl-badge">{tech}</span>
                        ))}
                    </div>
                </div>

                {/* ── Colonne droite : Capacités ── */}
                <div
                    className="column"
                    data-aos="fade-left"
                    data-aos-mirror="true"
                    data-aos-offset="150"
                    data-aos-duration="700"
                    data-aos-delay="100"
                >
                    <h2 className="title is-4">{t('about.title2')}</h2>

                    <div className="columns is-multiline">
                        {CAPABILITIES.map(({ icon, label }, i) => (
                            <div key={i} className="column is-half">
                                <div
                                    className="box is-flex is-flex-direction-row is-align-items-center"
                                    style={{ gap: '0.75rem' }}
                                >
                                    <span className="icon" style={{ flexShrink: 0 }}>
                                        <Icon path={icon} size={1.5} color="#00FF41" />
                                    </span>
                                    <p className="title is-7">
                                        {t(label)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;
