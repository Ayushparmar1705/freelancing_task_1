import Container from '../../ui/Container';

function PhoneIcon({ className = '' }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M8.82667 14.3867C10.7467 18.16 13.84 21.2533 17.6133 23.1733L20.5467 20.24C20.92 19.8667 21.44 19.76 21.9067 19.9067C23.4 20.4 25 20.6667 26.6667 20.6667C27.0203 20.6667 27.3594 20.8071 27.6095 21.0572C27.8595 21.3072 28 21.6464 28 22V26.6667C28 27.0203 27.8595 27.3594 27.6095 27.6095C27.3594 27.8595 27.0203 28 26.6667 28C20.6551 28 14.8897 25.6119 10.6389 21.3611C6.38809 17.1103 4 11.3449 4 5.33333C4 4.97971 4.14048 4.64057 4.39052 4.39052C4.64057 4.14048 4.97971 4 5.33333 4H10C10.3536 4 10.6928 4.14048 10.9428 4.39052C11.1929 4.64057 11.3333 4.97971 11.3333 5.33333C11.3333 7 11.6 8.6 12.0933 10.0933C12.24 10.56 12.1333 11.08 11.76 11.4533L8.82667 14.3867Z"
        fill="#394218"
      />
    </svg>
  );
}

function EmailIcon({ className = '' }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M2 11.5601V23.0001C2 24.0609 2.42143 25.0783 3.17157 25.8285C3.92172 26.5786 4.93913 27.0001 6 27.0001H26C27.0609 27.0001 28.0783 26.5786 28.8284 25.8285C29.5786 25.0783 30 24.0609 30 23.0001V11.5601L18.096 18.8841C17.4657 19.2719 16.7401 19.4772 16 19.4772C15.2599 19.4772 14.5343 19.2719 13.904 18.8841L2 11.5601Z"
        fill="#394218"
      />
      <path
        d="M30 9.21067V9C30 7.93913 29.5786 6.92172 28.8284 6.17157C28.0783 5.42143 27.0609 5 26 5H6C4.93913 5 3.92172 5.42143 3.17157 6.17157C2.42143 6.92172 2 7.93913 2 9V9.21067L14.952 17.1813C15.2672 17.3752 15.63 17.4779 16 17.4779C16.37 17.4779 16.7328 17.3752 17.048 17.1813L30 9.21067Z"
        fill="#394218"
      />
    </svg>
  );
}

function AddressIcon({ className = '' }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.0147 29.5121C15.0147 29.5121 5.33203 21.3574 5.33203 13.3334C5.33203 10.5044 6.45584 7.79133 8.45623 5.79094C10.4566 3.79055 13.1697 2.66675 15.9987 2.66675C18.8277 2.66675 21.5408 3.79055 23.5412 5.79094C25.5416 7.79133 26.6654 10.5044 26.6654 13.3334C26.6654 21.3574 16.9827 29.5121 16.9827 29.5121C16.444 30.0081 15.5574 30.0028 15.0147 29.5121ZM15.9987 18.0001C16.6115 18.0001 17.2184 17.8794 17.7846 17.6449C18.3507 17.4103 18.8652 17.0666 19.2985 16.6332C19.7319 16.1999 20.0756 15.6855 20.3101 15.1193C20.5447 14.5531 20.6654 13.9463 20.6654 13.3334C20.6654 12.7206 20.5447 12.1137 20.3101 11.5476C20.0756 10.9814 19.7319 10.4669 19.2985 10.0336C18.8652 9.60024 18.3507 9.2565 17.7846 9.02198C17.2184 8.78746 16.6115 8.66675 15.9987 8.66675C14.761 8.66675 13.574 9.15841 12.6989 10.0336C11.8237 10.9088 11.332 12.0957 11.332 13.3334C11.332 14.5711 11.8237 15.7581 12.6989 16.6332C13.574 17.5084 14.761 18.0001 15.9987 18.0001Z"
        fill="#394218"
      />
    </svg>
  );
}

