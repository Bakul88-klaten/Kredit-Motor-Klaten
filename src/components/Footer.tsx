import FooterClient from '@/components/FooterClient';

export default function Footer() {
  return <FooterClient year={new Date().getFullYear()} />;
}
