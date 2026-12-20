import { FormEvent, useState } from "react";
import {
  Compass,
  HardHat,
  Eye,
  Sofa,
  MessageSquareText,
  Phone,
  Mail,
  MapPin,
  Quote,
  ArrowLeft,
  CheckCircle2,
  Send,
} from "lucide-react";
import {
  ALL_SERVICES,
  TESTIMONIALS,
  BLOG_POSTS,
  COMPANY_INFO,
  ServiceItem,
  BlogPost,
} from "../data/siteData";
import { BlueprintIcon, WhatsAppIcon } from "./Icons";

interface ContentSectionsProps {
  onSelectService: (service: ServiceItem) => void;
  onSelectPost: (post: BlogPost) => void;
}

export function ContentSections({
  onSelectService,
  onSelectPost,
}: ContentSectionsProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("تصميم معماري");
  const [details, setDetails] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const renderIcon = (key: ServiceItem["iconKey"]) => {
    switch (key) {
      case "compass":
        return <Compass className="w-7 h-7 text-[#002277]" />;
      case "blueprint":
        return <BlueprintIcon className="w-7 h-7" />;
      case "builder":
        return <HardHat className="w-7 h-7 text-[#002277]" />;
      case "supervision":
        return <Eye className="w-7 h-7 text-[#002277]" />;
      case "interior":
        return <Sofa className="w-7 h-7 text-[#002277]" />;
      default:
        return <MessageSquareText className="w-7 h-7 text-[#002277]" />;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^\d+]/g, "");
    if (name.trim().length < 2) {
      setFormError("الرجاء إدخال الاسم الكامل.");
      return;
    }
    if (cleanPhone.length < 7) {
      setFormError("الرجاء إدخال رقم هاتف صحيح للتواصل.");
      return;
    }
    if (details.trim().length < 6) {
      setFormError("الرجاء كتابة وصف مختصر عن مشروعك أو استفسارك.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  const whatsappPrefillUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `مرحباً شركة العاقل، أنا ${name || "عميل"}، أرغب في الاستفسار عن خدمة: ${serviceType}.\n${details}`
  )}`;

  return (
    <div className="bg-[#f4f7fc]">
      {/* SERVICES SECTION */}
      <section
        id="services"
        className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16 border-t border-[#022c8f]/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-[28px] sm:text-[32px] font-black text-[#001d6e]">
              خدماتنا الهندسية
            </h2>
            <div className="h-1 w-20 rounded-full bg-gradient-to-l from-[#c90d25] to-[#002277] mt-2" />
            <p className="mt-3 text-[15px] font-semibold text-slate-600 max-w-2xl">
              حلول معمارية وإنشائية متكاملة {COMPANY_INFO.supervision}، تبدأ من دراسة الفكرة والأرض وحتى تسليم المشروع بأعلى درجات الدقة.
            </p>
          </div>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#128c7e] hover:bg-[#0e7468] text-white font-extrabold text-[14px] whitespace-nowrap shrink-0 transition-colors shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>استشارة سريعة عبر واتساب</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALL_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl p-6 shadow-[0_6px_22px_rgba(0,26,102,0.07)] border border-[#022c8f]/8 hover:border-[#022c8f]/25 hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-[#eef4fc] to-[#dde8fa] border border-white shadow-sm flex items-center justify-center shrink-0">
                  {renderIcon(service.iconKey)}
                </div>
                <span className="text-[13px] font-black text-[#022c8f]/35 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-[19px] font-black text-[#001d6e]">
                {service.title}
              </h3>
              <p className="text-[13px] font-bold text-[#c90d25] mt-0.5">
                {service.shortSubtitle}
              </p>
              <p className="text-[14px] text-slate-600 font-medium leading-relaxed mt-3 flex-1">
                {service.description}
              </p>
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="mt-5 inline-flex items-center gap-2 text-[14px] font-extrabold text-[#002277] hover:text-[#c90d25] transition-colors self-start"
              >
                <span>تفاصيل الخدمة</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section
        id="testimonials"
        className="relative py-14 lg:py-16 bg-gradient-to-b from-[#001b6b] via-[#022b8e] to-[#001a66] text-white overflow-hidden"
      >
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#c90d25]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-[28px] sm:text-[32px] font-black">آراء عملائنا</h2>
            <div className="h-1 w-20 rounded-full bg-[#ee1c38] mx-auto mt-2.5" />
            <p className="mt-3 text-[15px] text-sky-100/90 font-semibold">
              ثقة عملائنا وشهاداتهم الحقيقية هي أكبر دليل على التزامنا بالجودة والدقة في كل مشروع
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-white/10 backdrop-blur-sm border border-white/18 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-[#ff4d63] mb-3 opacity-90" />
                  <p className="text-[14.5px] leading-relaxed text-white/95 font-medium">
                    "{item.quote}"
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/15">
                  <div className="text-[15.5px] font-black text-white">{item.name}</div>
                  <div className="text-[12.5px] text-sky-200 font-semibold mt-0.5 flex flex-wrap items-center gap-x-2">
                    <span>{item.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.project}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section
        id="blog"
        className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-[28px] sm:text-[32px] font-black text-[#001d6e]">
            المدونة الهندسية
          </h2>
          <div className="h-1 w-20 rounded-full bg-gradient-to-l from-[#c90d25] to-[#002277] mx-auto mt-2.5" />
          <p className="mt-3 text-[15px] font-semibold text-slate-600">
            نصائح وإرشادات عملية تساعدك على اتخاذ قرارات سليمة قبل وأثناء بناء مشروعك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl overflow-hidden border border-[#022c8f]/10 shadow-[0_6px_22px_rgba(0,26,102,0.07)] flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#dde7f6]">
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[12px] font-bold text-slate-500 mb-2">
                  <span className="text-[#c90d25]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-[17.5px] font-black text-[#001d6e] leading-snug">
                  {post.title}
                </h3>
                <p className="text-[13.5px] text-slate-600 font-medium leading-relaxed mt-2.5 flex-1">
                  {post.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#002277] hover:text-[#c90d25] transition-colors self-start"
                >
                  <span>اقرأ المقال</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 pt-2 pb-16"
      >
        <div className="bg-white rounded-[28px] shadow-[0_14px_40px_rgba(0,26,102,0.1)] border border-[#022c8f]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Right Navy Contact Info Panel */}
          <div className="lg:col-span-5 navy-surface-gloss text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <h2 className="text-[26px] sm:text-[30px] font-black">تواصل معنا الآن</h2>
              <div className="h-1 w-16 rounded-full bg-[#ee1c38] mt-2" />
              <p className="mt-4 text-[14.5px] text-sky-100 leading-relaxed font-medium">
                نسعد باستقبال استفساراتكم وطلبات التصميم والتخطيط والإشراف الهندسي في أي وقت، {COMPANY_INFO.supervision}.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/18 transition-colors border border-white/15"
                >
                  <div className="w-11 h-11 rounded-full red-cta-gloss flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[12px] text-sky-200 font-semibold">
                      اتصال مباشر
                    </div>
                    <div className="text-[18px] font-black tabular-nums" dir="ltr">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/18 transition-colors border border-white/15"
                >
                  <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-md">
                    <WhatsAppIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[12px] text-sky-200 font-semibold">
                      تواصل مباشر عبر واتساب
                    </div>
                    <div className="text-[18px] font-black tabular-nums" dir="ltr">
                      {COMPANY_INFO.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3.5 px-3.5 py-2.5 text-white/95 hover:text-sky-200 transition-colors"
                >
                  <Mail className="w-5 h-5 text-sky-300 shrink-0" />
                  <span className="text-[15px] font-bold" dir="ltr">
                    {COMPANY_INFO.email}
                  </span>
                </a>

                <div className="flex items-center gap-3.5 px-3.5 py-1 text-white/95">
                  <MapPin className="w-5 h-5 text-[#ff4d63] shrink-0" />
                  <span className="text-[15px] font-bold">{COMPANY_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 text-[13px] font-bold text-sky-200">
              {COMPANY_INFO.supervision}
            </div>
          </div>

          {/* Left Interactive Consultation Form */}
          <div className="lg:col-span-7 p-7 sm:p-9">
            {submitted ? (
              <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-[22px] font-black text-[#001d6e]">
                  تم استلام طلبك بنجاح
                </h3>
                <p className="mt-2 text-[14.5px] text-slate-600 font-semibold max-w-md">
                  شكراً لك يا {name}. يمكنك إرسال نفس التفاصيل مباشرة عبر واتساب لتأكيد الموعد بسرعة مع فريق المهندس عبدالعزيز داوؤد.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappPrefillUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#128c7e] hover:bg-[#0e7468] text-white font-extrabold text-[14px]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>إرسال الطلب عبر واتساب</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setDetails("");
                    }}
                    className="px-5 py-3 rounded-full bg-[#eef4fc] hover:bg-[#dfe9f8] text-[#001d6e] font-bold text-[14px]"
                  >
                    إرسال طلب جديد
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-[22px] font-black text-[#001d6e]">
                    اطلب استشارة أو عرض سعر لمشروعك
                  </h3>
                  <p className="text-[13.5px] text-slate-500 font-semibold mt-1">
                    أدخل تفاصيلك وسيتواصل معك فريقنا الهندسي في أقرب وقت
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-red-50 border border-red-200 text-[#9c071b] text-[13.5px] font-bold"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13.5px] font-extrabold text-[#001d6e] mb-1.5"
                    >
                      الاسم الكامل
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: أحمد محمد"
                      className="w-full h-11 px-4 rounded-xl bg-[#f4f7fc] border border-[#cbd7ea] text-[14px] font-semibold text-[#001d6e] focus:outline-none focus:border-[#022c8f] focus:ring-2 focus:ring-[#022c8f]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13.5px] font-extrabold text-[#001d6e] mb-1.5"
                    >
                      رقم الهاتف / الواتساب
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="77XXXXXXX"
                      className="w-full h-11 px-4 rounded-xl bg-[#f4f7fc] border border-[#cbd7ea] text-[14px] font-semibold text-[#001d6e] text-right focus:outline-none focus:border-[#022c8f] focus:ring-2 focus:ring-[#022c8f]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-[13.5px] font-extrabold text-[#001d6e] mb-1.5"
                  >
                    نوع الخدمة المطلوبة
                  </label>
                  <select
                    id="contact-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl bg-[#f4f7fc] border border-[#cbd7ea] text-[14px] font-bold text-[#001d6e] focus:outline-none focus:border-[#022c8f] focus:ring-2 focus:ring-[#022c8f]/15"
                  >
                    <option>تصميم معماري</option>
                    <option>تخطيط ومخططات هندسية</option>
                    <option>بناء وتنفيذ متكامل</option>
                    <option>إشراف هندسي ميداني</option>
                    <option>تصميم داخلي وديكور</option>
                    <option>استشارة فنية وتقدير تكلفة</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-[13.5px] font-extrabold text-[#001d6e] mb-1.5"
                  >
                    تفاصيل المشروع (المساحة، الموقع، عدد الأدوار...)
                  </label>
                  <textarea
                    id="contact-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="اكتب نبذة مختصرة عن مشروعك..."
                    className="w-full p-4 rounded-xl bg-[#f4f7fc] border border-[#cbd7ea] text-[14px] font-semibold text-[#001d6e] focus:outline-none focus:border-[#022c8f] focus:ring-2 focus:ring-[#022c8f]/15 resize-none"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="red-cta-gloss px-7 py-3 rounded-full text-white font-extrabold text-[15px] inline-flex items-center gap-2.5 transition-transform active:scale-[0.98]"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال الطلب</span>
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="px-5 py-3 rounded-full bg-[#eef4fc] hover:bg-[#dfe9f8] text-[#001d6e] font-extrabold text-[14px] inline-flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#022c8f]" />
                    <span dir="ltr" className="tabular-nums">
                      {COMPANY_INFO.phone}
                    </span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
