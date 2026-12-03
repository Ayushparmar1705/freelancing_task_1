import { useState } from 'react';
import Container from '../../ui/Container';

/**
 * Contact hero and inquiry form section (/contact) matching the live website's
 * centered heading, 800px bordered form container, #F0F2E8 inputs, and #3D4721 submit CTA.
 */
export default function ContactFormSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section
      id="section"
      data-page-id="contact"
      data-section-id="contact-form"
      className="bg-[#FFFDF5] pb-[48px] pt-[130px] min-[576px]:pb-[64px] min-[576px]:pt-[140px] min-[992px]:pb-[80px] min-[992px]:pt-[178px]"
    >
      <Container>
        <div className="mx-auto mb-[40px] flex w-full max-w-[628px] flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h1
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable="contact-hero-title"
          >
            Let’s Plan Your Journey
          </h1>
          <p
            className="mb-0 mt-[8px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:mt-[12px] min-[576px]:text-[15px] min-[992px]:mt-[16px] min-[992px]:text-[16px] min-[992px]:leading-[24px]"
            data-editable="contact-hero-subtitle"
          >
            Have questions about our packages, need a custom trip, or just want to chat with our
            travel experts? We’d love to hear from you.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[800px] rounded-[16px] border border-[#9A9A9A] px-[24px] py-[32px] min-[576px]:p-[40px]">
          <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]" name="Contact">
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="contact-name"
                className="m-0 font-sans text-[14px] font-medium leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable="contact-form-name-label"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                value={formState.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-[8px] border border-transparent bg-[#F0F2E8] p-[16px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] outline-none transition-colors placeholder:text-[#4D4D4D] focus:border-[#687B28] min-[576px]:text-[15px] min-[992px]:text-[16px]"
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="contact-email"
                className="m-0 font-sans text-[14px] font-medium leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable="contact-form-email-label"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                value={formState.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full rounded-[8px] border border-transparent bg-[#F0F2E8] p-[16px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] outline-none transition-colors placeholder:text-[#4D4D4D] focus:border-[#687B28] min-[576px]:text-[15px] min-[992px]:text-[16px]"
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="contact-phone"
                className="m-0 font-sans text-[14px] font-medium leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable="contact-form-phone-label"
              >
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                required
                value={formState.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full rounded-[8px] border border-transparent bg-[#F0F2E8] p-[16px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] outline-none transition-colors placeholder:text-[#4D4D4D] focus:border-[#687B28] min-[576px]:text-[15px] min-[992px]:text-[16px]"
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="contact-message"
                className="m-0 font-sans text-[14px] font-medium leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable="contact-form-message-label"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Start writing here"
                className="min-h-[192px] w-full resize-y rounded-[8px] border border-transparent bg-[#F0F2E8] p-[16px] font-sans text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] outline-none transition-colors placeholder:text-[#4D4D4D] focus:border-[#687B28] min-[576px]:text-[15px] min-[992px]:text-[16px]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-[12px] rounded-full border-0 bg-[#3D4721] px-[24px] py-[12px] font-sans text-[15px] font-normal leading-[1.2em] text-white transition-colors duration-300 hover:bg-[#323b1a] min-[576px]:text-[17px] min-[992px]:text-[18px] min-[992px]:leading-[1.44em]"
            >
              <span data-editable="contact-form-submit">Submit</span>
            </button>

            {submitted && (
              <p
                role="status"
                className="m-0 text-center font-sans text-[14px] font-medium leading-[1.5em] text-[#3D4721] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable="contact-form-success"
              >
                Successfully submitted
              </p>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}

