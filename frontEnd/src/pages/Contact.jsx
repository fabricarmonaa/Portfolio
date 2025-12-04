import SectionHeader from '../components/SectionHeader.jsx';
import ContactForm from '../components/ContactForm.jsx';

const ContactPage = () => (
  <div className="max-w-5xl mx-auto space-y-8">
    <SectionHeader
      eyebrow="Contacto"
      title="Cuéntame sobre tu proyecto"
      subtitle="Respondo en menos de 24h. Comparteme contexto, objetivos y plazos para proponerte el mejor plan."
    />
    <ContactForm />
  </div>
);

export default ContactPage;
