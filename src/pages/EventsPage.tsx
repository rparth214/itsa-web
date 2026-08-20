import Events from '@/components/Events';
import PageWrapper from '@/components/PageWrapper';

export default function EventsPage() {
  return (
    <PageWrapper pageKey="events">
      <div className="pt-24">
        <Events />
      </div>
    </PageWrapper>
  );
}
