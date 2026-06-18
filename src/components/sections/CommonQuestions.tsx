export default function CommonQuestions() {
  const faqs = [
    {
      question: "Do I have to sign a long-term contract?",
      answer: "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party"
    },
    {
      question: "Can I pay for a whole year?",
      answer: "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage"
    },
    {
      question: "What if I need help?",
      answer: "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 w-full max-w-[1067px] mx-auto">
      <h2 className="text-[#0B132A] text-[40px] md:text-[44px] font-bold mb-14 text-left">
        Common Questions
      </h2>

      <div className="flex flex-col gap-10">
        {faqs.map((faq, index) => (
          <div key={index} className="flex flex-col gap-4 text-left">
            <h3 className="text-[#0B132A] text-xl font-bold">
              {faq.question}
            </h3>
            <p className="text-[#4F5665] text-[16px] leading-[1.8]">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 text-left">
        <button className="border-2 border-[#81C3D7] text-[#2F5377] font-semibold text-lg px-8 py-3 rounded-xl hover:bg-[#81C3D7] hover:text-white transition-colors duration-300">
          More Questions
        </button>
      </div>
    </section>
  );
}
