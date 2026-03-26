import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Marcus T.',
    location: 'Henrico, VA',
    text: 'Dexter and his team did an incredible job on our driveway and walkways. They looked brand new when he was done. Extremely professional, showed up on time, and the price was very fair. Will definitely use again.',
    rating: 5,
  },
  {
    name: 'Patricia W.',
    location: 'Chesterfield, VA',
    text: "I've used several pressure washing companies over the years, but Grants Pressure Washing is by far the best. The difference on our vinyl siding was night and day. Our house looks like it was just painted. Highly recommend!",
    rating: 5,
  },
  {
    name: 'James & Linda R.',
    location: 'Short Pump, VA',
    text: 'We hired Dexter to clean our deck and fence before a family gathering. The results were amazing — the wood looked better than when it was first installed. Very careful with our landscaping too. Top-notch service.',
    rating: 5,
  },
  {
    name: 'Keisha M.',
    location: 'Richmond, VA',
    text: 'Our commercial building exterior was looking rough after a few years. Dexter gave us a very competitive quote and the results exceeded expectations. Our tenants even commented on how great the building looks. Five stars!',
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block text-orange-600 font-semibold text-sm tracking-wider uppercase mb-3">
            Testimonials
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-wash-950 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Maintaining a 5.0 rating across HomeAdvisor and Angi with hundreds
            of satisfied customers in the Richmond area.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-orange-400 text-orange-400"
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-slate-700 leading-relaxed mb-6 italic">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-wash-950 rounded-full flex items-center justify-center">
                  <span className="text-orange-400 font-bold text-sm">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <span className="block text-sm font-semibold text-wash-950">
                    {review.name}
                  </span>
                  <span className="block text-xs text-slate-500">
                    {review.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
