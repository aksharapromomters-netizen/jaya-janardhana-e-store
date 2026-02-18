import { Layout } from '@/components/layout/Layout';

export default function TermsConditions() {
  return (
    <Layout>
      <div className="container mx-auto py-8 px-4 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6 text-center">Terms & Conditions</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="mb-4">
            <strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Acceptance of Terms</h2>
            <p>
              By accessing or using the Jaya Janardhana website and services, you agree to be bound by 
              these Terms & Conditions ("Terms"). If you disagree with any part of these terms, you may 
              not access our Service.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Description of Service</h2>
            <p>
              Jaya Janardhana provides an online platform for purchasing traditional pooja essentials, 
              custom pooja kits, and subscription services for regular delivery of religious items. 
              Our Service allows customers to browse products, place orders, and manage subscriptions.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Eligibility</h2>
            <p>
              By using our Service, you represent and warrant that you are at least 18 years old and 
              have the legal capacity to enter into these Terms. If you are using our Service on behalf 
              of an organization, you represent and warrant that you have the authority to bind that 
              organization to these Terms.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Account Registration</h2>
            <p>
              When you create an account with us, you must provide accurate and complete information. 
              You are responsible for maintaining the confidentiality of your account and password and 
              for restricting access to your computer. You agree to accept responsibility for all 
              activities that occur under your account or password.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Product Information</h2>
            <p>
              We strive to provide accurate descriptions and images of our products. However, we do not 
              warrant that product descriptions, prices, or other content on our Service are accurate, 
              complete, reliable, current, or error-free. In the event of an error in pricing or 
              product information, we reserve the right to cancel any orders placed for products 
              listed at incorrect prices.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Ordering and Payment</h2>
            <p>
              By placing an order through our Service, you are making an offer to purchase products 
              subject to these Terms. All orders are subject to acceptance and availability. We reserve 
              the right to refuse or cancel any order for any reason.
            </p>
            <p className="mt-2">
              Payment must be made in full at the time of order placement. We use secure third-party 
              payment processors to handle all transactions. We do not store your payment information 
              on our servers.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Shipping and Delivery</h2>
            <p>
              We aim to process and ship orders within 1-2 business days of receipt. Delivery times 
              vary based on your location and selected shipping method. Risk of loss and title for 
              products pass to you upon our delivery to the carrier.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Subscription Services</h2>
            <p>
              Our subscription services provide regular delivery of pooja essentials. Subscriptions 
              automatically renew at the end of each billing period unless canceled. You may cancel 
              your subscription at any time through your account settings. Canceled subscriptions 
              remain active until the end of the current billing period.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Intellectual Property</h2>
            <p>
              The Service and its original content, features, and functionality are and will remain 
              the exclusive property of Jaya Janardhana and its licensors. Our trademarks and trade 
              dress may not be used in connection with any product or service without our prior 
              written consent.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">User Conduct</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Use the Service for any unlawful purpose</li>
              <li>Interfere with or disrupt the Service</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Transmit viruses or malicious code</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Disclaimer of Warranties</h2>
            <p>
              Our Service is provided on an "AS IS" and "AS AVAILABLE" basis. We disclaim all warranties, 
              express or implied, including merchantability, fitness for a particular purpose, and 
              non-infringement. We do not warrant that our Service will be uninterrupted or error-free.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Limitation of Liability</h2>
            <p>
              In no event shall Jaya Janardhana, its directors, employees, partners, agents, suppliers, 
              or affiliates be liable for any indirect, incidental, special, consequential, or punitive 
              damages, including without limitation, loss of profits, data, use, goodwill, or other 
              intangible losses, resulting from your access to or use of or inability to access or use 
              the Service.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of India, without 
              regard to its conflict of law provisions. Our failure to enforce any right or provision 
              of these Terms will not be considered a waiver of those rights.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
              If a revision is material, we will provide at least 30 days' notice prior to any new terms 
              taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>
          </section>
          
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Contact Information</h2>
            <p>
              If you have any questions about these Terms & Conditions, please contact us:
            </p>
            <ul className="list-disc pl-6 mt-2">
              <li>By email: jayajanardhana99@gmail.com</li>
              <li>By phone: 84311119696</li>
              <li>By visiting: Bhive, Church Street, Bangalore</li>
            </ul>
          </section>
        </div>
      </div>
    </Layout>
  );
}