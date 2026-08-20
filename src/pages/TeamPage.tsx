import Team from '@/components/Team';
import PageWrapper from '@/components/PageWrapper';

export default function TeamPage() {
  return (
    <PageWrapper pageKey="team">
      <div className="pt-24">
        <Team />
      </div>
    </PageWrapper>
  );
}
