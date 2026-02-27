import PageHeader from '../components/PageHeader/PageHeader';
import Publications from '../components/Publications/Publications';

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        title="Publications"
        subtitle="Selected publications in peer-reviewed journals, conferences, and books"
      />
      <Publications />
    </>
  );
}
