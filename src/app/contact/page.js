import Contact from '@/components/Contact';
import BookingForm from '@/components/BookingForm';
import FAQ from '@/components/FAQ';

export const metadata = {
  title: 'Contact Us | The Specialist – Amar Colony, Delhi',
  description: 'Book an appointment at The Specialist salon in Amar Colony, Delhi. Call +91 93195 78454 or WhatsApp us.',
};

export default function ContactPage() {
  return (
    <>
      <div style={{ paddingTop: '80px' }}></div>
      <BookingForm />
      <Contact />
      <FAQ />
    </>
  );
}
