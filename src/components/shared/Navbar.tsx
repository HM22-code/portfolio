import Icon from '@mdi/react';
import { mdiBrightness4, mdiBrightness5, mdiTranslate } from '@mdi/js';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import useDarkTheme from '../../hooks/useDarkTheme';
import profileLogo from "/assets/img/profile-logo.png";

// Navbar component
function Navbar() {
    const { t, i18n } = useTranslation();
    const { isDark, toggleDarkTheme } = useDarkTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Toggle nav menu for mobile devices when clicking on burger icon
    function toggleMenu(): void {
        setIsMenuOpen((isOpen) => !isOpen);
    }

    // Scroll to a specific section when clicking on a nav link
    function scrollToIndex(id: string): void {
        document.querySelector('#' + id)?.scrollIntoView({ behavior: 'smooth' })
        setIsMenuOpen(false);
    }

    // Change language when clicking on a language option
    function changeLanguage(language: string): void {
        i18n.changeLanguage(language);
        setIsMenuOpen(false);
    }

    // Toggle dark/light theme when clicking on the theme switcher
    function toggleTheme(): void {
        toggleDarkTheme();
        setIsMenuOpen(false);
    }

    return (
        <nav className="navbar is-transparent is-fixed-top" role="navigation" aria-label="main navigation"
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            data-aos-delay="3000"
            data-aos-anchor-placement="top-bottom"
        >
            <div className="navbar-brand">
                <a href="https://hm22-code.github.io/portfolio/" className="profile-link navbar-item">
                    <header className='is-flex is-align-items-center is-justify-content-center'>
                        <figure className="profile-logo image is-24x24 mr-2">
                            <img src={profileLogo} alt="Profile logo"/>
                        </figure>
                        <p className="profile-name is-unselectable">HM22-code</p>
                    </header>
                </a>
                <button
                    type="button"
                    onClick={toggleMenu}
                    className={`navbar-burger${isMenuOpen ? ' is-active' : ''}`}
                    aria-label="menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="navbarToggle"
                >
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                    <span aria-hidden="true"></span>
                </button>
            </div>
            <div id="navbarToggle" className={`navbar-menu${isMenuOpen ? ' is-active' : ''}`}>
                <div className="navbar-start">
                    <a className="navbar-item" onClick={() => scrollToIndex('about')}>
                        {t('navbar.part1')}
                    </a>
                    <a className="navbar-item" onClick={() => scrollToIndex('projects')}>
                        {t('navbar.part2')}
                    </a>
                    <a className="navbar-item" onClick={() => scrollToIndex('footer')}>
                        {t('navbar.part3')}
                    </a>
                    <hr/>
                    <div className='navbar-item has-dropdown is-hoverable'>
                        <a className="navbar-link is-arrowless">
                            <div className='is-flex is-align-items-center'>
                                <Icon path={mdiTranslate} size={1} className='mr-2' />
                                <p className='is-unselectable'>{t('navbar.part4')}</p>
                            </div>
                        </a>
                        <div className="navbar-dropdown">
                            <a className="navbar-item is-unselectable" id="language-en" onClick={() => changeLanguage("en")}>
                                {t('navbar.part5')}
                            </a>
                            <a className="navbar-item is-unselectable" id="language-fr" onClick={() => changeLanguage("fr")}>
                                {t('navbar.part6')}
                            </a>
                        </div>
                    </div>
                    <a className="navbar-item" onClick={toggleTheme}>
                        <div className='is-flex is-align-items-center'>
                            <Icon path={isDark ? mdiBrightness4 : mdiBrightness5} size={1}  className='mr-2' />
                            {isDark ? <p className='is-unselectable'>{t('navbar.part7')}</p> : <p className='is-unselectable'>{t('navbar.part8')}</p>}
                        </div>
                    </a>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;