import Icon from '@mdi/react';
import { mdiLinkedin, mdiGithub, mdiEmailOutline, mdiController } from '@mdi/js';
import { SocialItem } from '../../interfaces/SocialItem';
import { useTranslation } from 'react-i18next';

// =============================================================================
// SOCIAL / CONTACT SECTION — liens rapides pour les recruteurs
// =============================================================================
function Social() {
    const { t } = useTranslation();

    const socials: SocialItem[] = [
        {
            link:  'https://www.linkedin.com/in/hugo-montandon/',
            icon:  mdiLinkedin,
            label: t('social.item1'),
        },
        {
            link:  'https://github.com/HM22-code',
            icon:  mdiGithub,
            label: t('social.item2'),
        },
        {
            link:  'mailto:hugo.montandon2@gmail.com',
            icon:  mdiEmailOutline,
            label: t('social.item3'),
        },
        {
            link:  'https://jude-erdrick.itch.io/',
            icon:  mdiController,
            label: t('social.item4'),
        },
    ];

    return (
        <section id="social" className="section">
            <div className="level is-mobile">
                {socials.map((social, key) => (
                    <a
                        key={key}
                        href={social.link}
                        target={social.link.startsWith('mailto') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className="level-item link is-primary"
                        aria-label={social.label}
                        data-aos="fade-up"
                        data-aos-delay={String(key * 100)}
                        data-aos-duration="600"
                        data-aos-easing="ease-in-out"
                    >
                        <div className="is-flex is-flex-direction-column is-align-items-center" style={{ gap: '0.35rem' }}>
                            <Icon path={social.icon} title={social.label} size={1.75} />
                            <p className="is-size-7 is-family-secondary has-text-centered" style={{ fontFamily: 'Courier New, monospace', fontSize: '0.6rem', letterSpacing: '0.08em' }}>
                                {social.label}
                            </p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Social;
