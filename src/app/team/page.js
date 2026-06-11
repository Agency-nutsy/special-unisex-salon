import Team from '@/components/Team';

export const metadata = {
  title: 'Our Team | The Specialist – Amar Colony, Delhi',
  description: 'Meet Tanvi Singh, David, Rajesh, Gazal and the expert team at The Specialist salon in Delhi.',
};

export default function TeamPage() {
  return (
    <>
      <div style={{ paddingTop: '80px' }}></div>
      <Team />
    </>
  );
}
