import About from '@/components/About';
import PageWrapper from '@/components/PageWrapper';

export default function AboutPage() {
  return (
    <PageWrapper pageKey="about">
      <div className="pt-24">
        <About />
      </div>
    </PageWrapper>
  );
}
