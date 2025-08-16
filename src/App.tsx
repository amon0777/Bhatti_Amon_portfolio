import React from 'react';
import styled from 'styled-components';

// Components
import Button from './component/Button';
import Card from './component/Card';
import Label from './component/Label';
import Text from './component/Text';

// ===== Styled Components =====
const MainContainer = styled.div`
  font-family: 'Segoe UI', Arial, sans-serif;
  color: #222;
  line-height: 1.6;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #fafafa;
`;

const Section = styled.section`
  margin-bottom: 60px;
  padding: 30px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
`;

const WorkGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
  margin-top: 20px;
`;

const SkillsList = styled.ul`
  list-style-type: none;
  padding: 0;
  li {
    margin-bottom: 12px;
  }
`;

const DeveloperSetupGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// ===== Helper Components =====
const SkillItem: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h3 style={{ marginBottom: '10px', color: '#444' }}>{title}</h3>
    {children}
  </div>
);

const WorkCard: React.FC<{
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
  link: string;
  techList: string[];
}> = ({ imageUrl, imageAlt, title, description, link, techList }) => (
  <Card imageUrl={imageUrl} imageAlt={imageAlt} title={title} description={description}>
    <div style={{ padding: '16px' }}>
      <p style={{ fontSize: '0.95rem', color: '#666' }}>
        <strong>Technologies:</strong> {techList.join(', ')}
      </p>
      <a href={link} target="_blank" rel="noopener noreferrer">
        <Button label="View Project" />
      </a>
    </div>
  </Card>
);

// ===== Hero Section =====
const HeroSection = styled.div`
  position: relative;
  text-align: center;
  color: #fff;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 60px;

  img {
    width: 100%;
    height: auto;
    display: block;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 20px;
  }

  h1 {
    font-size: 3rem;
    margin: 0;
  }

  p {
    font-size: 1.3rem;
    margin-top: 10px;
    max-width: 700px;
  }
`;

const App: React.FC = () => {
  return (
    <MainContainer>
      {/* Hero */}
      <HeroSection>
        <img src="/Hero.jpg" alt="Amon Bhatti Portfolio Hero" />
        <div className="overlay">
          <h1>Amon Bhatti</h1>
          <p>Software Developer — Crafting modern, scalable, and user-friendly applications.</p>
        </div>
      </HeroSection>

      {/* Work Section */}
      <Section>
        <h2>My Work</h2>
        <WorkGrid>
          <WorkCard
            imageUrl="https://via.placeholder.com/300x200?text=Component+Library"
            imageAlt="Component Library"
            title="Custom React Component Library"
            description="Reusable UI components with Storybook, styled-components, and automated quality checks."
            link="https://github.com/BhattiAmon/assignment-12"
            techList={['React', 'TypeScript', 'Storybook', 'Styled-Components']}
          />
          <WorkCard
            imageUrl="https://via.placeholder.com/300x200?text=Docker+CI+CD"
            imageAlt="Docker + CI/CD Project"
            title="Dockerized Component Library with CI/CD"
            description="Dockerized React component library with Husky hooks, Prettier, ESLint, and GitHub Actions CI/CD pipeline."
            link="https://github.com/BhattiAmon/assignment-13"
            techList={['Docker', 'GitHub Actions', 'React', 'Husky']}
          />
          <WorkCard
            imageUrl="https://via.placeholder.com/300x200?text=Gadget+Garage"
            imageAlt="Gadget Garage E-Commerce"
            title="Gadget Garage E-Commerce"
            description="Rails-based e-commerce store with CSV/web scraping data seeding, filters, and sale indicators."
            link="https://github.com/BhattiAmon/gadget-garage"
            techList={['Ruby on Rails', 'PostgreSQL', 'Bootstrap', 'Web Scraping']}
          />
          <WorkCard
            imageUrl="https://via.placeholder.com/300x200?text=Library+Statistics"
            imageAlt="Library Statistics Project"
            title="Library Statistics & Mapping"
            description="Rails application with search, hierarchical filters, pagination, and Mapbox integration."
            link="https://github.com/BhattiAmon/library-statistics"
            techList={['Ruby on Rails', 'Mapbox', 'Kaminari', 'Bootstrap']}
          />
        </WorkGrid>
      </Section>

      {/* Skills Section */}
      <Section>
        <h2>Skills</h2>
        <SkillsList>
          <li><Text text="**Languages & Frameworks:** JavaScript, TypeScript, React, Node.js, Ruby on Rails, Python" /></li>
          <li><Text text="**Tools & Platforms:** Git, Docker, GitHub Actions, Husky, Mapbox" /></li>
          <li><Text text="**Databases:** PostgreSQL, MySQL" /></li>
        </SkillsList>
      </Section>

      {/* Developer Setup Section */}
      <Section>
        <h2>Developer Setup</h2>
        <DeveloperSetupGrid>
          <SkillItem title="VS Code Setup">
            <Text text="**Extensions:** Prettier, ESLint, GitLens" />
            <Text text="**Font:** Fira Code with Ligatures" />
          </SkillItem>
          <SkillItem title="Terminal Setup">
            <Text text="**Shell:** Zsh with Oh My Zsh" />
            <Text text="**Theme:** Powerlevel10k" />
          </SkillItem>
        </DeveloperSetupGrid>
      </Section>
    </MainContainer>
  );
};

export default App;
