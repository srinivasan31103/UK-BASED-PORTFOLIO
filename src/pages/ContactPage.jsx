import PageHeader from '../components/PageHeader/PageHeader';
import Contact from '../components/Contact/Contact';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        subtitle="Get in touch for research collaborations, speaking engagements, or academic enquiries"
      />
      <Contact />
    </>
  );
}
