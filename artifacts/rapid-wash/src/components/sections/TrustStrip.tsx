import React from 'react';

export function TrustStrip() {
  return (
    <section className="bg-white border-y border-slate-100 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          
          <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0 first:pt-0">
            <span className="text-4xl lg:text-5xl font-extrabold text-secondary mb-2 tracking-tight">
              5-Star
            </span>
            <span className="text-xl font-bold text-primary mb-1">
              Rated
            </span>
            <span className="text-muted-foreground font-medium">
              In Smith County & Beyond
            </span>
          </div>

          <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
            <span className="text-4xl lg:text-5xl font-extrabold text-secondary mb-2 tracking-tight">
              100%
            </span>
            <span className="text-xl font-bold text-primary mb-1">
              Satisfaction Focused
            </span>
            <span className="text-muted-foreground font-medium">
              We don't leave until you're happy
            </span>
          </div>

          <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
            <span className="text-4xl lg:text-5xl font-extrabold text-secondary mb-2 tracking-tight">
              Local
            </span>
            <span className="text-xl font-bold text-primary mb-1">
              Locally Owned
            </span>
            <span className="text-muted-foreground font-medium">
              Supporting our community
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
