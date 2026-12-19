import { Link } from 'react-router-dom';
import { ServiceRecordsFirstPage } from '@/app/components/services/ServiceRecordsFirstPage';
import type { ServiceRecordsFirstContent } from '@/app/components/services/ServiceRecordsFirstPage';
import { SEO } from '@/lib/seo';

const content: ServiceRecordsFirstContent = {
  seo: SEO.tmdTreatment,
  breadcrumbLabel: 'TMJ and TMD Screening',
  heading: 'TMJ and Bite Screening Records Review',
  introduction:
    'A records-first discussion for jaw joint, muscle, bite, or movement concerns. Symptoms, history, and existing records can help a clinician decide what needs in-person examination.',
  clinicalBoundary:
    'Jaw tracking, EMG, and bite data are adjunct screening inputs. They do not diagnose TMD or prove causation. Symptoms, history, examination, and appropriate records must be interpreted together by a clinician.',
  records: [
    {
      title: 'Symptom history',
      description: 'When symptoms began, what changes them, and any previous care or injury.',
    },
    {
      title: 'Existing images or reports',
      description: 'Dental or medical reports and imaging only if you already have them.',
    },
    {
      title: 'Jaw and bite records',
      description: 'Jaw tracking, EMG, or bite data only if they were already recorded.',
    },
    {
      title: 'Health information',
      description: 'Relevant conditions, medicines, sleep concerns, and pain history.',
    },
  ],
  faqs: [
    {
      question: 'Can jaw tracking or EMG diagnose TMD?',
      answer:
        'No. Jaw tracking and EMG are adjunct screening inputs. They must be interpreted with symptoms, history, examination, and other appropriate records.',
    },
    {
      question: 'Can bite data prove what caused my symptoms?',
      answer:
        'No. Your clinician considers the symptom history and examination findings when assessing what may be contributing.',
    },
    {
      question: 'Is an online records review a treatment recommendation?',
      answer:
        'No. It is a preliminary screening discussion that can prepare questions for an examination. It is not a diagnosis or treatment decision.',
    },
  ],
};

export default function TmdTreatment() {
  return (
    <ServiceRecordsFirstPage content={content}>
      <section aria-labelledby="conservative-tmd-care" className="max-w-3xl pb-6">
        <h2 id="conservative-tmd-care" className="font-serif text-3xl">
          Conservative care for jaw pain and TMD
        </h2>
        <p className="mt-4 leading-7 text-gray-300">
          The examination helps guide a discussion about options such as jaw exercises, changes to
          clenching and other habits, physical therapy and behavioural support. Some patients may
          also be offered a splint. Care starts with options that avoid lasting changes to the teeth
          or bite. Treatments that make lasting changes require careful justification.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-gold-300">
          <Link to="/services/neuro-bite-splint" className="underline underline-offset-4 hover:text-white">
            Learn about the customized Neuro-Bite splint
          </Link>
          <a href="https://www.nidcr.nih.gov/health-info/tmd" className="underline underline-offset-4 hover:text-white">
            NIDCR guidance on TMD
          </a>
        </p>
      </section>
    </ServiceRecordsFirstPage>
  );
}
