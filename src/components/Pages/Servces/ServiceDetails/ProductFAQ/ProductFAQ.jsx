const ProductFAQ = ({ faqs = [], productTitle }) => {
  const activeFaqs = (Array.isArray(faqs) ? faqs : []).filter(
    (faq) =>
      (!faq?.status || faq.status === "active") &&
      (faq?.question_en || faq?.question_cn) &&
      (faq?.answer_en || faq?.answer_cn)
  );

  if (activeFaqs.length === 0) {
    return null;
  }

  return (
    <section className="my-8 md:my-14" aria-labelledby="product-faq-heading">
      <div className="main_container">
        <div className="border-y border-[#D9D9D9] py-5 md:py-10 border-dashed">
          <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
            <span className="inline-block px-3 py-1 bg-blue-50 text-[#064a9b] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              Product FAQ
            </span>
            <h2
              id="product-faq-heading"
              className="text-2xl md:text-3xl font-bold text-[#252B42]"
            >
              Frequently Asked Questions
            </h2>
            {productTitle && (
              <p className="text-sm md:text-base text-gray-500 mt-2">
                Common questions about {productTitle}
              </p>
            )}
          </div>

          <div className="product_faq_accordion max-w-4xl mx-auto divide-y divide-gray-200">
            {activeFaqs.map((faq, index) => {
              const question = faq.question_en || faq.question_cn;
              const answer = faq.answer_en || faq.answer_cn;

              return (
                <details
                  key={faq._id || index}
                  open={index === 0}
                  className="group py-1"
                >
                  <summary className="product_faq_summary flex items-center gap-3 py-4 px-2 rounded-lg text-base md:text-lg font-semibold text-[#252B42] hover:bg-slate-50 transition-colors cursor-pointer select-none">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="product_faq_chevron w-5 h-5 text-[#064a9b] shrink-0"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{question}</span>
                  </summary>
                  <div className="pl-10 pr-2 pb-4 pt-1">
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                      {answer}
                    </p>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFAQ;
