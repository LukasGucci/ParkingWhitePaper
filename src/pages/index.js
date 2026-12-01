
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';
 
const PAPER_URL = '/paper/iv-parking';
 
const takeaways = [
  'Isla Vista packs 15,000 residents into 0.6 square miles where coastal and cultural protections prohibit building new parking garages.',
  'Our survey indicates that over 81% of student residents witness hazardous illegal parking blocking streets, sidewalks, and driveways.',
  'Isla Vista needs to form a Mobility District that pairs smart curb permits and overnight UCSB lot access with resident-voted transit funding.',
];
 
export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            The Isla Vista Mobility District: Parking Reimagined
          </h1>
        </Link>
 
        <div className="byline">
          <span><strong>Lukas Gucci</strong><br/>UC Santa Barbara</span>
          <span><strong>Allayssa Ferrer</strong><br/>UC Santa Barbara</span>
          <span><strong>Serenity Nunez</strong><br/>UC Santa Barbara</span>
          <span><strong>Logan Resendez</strong><br/>UC Santa Barbara</span>
        </div><br />
        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>
 
        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full working paper →
        </Link>
      </main>
    </Layout>
  );
}
