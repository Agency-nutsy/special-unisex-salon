'use client';
import styles from './Testimonials.module.css';

const reviews = [
  {
    text: "Had a wonderful experience at this salon. The ambience is warm, clean, and very relaxing. What truly makes the place stand out is the owner’s warm and welcoming nature... The services are done with great care and attention to detail. PERFECT VALUE FOR MONEY. HIGHLY RECOMMENDED.",
    name: 'PIYUSH BHARDWAJ',
    service: 'Salon Experience',
    stars: 5,
  },
  {
    text: "We had a fantastic experience today at this saloon. My husband had hair colour, facial, ear wax, eye brows tidying. The boys Rahul, Rohit, Pankaj were amazing... Coming from London and having such a great experience throughout the evening, we both left feeling like celebrities.",
    name: 'Daksha Varsani',
    service: 'Hair Color & Facial',
    stars: 5,
  },
  {
    text: "I recently visited the Saloon and I must say it was an incredible experience from start to finish. The ambiance of the saloon is warm and inviting... The quality of the services provided like a haircut, color, facial was done with great care and precision.",
    name: 'ajayant singh',
    service: 'Haircut, Color & Facial',
    stars: 5,
  },
  {
    text: "I've been to many salons, but my experience here truly stood out — all thanks to Aman. He took the time to understand my facial structure and suggested a haircut that suits me perfectly. The attention to detail, professionalism, and skill he brought to the session were exceptional.",
    name: 'Nitesh Singh',
    service: 'Haircut & Styling',
    stars: 5,
  },
  {
    text: "Got my perm done at The Specialist Unisex Salon in Lajpat Nagar by Ankit, and I absolutely loved the results! He was professional, attentive, and really knew what he was doing. My curls turned out soft, natural, and just how I wanted. Highly recommend him!",
    name: 'Harsh Kumar',
    service: 'Perm Treatment',
    stars: 5,
  },
  {
    text: "Aman did the cutting and styling for my hair. He is amazing. He asked me what I want and suggested me good ideas to enhance my hairstyle. I'll come back again for my hair cut. The place is amazing",
    name: 'Vishal Batwal',
    service: 'Haircut & Styling',
    stars: 5,
  },
  {
    text: "Had a great experience ! Aman is not only a great hair stylist but he is also very patient and sweet ! You should definitely check this place out !",
    name: 'Shanthan Reddy',
    service: 'Hair Styling',
    stars: 5,
  },
  {
    text: "Had a great haircut here. Rohit did a fantastic job—very skilled, professional, and attentive to detail. Exactly the look I wanted. Highly recommended",
    name: 'khateeb bhat',
    service: 'Haircut',
    stars: 5,
  },
  {
    text: "It was a great experience today at this Salon, Rohit did an amazing job and he was totally professional and even recommended me to select the best color for my face tone. Highly recommended salon!",
    name: 'Sajid Baraik',
    service: 'Hair Coloring',
    stars: 5,
  },
  {
    text: "Amazing salon experience! Very professional staff and a friendly owner who truly cares about customers. The owner is polite, professional, and maintains high standards. Highly recommended salon!",
    name: 'Pankaj Chadha',
    service: 'Salon Experience',
    stars: 5,
  }
];

// Duplicate reviews to create a seamless infinite loop
const duplicatedReviews = [...reviews, ...reviews];

export default function Testimonials() {
  return (
    <section id="reviews" className={`section ${styles.testimonials}`}>
      <div className={styles.grain} aria-hidden="true"></div>
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        <div className={styles.headerRow} data-aos="fade-up">
          <div className={styles.headerLeft}>
            <span className="section-label">WHAT CLIENTS SAY</span>
            <h2 className="section-title">481 Reasons to <span className="gold-text">Trust</span> Us</h2>
          </div>
        </div>

        <div className={styles.carouselWrap} data-aos="fade-up" data-aos-delay="100">
          <div className={styles.track}>
            {duplicatedReviews.map((review, i) => (
              <div className={styles.card} key={i}>
                <div className={styles.stars}>
                  {'★'.repeat(review.stars).split('').map((s, j) => (
                    <span key={j} className={styles.star}>★</span>
                  ))}
                </div>
                <div className={styles.quoteDecor}>&ldquo;</div>
                <p className={styles.text}>{review.text}</p>
                <div className={styles.footer}>
                  <span className={styles.name}>{review.name}</span>
                  {review.service && <span className={styles.service}>{review.service}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Google Rating Bar */}
        <div className={styles.googleBar} data-aos="fade-up">
          <div className={styles.googleRating}>
            <span className={styles.googleStar}>⭐</span>
            <span className={styles.googleScore}>4.7 / 5 on Google</span>
            <span className={styles.googleCount}>Based on 481 reviews</span>
          </div>
          <a
            href="https://maps.app.goo.gl/vuvtAbRm1mJoG5bs7"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Read All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
