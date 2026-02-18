import { Layout } from '@/components/layout/Layout';

export default function PrivacyPolicy() {
  return (
    <Layout>
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Privacy Policy</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="mb-4">
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Introduction</h2>
            <p>
              Jaya Janardhana ("we", "us", or "our") operates the Jaya Janardhana website and mobile application 
              (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure 
              of personal data when you use our Service and the choices you have associated with that data.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Information Collection and Use</h2>
            <p>
              We collect several different types of information for various purposes to provide and improve our 
              Service to you. Personal data may include, but is not limited to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Your name, email address, phone number</li>
              <li>Billing and shipping addresses</li>
              <li>Payment information (processed securely through trusted third-party payment processors)</li>
              <li>Order history and preferences</li>
              <li>Communication preferences and customer support interactions</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Types of Data Collected</h2>
            <h3 className="font-medium mb-2">Personal Data</h3>
            <p>
              While using our Service, we may ask you to provide us with certain personally identifiable 
              information that can be used to contact or identify you ("Personal Data"). This includes your 
              name, email address, postal address, phone number, and other information as required for 
              processing orders and providing customer service.
            </p>
            
            <h3 className="font-medium mt-4 mb-2">Usage Data</h3>
            <p>
              We may also collect information about how the Service is accessed and used ("Usage Data"). 
              This Usage Data may include information such as your computer's Internet Protocol address 
              (IP address), browser type, browser version, the pages of our Service that you visit, the 
              time and date of your visit, the time spent on those pages, unique device identifiers, 
              and other diagnostic data.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Use of Data</h2>
            <p>We use the collected data for various purposes:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>To provide and maintain our Service</li>
              <li>To process transactions and send related information</li>
              <li>To provide customer support and respond to inquiries</li>
              <li>To monitor the usage of our Service</li>
              <li>To detect, prevent, and address technical issues</li>
              <li>To provide updates and promotional offers with your consent</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Security of Data</h2>
            <p>
              The security of your data is important to us. We employ appropriate physical, electronic, 
              and administrative procedures to safeguard and secure the information we collect. However, 
              no method of transmission over the Internet or method of electronic storage is 100% secure.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Service Providers</h2>
            <p>
              We may employ third-party companies and individuals to facilitate our Service, provide 
              the Service on our behalf, perform Service-related services, or assist us in analyzing 
              how our Service is used. These third parties have access to your Personal Data only to 
              perform these tasks on our behalf and are obligated not to disclose or use it for any 
              other purpose.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Disclosure of Data</h2>
            <p>
              We may disclose your personal data in the good faith belief that such action is necessary 
              to comply with a legal obligation, protect and defend our rights or property, prevent 
              or investigate possible wrongdoing in connection with the Service, or protect the personal 
              safety of users or the public.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Children's Privacy</h2>
            <p>
              Our Service does not address anyone under the age of 13. We do not knowingly collect 
              personally identifiable information from anyone under 13 years of age. If you are a parent 
              or guardian and you are aware that your child has provided us with personal data, please 
              contact us. If we become aware that we have collected personal data from children without 
              verification of parental consent, we take steps to remove that information from our servers.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by 
              posting the new Privacy Policy on this page and updating the "Last updated" date. You are 
              advised to review this Privacy Policy periodically for any changes. Changes to this Privacy 
              Policy are effective when they are posted on this page.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>By email: jayajanardhana99@gmail.com</li>
              <li>By phone: 84311119696</li>
              <li>By visiting this page on our website: Bhive, Church Street, Bangalore</li>
            </ul>
          </section>
        </div>
      </div>
    </Layout>
  );
}