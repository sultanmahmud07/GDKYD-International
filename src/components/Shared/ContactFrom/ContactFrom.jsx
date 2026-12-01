"use client";
import { useId, useState } from "react";
import "./style.css";
import toast from "react-hot-toast";
import NumberAndCountry from "../NumberWithCountry/NumberAndCountry";
import { useRouter } from "next/navigation";
import { createQuery } from "../../../lib/createQuery";

const ContactForm = ({ name, phone, email, product, note }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const router = useRouter();
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const phoneId = `${baseId}-phone`;
  const emailId = `${baseId}-email`;
  const inquiryId = `${baseId}-inquiryAbout`;
  const infoId = `${baseId}-additionalInfo`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsLoading(true);

    try {
      const responseData = await createQuery({
        name: form.name.value,
        phone: phoneNumber,
        email: form.email.value,
        inquiryAbout: form.inquiryAbout.value,
        additionalInfo: form.additionalInfo.value,
      });
      toast.success("Your message was sent successfully!");
      setPhoneNumber("");
      form.reset();
      router.push("/success");
      return responseData;
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "There was an error sending your message."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      id="contact_form"
      onSubmit={handleSubmit}
      className="contact_us_form flex flex-col gap-3 md:gap-5 w-full"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
        <div className="input_item">
          <label
            htmlFor={nameId}
            className="block text-sm md:text-base font-semibold text-[#313131]"
          >
            {name} <span className="text-red-500">*</span>
          </label>
          <input
            id={nameId}
            type="text"
            required
            name="name"
            autoComplete="name"
            placeholder="Name"
            className="w-full h-10 md:h-14"
          />
        </div>
        <div className="input_item">
          <label
            htmlFor={phoneId}
            className="block text-sm md:text-base font-semibold text-[#313131]"
          >
            {phone} <span className="text-red-500">*</span>
          </label>
          <NumberAndCountry
            id={phoneId}
            value={phoneNumber || undefined}
            onChange={(val) => setPhoneNumber(val || "")}
            className="w-full h-10 md:h-14"
          />
        </div>
      </div>
      <div className="input_item">
        <label
          htmlFor={emailId}
          className="block text-sm md:text-base font-semibold text-[#313131]"
        >
          {email} <span className="text-red-500">*</span>
        </label>
        <input
          id={emailId}
          type="email"
          required
          name="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Email"
          className="w-full h-10 md:h-14"
        />
      </div>
      <div className="input_item">
        <label
          htmlFor={inquiryId}
          className="block text-sm md:text-base font-semibold text-[#313131]"
        >
          {product} <span className="text-red-500">*</span>
        </label>
        <select
          id={inquiryId}
          name="inquiryAbout"
          defaultValue=""
          className="w-full h-10 md:h-14"
          required
        >
          <option disabled value="">
            Select one
          </option>
          <option value="Face Mask Machinery">Face Mask Machinery</option>
          <option value="Cosmetic & Life Products Making Machinery">
            Cosmetic &amp; Life Products Making Machinery
          </option>
          <option value="Medical Products Making Machinery">
            Medical Products Making Machinery
          </option>
          <option value="Packaging Machinery">Packaging Machinery</option>
          <option value="Non-Standard Equipment">Non-Standard Equipment</option>
        </select>
      </div>
      <div className="input_item">
        <label
          htmlFor={infoId}
          className="block text-sm md:text-base font-semibold text-[#313131]"
        >
          {note} <span className="text-red-500">*</span>
        </label>
        <textarea
          id={infoId}
          name="additionalInfo"
          required
          placeholder="Special note"
          className="w-full min-h-20 md:min-h-24 py-2"
        />
      </div>
      <div className="flex items-center mt-4 md:mt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="submit-btn inline-block h-10 md:h-12 border-none shadow-md uppercase font-semibold bg-gradient-to-r from-secondary to-neutral hover:bg-gradient-to-r hover:from-neutral hover:to-secondary p-2 cursor-pointer px-3 md:px-12 text-sm rounded text-[#FFFFFF] hover:bg-primary transition disabled:opacity-60"
        >
          {isLoading ? "Loading.." : "SUBMIT MESSAGE"}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
