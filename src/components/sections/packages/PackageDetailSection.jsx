import Container from '../../ui/Container';

function CheckIcon({ className = 'text-[#687B28]' }) {
  return (
    <svg
      className={`h-[20px] w-[20px] shrink-0 ${className}`}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 11.0792L9.09417 15L15 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      className="h-[20px] w-[20px] shrink-0 text-[#687B28]"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.63086 14.3692L10 10L14.3692 14.3692M14.3692 5.63086L9.99919 10L5.63086 5.63086"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarRow() {
  return (
    <div className="flex shrink-0 items-center gap-[2px]" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((idx) => (
        <svg
          key={idx}
          className="h-[16px] w-[16px]"
          viewBox="0 0 14 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6.09478 0.34536C6.24446 -0.115296 6.89616 -0.115294 7.04584 0.345361L8.25417 4.06421C8.32111 4.27022 8.51308 4.4097 8.7297 4.4097H12.6399C13.1243 4.4097 13.3257 5.02951 12.9338 5.31421L9.77037 7.61258C9.59513 7.7399 9.5218 7.96559 9.58874 8.1716L10.7971 11.8904C10.9467 12.3511 10.4195 12.7342 10.0276 12.4495L6.8642 10.1511C6.68896 10.0238 6.45166 10.0238 6.27642 10.1511L3.11298 12.4495C2.72112 12.7342 2.19388 12.3511 2.34356 11.8904L3.55189 8.1716C3.61882 7.96559 3.54549 7.7399 3.37025 7.61258L0.206808 5.31421C-0.185049 5.02951 0.0163404 4.4097 0.500702 4.4097H4.41093C4.62754 4.4097 4.81952 4.27022 4.88646 4.06421L6.09478 0.34536Z"
            fill="#FFD700"
          />
        </svg>
      ))}
    </div>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4 text-[#3F4A21]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

function PriceTagIcon() {
  return (
    <svg className="h-[24px] w-[24px] shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.98633 3.70002C9.78333 6.79502 14.3963 0.116025 17.1263 2.54002C18.6963 3.93402 18.1993 7.01403 16.1613 9.02003" stroke="#3D4721" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13.7898 13.984C13.8078 13.649 13.9008 13.037 13.3928 12.572C13.1987 12.4025 12.9721 12.2742 12.7268 12.195C11.6788 11.825 10.3908 13.062 11.3018 14.195C11.7918 14.803 12.1688 14.99 12.1338 15.681C12.1088 16.167 11.6308 16.675 11.0018 16.869C10.4548 17.037 9.8518 16.814 9.4708 16.388C9.0048 15.868 9.0508 15.377 9.0478 15.163M13.3928 12.573L13.9668 11.998M9.5118 16.453L8.9668 16.998" stroke="#3D4721" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.2729 6.63301C19.1979 6.81101 19.4059 7.39501 19.6819 9.01701C19.9309 10.477 20.0009 12.23 20.0009 12.977C19.9756 13.2512 19.8639 13.5104 19.6819 13.717C17.7469 15.745 13.9059 19.575 11.9679 21.477C11.2079 22.157 10.0599 22.172 9.25189 21.548C7.59889 20.061 6.01089 18.38 4.45489 16.863C3.82989 16.057 3.84489 14.913 4.52489 14.154C6.57589 12.027 10.2869 8.38601 12.3809 6.37401C12.5909 6.19401 12.8489 6.08201 13.1239 6.05701C13.5939 6.05701 14.3999 6.12001 15.1859 6.16501" stroke="#3D4721" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TravelersGroupIcon() {
  return (
    <svg className="h-[24px] w-[24px] shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11.9991 10.8C12.9539 10.8 13.8695 10.4207 14.5447 9.74556C15.2198 9.07043 15.5991 8.15475 15.5991 7.19998C15.5991 6.2452 15.2198 5.32952 14.5447 4.65439C13.8695 3.97926 12.9539 3.59998 11.9991 3.59998C11.0443 3.59998 10.1286 3.97926 9.4535 4.65439C8.77837 5.32952 8.39908 6.2452 8.39908 7.19998C8.39908 8.15475 8.77837 9.07043 9.4535 9.74556C10.1286 10.4207 11.0443 10.8 11.9991 10.8ZM7.19908 9.59998C7.19908 10.2365 6.94623 10.8469 6.49614 11.297C6.04605 11.7471 5.4356 12 4.79908 12C4.16256 12 3.55212 11.7471 3.10203 11.297C2.65194 10.8469 2.39908 10.2365 2.39908 9.59998C2.39908 8.96346 2.65194 8.35301 3.10203 7.90292C3.55212 7.45283 4.16256 7.19998 4.79908 7.19998C5.4356 7.19998 6.04605 7.45283 6.49614 7.90292C6.94623 8.35301 7.19908 8.96346 7.19908 9.59998ZM1.78708 18.3912C1.58223 18.2748 1.42882 18.0853 1.35748 17.8608C1.14605 17.176 1.14383 16.4436 1.35112 15.7576C1.5584 15.0715 1.96575 14.4629 2.521 14.0097C3.07624 13.5566 3.75412 13.2794 4.46782 13.2139C5.18151 13.1483 5.89854 13.2972 6.52708 13.6416C5.23511 14.9107 4.42661 16.5909 4.24108 18.3924C4.21388 18.6604 4.22388 18.922 4.27108 19.1772C3.39551 19.1003 2.54752 18.832 1.78708 18.3912ZM19.7271 19.176C20.6026 19.0994 21.4506 18.8315 22.2111 18.3912C22.4155 18.2745 22.5684 18.0851 22.6395 17.8608C22.8513 17.1759 22.8537 16.4434 22.6466 15.7571C22.4394 15.0708 22.0321 14.462 21.4768 14.0086C20.9215 13.5552 20.2435 13.278 19.5296 13.2124C18.8157 13.1468 18.0985 13.2958 17.4699 13.6404C18.763 14.9094 19.5724 16.5901 19.7583 18.3924C19.7853 18.6541 19.7748 18.9184 19.7271 19.1772M21.5991 9.59998C21.5991 10.2365 21.3462 10.8469 20.8961 11.297C20.4461 11.7471 19.8356 12 19.1991 12C18.5626 12 17.9521 11.7471 17.502 11.297C17.0519 10.8469 16.7991 10.2365 16.7991 9.59998C16.7991 8.96346 17.0519 8.35301 17.502 7.90292C17.9521 7.45283 18.5626 7.19998 19.1991 7.19998C19.8356 7.19998 20.4461 7.45283 20.8961 7.90292C21.3462 8.35301 21.5991 8.96346 21.5991 9.59998ZM6.36388 19.428C6.24523 19.3222 6.15327 19.1899 6.0955 19.0418C6.03773 18.8938 6.0158 18.7341 6.03148 18.576C6.18412 17.0994 6.87874 15.7317 7.98107 14.7375C9.08341 13.7432 10.5152 13.1929 11.9997 13.1929C13.4842 13.1929 14.916 13.7432 16.0183 14.7375C17.1206 15.7317 17.8152 17.0994 17.9679 18.576C17.9836 18.7341 17.9616 18.8938 17.9039 19.0418C17.8461 19.1899 17.7541 19.3222 17.6355 19.428C16.0922 20.8278 14.0826 21.6022 11.9991 21.6C9.91573 21.6031 7.90622 20.8285 6.36388 19.428Z" fill="#3D4721" />
    </svg>
  );
}

function ThreeStarsIcon() {
  return (
    <svg className="h-[24px] w-[24px] shrink-0" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.82743 17.618L2.61143 18.862C2.52065 18.9149 2.41554 18.9378 2.31098 18.9277C2.20641 18.9176 2.10768 18.8748 2.02874 18.8055C1.94981 18.7362 1.89466 18.6438 1.87109 18.5414C1.84753 18.439 1.85674 18.3318 1.89743 18.235L2.81843 16.127L1.15843 14.492C1.08667 14.428 1.03637 14.3434 1.01437 14.2498C0.992367 14.1562 0.999732 14.0581 1.03546 13.9688C1.07119 13.8796 1.13356 13.8035 1.21407 13.7509C1.29458 13.6983 1.38933 13.6718 1.48543 13.675H3.39943L4.38443 11.556C4.42566 11.4737 4.48897 11.4044 4.5673 11.3561C4.64563 11.3077 4.73587 11.2821 4.82793 11.2821C4.92 11.2821 5.01024 11.3077 5.08857 11.3561C5.16689 11.4044 5.23021 11.4737 5.27143 11.556L6.25643 13.675H8.16943C8.26538 13.6722 8.35988 13.6988 8.44018 13.7514C8.52049 13.804 8.58272 13.88 8.61848 13.9691C8.65424 14.0581 8.66181 14.156 8.64016 14.2495C8.61852 14.3431 8.5687 14.4277 8.49743 14.492L6.83643 16.127L7.75643 18.238C7.79713 18.3348 7.80634 18.442 7.78278 18.5444C7.75921 18.6468 7.70406 18.7392 7.62512 18.8085C7.54619 18.8778 7.44745 18.9206 7.34289 18.9307C7.23832 18.9408 7.13322 18.9179 7.04243 18.865L4.82743 17.618ZM19.1584 17.618L16.9424 18.862C16.8517 18.9145 16.7467 18.9372 16.6424 18.9268C16.538 18.9165 16.4395 18.8737 16.3608 18.8045C16.2821 18.7353 16.227 18.6431 16.2035 18.5409C16.1799 18.4387 16.189 18.3317 16.2294 18.235L17.1484 16.124L15.4884 14.489C15.416 14.4252 15.3651 14.3405 15.3428 14.2466C15.3205 14.1527 15.3278 14.0542 15.3638 13.9646C15.3997 13.875 15.4626 13.7988 15.5436 13.7464C15.6247 13.694 15.72 13.668 15.8164 13.672H17.7294L18.7144 11.553C18.7556 11.4704 18.8189 11.4009 18.8973 11.3524C18.9758 11.3038 19.0662 11.2781 19.1584 11.2781C19.2507 11.2781 19.3411 11.3038 19.4195 11.3524C19.498 11.4009 19.5613 11.4704 19.6024 11.553L20.5864 13.672H22.4984C22.5948 13.6682 22.69 13.6942 22.771 13.7465C22.852 13.7988 22.9149 13.8749 22.951 13.9643C22.9871 14.0538 22.9947 14.1522 22.9728 14.2461C22.9508 14.34 22.9004 14.4248 22.8284 14.489L21.1684 16.124L22.0884 18.235C22.1284 18.3318 22.1372 18.4387 22.1134 18.5407C22.0896 18.6428 22.0344 18.7348 21.9557 18.8039C21.877 18.873 21.7786 18.9158 21.6744 18.9262C21.5702 18.9366 21.4653 18.9142 21.3744 18.862L19.1584 17.618Z" fill="#FFEF5E" />
      <path d="M12.5616 5.40894L13.7876 7.93494H16.1736C16.2944 7.9294 16.414 7.96146 16.5159 8.0267C16.6178 8.09194 16.6969 8.18715 16.7424 8.29923C16.7879 8.4113 16.7976 8.53473 16.77 8.65252C16.7425 8.77031 16.6791 8.87666 16.5886 8.95694L14.5176 11.1209L15.6646 13.7609C15.7158 13.8818 15.7277 14.0156 15.6986 14.1436C15.6695 14.2716 15.6008 14.3871 15.5023 14.4739C15.4038 14.5606 15.2805 14.6142 15.1499 14.6269C15.0193 14.6397 14.888 14.611 14.7746 14.5449L11.9986 12.9819L9.22461 14.5449C9.11129 14.6108 8.98015 14.6393 8.84971 14.6266C8.71928 14.6138 8.59616 14.5604 8.49777 14.4738C8.39937 14.3872 8.33067 14.2719 8.3014 14.1442C8.27212 14.0164 8.28373 13.8827 8.33461 13.7619L9.48261 11.1219L7.40761 8.95694C7.31728 8.87677 7.25398 8.7706 7.2264 8.65302C7.19882 8.53544 7.2083 8.41221 7.25355 8.30023C7.2988 8.18826 7.3776 8.09303 7.47913 8.02763C7.58066 7.96222 7.69994 7.92984 7.82061 7.93494H10.2116L11.4416 5.40894C11.4953 5.30697 11.5759 5.22161 11.6746 5.16206C11.7733 5.10252 11.8863 5.07104 12.0016 5.07104C12.1169 5.07104 12.2299 5.10252 12.3286 5.16206C12.4273 5.22161 12.5079 5.30697 12.5616 5.40894Z" fill="#FFEF5E" />
      <path d="M8.75934 12.79L13.7313 7.81697L12.5623 5.40897C12.5091 5.30573 12.4284 5.21915 12.3292 5.1587C12.23 5.09826 12.116 5.06628 11.9998 5.06628C11.8837 5.06628 11.7697 5.09826 11.6705 5.1587C11.5713 5.21915 11.4906 5.30573 11.4373 5.40897L10.2073 7.93497H7.81734C7.6971 7.93097 7.57856 7.96414 7.47786 8.02995C7.37715 8.09576 7.29919 8.19102 7.25459 8.30275C7.20998 8.41448 7.20091 8.53724 7.2286 8.65431C7.25629 8.77138 7.31941 8.87707 7.40934 8.95697L9.47934 11.12L8.75934 12.79Z" fill="#FFF9BF" />
      <path d="M17.7294 13.6749L18.7144 11.5559C18.757 11.473 18.8217 11.4034 18.9012 11.3548C18.9808 11.3063 19.0722 11.2806 19.1654 11.2806C19.2587 11.2806 19.3501 11.3063 19.4296 11.3548C19.5092 11.4034 19.5738 11.473 19.6164 11.5559L20.5984 13.6749H22.5114C22.6078 13.6711 22.703 13.6971 22.784 13.7495C22.865 13.8018 22.9279 13.8779 22.964 13.9673C23.0001 14.0567 23.0077 14.1551 22.9858 14.249C22.9638 14.3429 22.9134 14.4278 22.8414 14.4919L21.1804 16.1269L22.1004 18.2389C22.1415 18.3358 22.1509 18.4431 22.1275 18.5456C22.104 18.6482 22.0488 18.7407 21.9697 18.81C21.8906 18.8793 21.7917 18.922 21.687 18.9318C21.5822 18.9417 21.4771 18.9183 21.3864 18.8649L19.1634 17.6149L16.9404 18.8649C16.8498 18.9179 16.7448 18.941 16.6403 18.931C16.5358 18.9209 16.4371 18.8783 16.3582 18.809C16.2794 18.7397 16.2243 18.6474 16.2008 18.5451C16.1773 18.4428 16.1866 18.3357 16.2274 18.2389L16.7544 17.0289M7.24843 17.0399L7.77043 18.2399C7.81089 18.3366 7.81994 18.4436 7.79632 18.5457C7.77269 18.6478 7.71758 18.7399 7.63877 18.8089C7.55997 18.878 7.46145 18.9206 7.35713 18.9306C7.25282 18.9407 7.14798 18.9177 7.05743 18.8649L4.83343 17.6149L2.61143 18.8649C2.52079 18.9183 2.41563 18.9417 2.31091 18.9318C2.2062 18.922 2.10726 18.8793 2.02817 18.81C1.94908 18.7407 1.89388 18.6482 1.8704 18.5456C1.84693 18.4431 1.85639 18.3358 1.89743 18.2389L2.81843 16.1269L1.15843 14.4919C1.08667 14.4279 1.03637 14.3434 1.01437 14.2498C0.992367 14.1562 0.999732 14.0581 1.03546 13.9688C1.07119 13.8795 1.13356 13.8034 1.21407 13.7508C1.29458 13.6983 1.38933 13.6718 1.48543 13.6749H3.39943L4.38443 11.5559C4.42702 11.473 4.49165 11.4034 4.57122 11.3548C4.65079 11.3063 4.74221 11.2806 4.83543 11.2806C4.92866 11.2806 5.02008 11.3063 5.09965 11.3548C5.17921 11.4034 5.24384 11.473 5.28643 11.5559L6.26843 13.6749M12.5624 5.40894L13.7884 7.93494H16.1744C16.2953 7.9294 16.4149 7.96146 16.5167 8.0267C16.6186 8.09194 16.6977 8.18715 16.7432 8.29923C16.7887 8.4113 16.7984 8.53473 16.7708 8.65252C16.7433 8.77031 16.6799 8.87666 16.5894 8.95694L14.5184 11.1209L15.6654 13.7609C15.7167 13.8818 15.7285 14.0156 15.6994 14.1436C15.6703 14.2716 15.6016 14.3871 15.5031 14.4739C15.4047 14.5606 15.2814 14.6142 15.1508 14.6269C15.0201 14.6397 14.8888 14.611 14.7754 14.5449L11.9994 12.9819L9.22543 14.5449C9.11212 14.6108 8.98097 14.6393 8.85054 14.6266C8.72011 14.6138 8.59699 14.5604 8.49859 14.4738C8.4002 14.3872 8.3315 14.2719 8.30222 14.1442C8.27294 14.0164 8.28456 13.8827 8.33543 13.7619L9.48343 11.1219L7.40843 8.95694C7.31811 8.87677 7.25481 8.7706 7.22723 8.65302C7.19964 8.53544 7.20913 8.41221 7.25438 8.30023C7.29963 8.18826 7.37843 8.09303 7.47996 8.02763C7.58149 7.96222 7.70077 7.92984 7.82143 7.93494H10.2124L11.4424 5.40894C11.4962 5.30697 11.5767 5.22161 11.6754 5.16206C11.7741 5.10252 11.8872 5.07104 12.0024 5.07104C12.1177 5.07104 12.2308 5.10252 12.3295 5.16206C12.4281 5.22161 12.5087 5.30697 12.5624 5.40894Z" stroke="#3D4721" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionDivider({ className = 'bg-[#DFE7D1]' }) {
  return <div className={`h-[1px] w-full shrink-0 ${className}`} aria-hidden="true" />;
}

function BookingSummaryCard({ pkg, prefix }) {
  const trustItems = [
    { key: 'guarantee', label: 'Best Price Guarantee', Icon: PriceTagIcon },
    { key: 'travelers', label: '95% Happy Travelers', Icon: TravelersGroupIcon },
    { key: 'rating', label: '4.9/5 User Review', Icon: ThreeStarsIcon },
  ];

  return (
    <div className="rounded-[16px] border border-[#9A9A9A] bg-[#FFFDF5] p-[24px] min-[992px]:rounded-[20px] min-[992px]:px-[24px] min-[992px]:py-[32px]">
      <div className="mb-[28px] flex flex-col items-start gap-[4px]">
        <span
          className="text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
          data-editable={`package-${pkg.slug}-${prefix}price-label`}
        >
          Start from
        </span>
        <div className="flex items-end gap-[4px]">
          <span
            className="text-[24px] font-medium leading-[1.28em] tracking-normal text-[#4D4D4D] min-[576px]:text-[28px] min-[992px]:text-[32px]"
            data-editable={`package-${pkg.slug}-${prefix}price`}
          >
            {pkg.price}
          </span>
          <span
            className="mb-[3px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
            data-editable={`package-${pkg.slug}-${prefix}per-person`}
          >
            Per Person
          </span>
        </div>
      </div>

      <div className="flex flex-col items-start gap-[24px]">
        <a
          href="/contact/"
          className="inline-flex w-full items-center justify-center gap-[12px] rounded-full bg-[#3D4721] py-[8px] pl-[24px] pr-[8px] text-[15px] font-normal leading-[1.2em] text-white no-underline transition-colors duration-300 hover:bg-[#323b1a] min-[576px]:text-[17px] min-[992px]:text-[18px] min-[992px]:leading-[1.44em]"
        >
          <span data-editable={`package-${pkg.slug}-${prefix}enquire-cta`}>Enquire Now</span>
          <span className="inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#F0F2E8]">
            <PhoneIcon />
          </span>
        </a>

        <SectionDivider />

        <ul className="m-0 flex list-none flex-col items-start gap-[12px] p-0">
          {trustItems.map(({ key, label, Icon }) => (
            <li
              key={key}
              className="flex items-center gap-[8px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
            >
              <Icon />
              <span data-editable={`package-${pkg.slug}-${prefix}trust-${key}`}>
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Main package detail section with photo gallery, sticky booking summary,
 * quick facts, overview, 7-day itinerary, inclusions, highlights, and reviews.
 */
function MapPinIcon() {
  return (
    <svg className="h-5 w-5 text-[#687B28]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="h-5 w-5 text-[#687B28]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg className="h-5 w-5 text-[#687B28]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
    </svg>
  );
}

export default function PackageDetailSection({ pkg }) {
  const gallery = pkg.gallery && pkg.gallery.length > 0 ? pkg.gallery : [pkg.image];

  return (
    <section
      id="section"
      data-section-id={`package-detail-${pkg.slug}`}
      className="bg-[#FFFDF5] pb-12 pt-28 min-[576px]:pb-16 min-[576px]:pt-[120px] min-[992px]:pb-20 min-[992px]:pt-[167px]"
    >
      <Container>
        <h1
          className="mb-[32px] text-[32px] font-medium leading-[1.25em] tracking-normal text-[#1A1A1A] min-[576px]:mb-[40px] min-[576px]:text-[40px] min-[576px]:leading-[1.16em] min-[992px]:mb-[56px] min-[992px]:text-[48px] min-[992px]:leading-[1.14em]"
          data-editable={`package-${pkg.slug}-title`}
        >
          {pkg.title}
        </h1>

        <div className="grid grid-cols-1 items-start gap-5 min-[992px]:grid-cols-[8fr_4fr]">
          {/* Left main column */}
          <div className="flex flex-col gap-[16px] min-[576px]:gap-[20px]">
            {/* Main Hero Image */}
            <div className="overflow-hidden rounded-[16px] min-[576px]:rounded-[20px]">
              <img
                src={pkg.image}
                alt={pkg.alt}
                className="aspect-[3/2] w-full object-cover"
                data-editable={`package-${pkg.slug}-hero-image`}
                decoding="async" />
            </div>

            {/* 3x2 Gallery Grid */}
            <div className="grid grid-cols-2 gap-[16px] min-[576px]:grid-cols-3 min-[576px]:gap-[20px]">
              {gallery.map((imgSrc, idx) => (
                <div
                  key={`${imgSrc}-${idx}`}
                  className="overflow-hidden rounded-[16px] min-[576px]:rounded-[20px]"
                >
                  <img
                    src={imgSrc}
                    alt={`${pkg.title} gallery ${idx + 1}`}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    data-editable={`package-${pkg.slug}-gallery-${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>

            {/* Mobile/Tablet Booking Card */}
            <div className="min-[992px]:hidden">
              <BookingSummaryCard pkg={pkg} prefix="mobile-" />
            </div>

            {/* Quick Facts */}
            <div className="reveal-card rounded-[16px] bg-[#F0F2E8] p-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[40px]">
              <div className="grid grid-cols-1 gap-[24px] min-[576px]:gap-[32px] min-[992px]:grid-cols-3 min-[992px]:gap-[16px]">
                <div className="flex items-center gap-[8px]">
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#FFFDF5]">
                    <MapPinIcon />
                  </div>
                  <div className="flex flex-col items-start gap-[4px]">
                    <span
                      className="text-[10px] leading-[1em] text-[#4D4D4D] min-[576px]:text-[12px] min-[576px]:leading-[1.16em]"
                      data-editable={`package-${pkg.slug}-facts-dest-label`}
                    >
                      Destinations
                    </span>
                    <span
                      className="text-[14px] font-medium leading-[1.5em] text-[#1A1A1A] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                      data-editable={`package-${pkg.slug}-facts-dest-value`}
                    >
                      {pkg.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-[8px]">
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#FFFDF5]">
                    <ClockIcon />
                  </div>
                  <div className="flex flex-col items-start gap-[4px]">
                    <span
                      className="text-[10px] leading-[1em] text-[#4D4D4D] min-[576px]:text-[12px] min-[576px]:leading-[1.16em]"
                      data-editable={`package-${pkg.slug}-facts-duration-label`}
                    >
                      Trip Duration
                    </span>
                    <span
                      className="text-[14px] font-medium leading-[1.5em] text-[#1A1A1A] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                      data-editable={`package-${pkg.slug}-facts-duration-value`}
                    >
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-[8px]">
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[#FFFDF5]">
                    <CompassIcon />
                  </div>
                  <div className="flex flex-col items-start gap-[4px]">
                    <span
                      className="text-[10px] leading-[1em] text-[#4D4D4D] min-[576px]:text-[12px] min-[576px]:leading-[1.16em]"
                      data-editable={`package-${pkg.slug}-facts-exp-label`}
                    >
                      Experiences
                    </span>
                    <div className="flex flex-wrap items-center gap-[4px]">
                      {pkg.experiences.map((exp, idx) => (
                        <span
                          key={exp}
                          className="rounded-[4px] bg-[#C7D581] px-[8px] py-[4px] text-[10px] font-normal leading-[1em] text-[#3D4721] min-[576px]:text-[12px] min-[576px]:leading-[1.16em]"
                          data-editable={`package-${pkg.slug}-facts-exp-${idx + 1}`}
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview */}
            <div className="reveal-card flex flex-col items-start gap-[16px] rounded-[16px] bg-[#F0F2E8] p-[24px] min-[576px]:gap-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[40px]">
              <h2
                className="m-0 text-[20px] font-medium leading-[1.2em] text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable={`package-${pkg.slug}-overview-heading`}
              >
                Overview
              </h2>
              <SectionDivider />
              <p
                className="m-0 text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                data-editable={`package-${pkg.slug}-overview-text`}
              >
                {pkg.overview}
              </p>
            </div>

            {/* Itinerary */}
            <div className="reveal-card flex flex-col gap-[16px] rounded-[16px] bg-[#F0F2E8] p-[24px] min-[992px]:gap-[24px] min-[992px]:rounded-[20px] min-[992px]:p-[40px]">
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28em] tracking-normal text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable={`package-${pkg.slug}-itinerary-heading`}
              >
                Itinerary
              </h2>
              <SectionDivider />
              <div className="relative block">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[69px] top-0 h-full w-px bg-[#687B28] min-[576px]:left-[95px]"
                />
                {pkg.itinerary.map((item, idx) => (
                  <div
                    key={item.day}
                    className="flex items-start gap-[18px] py-[20px] min-[576px]:gap-[26px]"
                  >
                    <p
                      className="m-0 w-[46px] shrink-0 text-[16px] font-bold leading-[1.5em] text-[#3D4721] min-[576px]:text-[17px] min-[992px]:w-[64px] min-[992px]:text-[18px] min-[992px]:leading-[1.44em] min-[576px]:w-[64px]"
                      data-editable={`package-${pkg.slug}-day-${idx + 1}-label`}
                    >
                      {item.day}
                    </p>
                    <div
                      aria-hidden="true"
                      className="relative z-10 mt-[7px] h-[11px] w-[11px] shrink-0 rounded-full bg-[#687B28]"
                    />
                    <div className="flex flex-col items-start gap-[4px]">
                      <h3
                        className="m-0 text-[14px] font-bold leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                        data-editable={`package-${pkg.slug}-day-${idx + 1}-title`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="m-0 text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                        data-editable={`package-${pkg.slug}-day-${idx + 1}-desc`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included / Not Included */}
            <div className="reveal-card flex flex-col items-start gap-[40px] rounded-[16px] bg-[#F0F2E8] p-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[40px]">
              <div className="flex w-fit max-w-full flex-col gap-[16px]">
                <h2
                  className="m-0 text-[20px] font-medium leading-[1.28em] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                  data-editable={`package-${pkg.slug}-included-heading`}
                >
                  What’s Included
                </h2>
                <SectionDivider />
                <ul className="m-0 flex list-none flex-col gap-[8px] p-0">
                  {pkg.included.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center gap-[4px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                    >
                      <CheckIcon className="text-[#687B28]" />
                      <span data-editable={`package-${pkg.slug}-included-${idx + 1}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex w-fit max-w-full flex-col gap-[16px]">
                <h2
                  className="m-0 text-[20px] font-medium leading-[1.28em] text-[#343434] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                  data-editable={`package-${pkg.slug}-not-included-heading`}
                >
                  What’s Not Included
                </h2>
                <SectionDivider />
                <ul className="m-0 flex list-none flex-col gap-[8px] p-0">
                  {pkg.notIncluded.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-center gap-[4px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                    >
                      <CrossIcon />
                      <span data-editable={`package-${pkg.slug}-not-included-${idx + 1}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Highlights */}
            <div className="reveal-card flex flex-col items-start gap-[16px] rounded-[16px] bg-[#F0F2E8] p-[24px] min-[576px]:gap-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[40px]">
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28em] text-[#1A1A1A] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable={`package-${pkg.slug}-highlights-heading`}
              >
                Highlights
              </h2>
              <SectionDivider />
              <ul className="m-0 flex list-none flex-col gap-[12px] p-0">
                {pkg.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center gap-[12px] text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#687B28]"
                    />
                    <span data-editable={`package-${pkg.slug}-highlight-${idx + 1}`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Traveler Reviews */}
            <div className="reveal-card flex flex-col items-start gap-[16px] rounded-[16px] bg-[#F0F2E8] p-[24px] min-[576px]:gap-[24px] min-[576px]:rounded-[20px] min-[576px]:p-[40px]">
              <h2
                className="m-0 text-[20px] font-medium leading-[1.28em] text-[#4D4D4D] min-[576px]:text-[24px] min-[992px]:text-[28px]"
                data-editable={`package-${pkg.slug}-reviews-heading`}
              >
                Traveler Reviews
              </h2>
              <SectionDivider className="bg-[#687B28]/55" />
              <div className="grid w-full auto-rows-fr grid-cols-1 gap-[16px] min-[576px]:grid-cols-2">
                {pkg.reviews.map((review, idx) => (
                  <article
                    key={`${review.name}-${idx}`}
                    className="flex h-full flex-col gap-[20px] rounded-[8px] bg-[#FFFDF5] p-[24px] min-[576px]:min-h-[265px] min-[576px]:p-[32px]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-[8px]">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="h-[40px] w-[40px] shrink-0 rounded-full object-cover"
                          data-editable={`package-${pkg.slug}-review-${idx + 1}-avatar`}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="flex flex-col items-start">
                          <span
                            className="text-[16px] font-medium leading-[1.5em] text-[#3D4721] min-[576px]:text-[17px] min-[992px]:text-[18px] min-[992px]:leading-[1.44em]"
                            data-editable={`package-${pkg.slug}-review-${idx + 1}-name`}
                          >
                            {review.name}
                          </span>
                          <span
                            className="text-[10px] font-normal uppercase leading-[1em] text-[#676767] min-[576px]:text-[12px] min-[576px]:leading-[1.16em]"
                            data-editable={`package-${pkg.slug}-review-${idx + 1}-country`}
                          >
                            {review.country}
                          </span>
                        </div>
                      </div>
                      <StarRow />
                    </div>
                    <SectionDivider className="bg-[#687B28]/55" />
                    <p
                      className="m-0 text-[14px] font-normal leading-[1.5em] text-[#4D4D4D] min-[576px]:text-[15px] min-[992px]:text-[16px]"
                      data-editable={`package-${pkg.slug}-review-${idx + 1}-quote`}
                    >
                      {review.quote.startsWith('"') || review.quote.startsWith('“')
                        ? review.quote
                        : `"${review.quote}"`}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right sticky sidebar (Desktop) */}
          <aside className="hidden min-[992px]:sticky min-[992px]:top-[112px] min-[992px]:block">
            <BookingSummaryCard pkg={pkg} prefix="sidebar-" />
          </aside>
        </div>
      </Container>
    </section>
  );
}
