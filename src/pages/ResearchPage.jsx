import PageHeader from '../components/PageHeader/PageHeader';
import Research from '../components/Research/Research';

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        title="Research"
        subtitle="Current and completed research projects spanning computational neuroscience, AI, and brain-computer interfaces"
      />
      <Research />
    </>
  );
}
