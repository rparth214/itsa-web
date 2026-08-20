import Faculty from '@/components/Faculty';
import PageWrapper from '@/components/PageWrapper';

export default function FacultyPage() {
  return (
    <PageWrapper pageKey="faculty">
      <div className="pt-24">
        <Faculty />
      </div>
    </PageWrapper>
  );
}
