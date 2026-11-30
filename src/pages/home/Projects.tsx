import { useTranslation } from 'react-i18next';
import ProjectCard from '../../components/ProjectCard';
import { ProjectItem } from '../../interfaces/ProjectItem';

const project1 = `${import.meta.env.BASE_URL}assets/img/project-1.png`;
const project2 = `${import.meta.env.BASE_URL}assets/img/project-2.png`;
const project3 = `${import.meta.env.BASE_URL}assets/img/project-3.png`;

function Projects() {
    const { t } = useTranslation();

    const projects: ProjectItem[] = [
        {
            preview:     project1,
            title:       t('projects.project1'),
            subtitle:    t('projects.subtitle1'),
            description: t('projects.description1'),
            stack:       ['Angular', 'Angular Material', 'TypeScript'],
            githubLink:  'https://github.com/HM22-code/RPG-idea',
        },
        {
            preview:     project2,
            title:       t('projects.project2'),
            subtitle:    t('projects.subtitle2'),
            description: t('projects.description2'),
            stack:       ['React', 'Tailwind CSS', 'TypeScript'],
            liveLink:    'https://hm22-code.github.io/static-web-page-showcase/',
        },
        {
            preview:     project3,
            title:       t('projects.project3'),
            subtitle:    t('projects.subtitle3'),
            description: t('projects.description3'),
            stack:       ['Python', 'Pygame'],
            liveLink:    'https://jude-erdrick.itch.io/ex-raceone',
        },
    ];

    return (
        <section
            id="projects"
            className="section"
            data-aos="fade-up"
            data-aos-mirror="true"
            data-aos-offset="150"
            data-aos-duration="600"
            data-aos-easing="ease-in-out"
        >
            <h2 className="title is-4" style={{ marginBottom: '2rem' }}>
                {t('projects.title')}
            </h2>

            <div className="columns is-multiline">
                {projects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </section>
    );
}

export default Projects;
