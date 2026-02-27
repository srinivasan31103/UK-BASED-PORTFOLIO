import PageHeader from '../components/PageHeader/PageHeader';
import Teaching from '../components/Teaching/Teaching';

export default function TeachingPage() {
  return (
    <>
      <PageHeader
        title="Teaching"
        subtitle="Current modules, courses, and student supervision at Imperial College London"
      />
      <Teaching />
    </>
  );
}
