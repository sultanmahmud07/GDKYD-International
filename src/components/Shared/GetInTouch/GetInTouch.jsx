import GetInTouchContent from "./GetInTouchContent";

const GetInTouch = () => {
  const translations = {
    eyebrow: "Contact With Us",
    title: "Get in touch",
    description: "We invite you to connect with us!",
    callLabel: "CALL ANYTIME",
    wpLabel: "WHATSAPP DIRECT",
    mailLabel: "SEND EMAIL",
    addressLabel: "VISIT OFFICE",
    phoneValue: "+86-13902617335",
    address:
      "No.321 Dongshen Road, Tangxia Town, Dongguan City, Guangdong Province",
  };

  const formLabels = {
    name: "Full name",
    phone: "Phone number",
    email: "Email",
    product: "What is your enquiry about?",
    note: "Additional information",
  };

  return (
    <GetInTouchContent translations={translations} formLabels={formLabels} />
  );
};

export default GetInTouch;
