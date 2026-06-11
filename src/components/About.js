'use client';
import Link from 'next/link';
import styles from './About.module.css';

const features = [
  { icon: '💇', text: 'Unisex Salon & Makeup Studio' },
  { icon: '♿', text: 'Wheelchair Accessible' },
  { icon: '💳', text: 'Cards & UPI Accepted' },
  { icon: '⭐', text: '4.7 Stars — 481 Reviews' },
];

export default function About() {
  return (
    <section className={`section ${styles.about}`}>
      <div className={`container ${styles.grid}`}>
        {/* Left Column — Image Stack */}
        <div className={styles.imageStack} data-aos="fade-right">
          <div className={styles.img1}>
            <img
              src="/salon/about1.jpg"
              alt="The Specialist salon interior with styling chairs and wash basins in Lajpat Nagar, Delhi"
              width={500}
              height={450}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className={styles.img2}>
            <img
              src="/salon/about2.jpg"
              alt="Elegant interior view of The Specialist salon with arched mirrors and premium decor"
              width={500}
              height={450}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className={styles.floatingCard}>
            <span className={styles.floatingRating}>★ 4.7 / 5</span>
            <span className={styles.floatingText}>Based on 481 Google Reviews</span>
          </div>
        </div>

        {/* Right Column — Text */}
        <div className={styles.text} data-aos="fade-left">
          <span className="section-label">OUR STORY</span>
          <h2 className="section-title">Your <span className="gold-text">Specialist</span> Beauty Destination</h2>
          <p className={styles.body}>
            Established in 2018, The Specialist Unisex Salon is a premier grooming and beauty destination nestled in the heart of Lajpat Nagar, New Delhi. Known for our professional services and highly experienced staff, we have built a reputation for excellence and meticulous attention to detail, earning the trust of our clients for their most important looks.
          </p>
          <p className={styles.body}>
            Whether you are looking for an expert haircut, advanced skincare, flawless bridal makeup, or rejuvenating spa treatments, our talented team ensures every service is delivered with precision and care in a warm, welcoming environment designed for your comfort and luxury.
          </p>

          <div className={styles.features}>
            {features.map((f, i) => (
              <div className={styles.pill} key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <span className={styles.pillIcon}>{f.icon}</span>
                <span className={styles.pillText}>{f.text}</span>
              </div>
            ))}
          </div>

          <Link href="/team" className={styles.ctaLink}>
            Meet Our Team →
          </Link>
        </div>
      </div>
    </section>
  );
}
