import React, { useState } from 'react';
import PageHeader from '../components/templates/PageHeader';
import ScopeEstimator from '../components/organisms/ScopeEstimator';
import EventInquiryForm from '../components/organisms/EventInquiryForm';

export default function ContactPage() {
  const [scopeData, setScopeData] = useState({
    participants: 500,
    modules: [],
  });

  return (
    <div>
      <PageHeader
        badge="Direct Operational Engagement"
        title={
          <>
            Plan Your Event & <span className="text-primary font-extrabold">Get an Architecture Blueprint.</span>
          </>
        }
        subtitle="Configure your expected headcount and module requirements below. Submit your parameters to receive a custom execution timeline and direct engineer contact."
      />

      <section className="pb-24 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hero-animate-1">
            <div className="lg:col-span-5">
              <ScopeEstimator onScopeChange={setScopeData} />
            </div>
            <div className="lg:col-span-7">
              <EventInquiryForm scopeData={scopeData} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
