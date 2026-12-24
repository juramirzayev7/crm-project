import { images } from "../../config/appConfigImages";

/**
 * Login sahifasining o'ng ustuni: rasm, indigo overlay va motivatsion matn.
 * Rasm yuklanmasa, pastdagi gradient ko'rinadi va matn o'qiladi.
 */
export default function LoginVisual() {
  return (
    <div className="relative hidden overflow-hidden bg-[#312e81] lg:block">
      <img
        src={images.loginHero}
        alt="O'quv markazidagi dars jarayoni"
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(49,46,129,0.55) 0%, rgba(49,46,129,0.78) 55%, rgba(30,27,75,0.92) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(520px circle at 85% 15%, rgba(129,140,248,0.45), transparent 60%), radial-gradient(460px circle at 10% 90%, rgba(56,189,248,0.3), transparent 60%)",
        }}
      />

      <div className="relative flex h-full flex-col justify-end p-10 xl:p-14">
        <blockquote className="max-w-md">
          <p className="text-[24px] leading-[1.3] font-semibold tracking-tight text-white xl:text-[28px]">
            Har bir o&apos;quvchi — sizning keyingi muvaffaqiyat tarixingiz.
          </p>
          <p className="mt-3 text-[13.5px] leading-6 text-indigo-100/90">
            Guruhlar, davomat, to&apos;lovlar va murojaatlar bir tizimda.
            Kuningizni rejalashtirish osonroq bo&apos;ladi.
          </p>
        </blockquote>

        <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
          <div className="flex -space-x-2">
            {[12, 32, 45].map((id) => (
              <img
                key={id}
                src={`https://i.pravatar.cc/64?img=${id}`}
                alt=""
                loading="lazy"
                className="size-8 rounded-full object-cover ring-2 ring-[#312e81]"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ))}
          </div>
          <p className="text-[11.5px] leading-4 text-indigo-100/80">
            O&apos;quvchilar va o&apos;qituvchilar bitta tizimda
          </p>
        </div>
      </div>
    </div>
  );
}
