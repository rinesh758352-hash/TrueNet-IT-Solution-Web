import AgencySiteClient from '@/components/AgencySiteClient';
import LogoCarousel from '@/components/LogoCarousel';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <AgencySiteClient
      logoCarousel={<LogoCarousel />}
      footer={<Footer />}
    />
  );
}
