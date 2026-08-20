import Contact from '@/components/Contact';
import PageWrapper from '@/components/PageWrapper';

export default function ContactPage() {
  return (
    <PageWrapper pageKey="contact">
      <div className="pt-24">
        <Contact />
      </div>
    </PageWrapper>
  );
}
