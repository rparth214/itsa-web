import Gallery from '@/components/Gallery';
import PageWrapper from '@/components/PageWrapper';

export default function GalleryPage() {
  return (
    <PageWrapper pageKey="gallery">
      <div className="pt-24">
        <Gallery />
      </div>
    </PageWrapper>
  );
}