function OfficeHoursIcon({ className = '' }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16.0013 2.66675C23.3653 2.66675 29.3346 8.63608 29.3346 16.0001C29.3346 23.3641 23.3653 29.3334 16.0013 29.3334C8.6373 29.3334 2.66797 23.3641 2.66797 16.0001C2.66797 8.63608 8.6373 2.66675 16.0013 2.66675ZM16.0013 8.00008C15.6477 8.00008 15.3085 8.14056 15.0585 8.39061C14.8084 8.64065 14.668 8.97979 14.668 9.33341V16.0001C14.668 16.3537 14.8086 16.6928 15.0586 16.9427L19.0586 20.9427C19.3101 21.1856 19.6469 21.32 19.9965 21.317C20.3461 21.3139 20.6805 21.1737 20.9277 20.9265C21.1749 20.6793 21.3152 20.3449 21.3182 19.9953C21.3212 19.6457 21.1868 19.3089 20.944 19.0574L17.3346 15.4481V9.33341C17.3346 8.97979 17.1942 8.64065 16.9441 8.39061C16.6941 8.14056 16.3549 8.00008 16.0013 8.00008Z"
        fill="#394218"
      />
    </svg>
  );
}

const CONTACT_ITEMS = [
  {
    key: 'phone',
    label: 'Phone',
    value: '+61 2 8412 3900',
    href: 'tel:+61284123900',
    Icon: PhoneIcon,
  },
  {
    key: 'email',
    label: 'Email',
    value: 'hello@solaratravels.com',
    href: 'mailto:hello@solaratravels.com',
    Icon: EmailIcon,
  },
  {
    key: 'address',
    label: 'Address',
    value: 'Suite 402, 85 George Street, Sydney NSW 2000',
    href: null,
    Icon: AddressIcon,
  },
  {
    key: 'hours',
    label: 'Office Hours',
    value: 'Mon – Fri, 9:00 AM – 6:00 PM',
    href: null,
    Icon: OfficeHoursIcon,
  },
];

/**
 * Direct Contact Info section (/contact) displaying the centered heading
 * and 2x2 grid of #F0F2E8 contact cards matching the live layout and spacing.
 */
export default function DirectContactSection() {
  return (
    <section
      id="section-1"
      data-page-id="contact"
      data-section-id="contact-info"
      className="reveal-section bg-[#FFFDF5] py-[48px] min-[576px]:py-[64px] min-[992px]:py-[80px]"
    >
      <Container>
        <div className="mb-[40px] flex flex-col items-center justify-center text-center min-[576px]:mb-[48px] min-[992px]:mb-[64px]">
          <h2
            className="m-0 text-[40px] font-medium leading-[1.14em] tracking-normal text-[#1A1A1A] min-[576px]:text-[48px] min-[576px]:leading-[1.16em] min-[992px]:text-[56px] min-[992px]:leading-[1.14em]"
            data-editable="contact-info-heading"
          >
            Direct Contact Info
          </h2>
        </div>

        <div className="mx-auto grid w-full max-w-[820px] grid-cols-1 gap-[20px] min-[576px]:grid-cols-2">
          {CONTACT_ITEMS.map(({ key, label, value, href, Icon }) => (
            <div
              key={key}
              className="reveal-card flex cursor-pointer flex-col justify-between gap-[54px] rounded-[20px] bg-[#F0F2E8] p-[32px] min-[576px]:gap-[78px] min-[576px]:p-[40px] min-[992px]:gap-[116px]"
            >
              <div className="flex items-center gap-[8px]">
                <Icon className="h-[28px] w-[28px] shrink-0 min-[992px]:h-[24px] min-[992px]:w-[24px]" />
                <p
                  className="m-0 cursor-pointer font-sans text-[18px] font-medium italic leading-[1.3em] text-[#3D4721]"
                  data-editable={`contact-info-${key}-label`}
                >
                  {label}
                </p>
              </div>

              {href ? (
                <a
                  href={href}
                  className="m-0 cursor-pointer font-sans text-[20px] font-medium leading-[1.28em] text-[#343434] no-underline min-[576px]:text-[24px] min-[992px]:text-[16px]"
                >
                  <span data-editable={`contact-info-${key}-value`}>{value}</span>
                </a>
              ) : (
                <p
                  className="m-0 cursor-pointer font-sans text-[20px] font-medium leading-[1.28em] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[16px]"
                  data-editable={`contact-info-${key}-value`}
                >
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
