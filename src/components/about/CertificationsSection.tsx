import Link from "next/link";
import { FileText, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "EMS Certification",
    subtitle: "ISO 14001:2015",
    link: "/About/RIDHISH%20FACTORY%20INFRACON%20PRIVATE%20LIMITED%20EMS.pdf",
    preview: "/About/RIDHISH_FACTORY_INFRACON_PRIVATE_LIMITED_EMS_page-0001.jpg",
  },
  {
    title: "QMS Certification",
    subtitle: "ISO 9001:2015",
    link: "/About/RIDHISH%20FACTORY%20INFRACON%20PRIVATE%20LIMITED%20QMS.pdf",
    preview: "/About/RIDHISH_FACTORY_INFRACON_PRIVATE_LIMITED_QMS_page-0001.jpg",
  },
];

const CertificationsSection = () => {
  return (
    <section className="w-full py-16 bg-(--bg-quinary) overflow-hidden">
      <div className="w-full mx-auto px-4 md:px-10 lg:px-16">
        <div className="text-center mb-12 animate-fadeInUp">
          <span className="text-(--text-brand) font-semibold tracking-wider uppercase text-sm">
            Official Verification
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 font-play text-(--text-secondary)">
            Our Certifications
          </h2>
          <div className="w-20 h-1.5 bg-(--text-brand) mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-10 lg:gap-16">
          {certifications.map((item, index) => (
            <div
              key={index}
              className={`w-full md:max-w-[400px] bg-white rounded-3xl p-4 md:p-6 border border-(--border-gray) hover:border-(--border-brand) shadow-sm hover:shadow-2xl transition-all duration-500 animate-fadeInUp group`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex justify-between items-center mb-5 px-2">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-(--text-secondary) leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-(--text-brand) text-xs font-bold uppercase tracking-wider mt-1">
                    {item.subtitle}
                  </p>
                </div>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-(--bg-brand-soft) text-(--text-brand) rounded-xl hover:bg-(--text-brand) hover:text-white transition-all shadow-sm"
                  title="Open Full PDF"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <div className="w-full h-[400px] bg-white rounded-xl overflow-hidden border border-(--border-gray) shadow-sm relative group">
                <div className="w-full h-full">
                  <img
                    src={item.preview}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                {/* Click overlay to open in new tab */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 bg-black/0 hover:bg-black/5 transition-colors cursor-zoom-in flex items-center justify-center"
                  title="Click to view full size PDF"
                >
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-4 rounded-full shadow-xl">
                    <ExternalLink className="w-6 h-6 text-(--text-brand)" />
                  </div>
                </a>
              </div>

              {/* <div className="mt-5 flex items-center justify-between px-2">
                <div className="flex items-center gap-2 text-(--text-muted) text-xs font-medium uppercase tracking-widest">
                  <FileText className="w-4 h-4" />
                  <span>Interactive Preview</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-[10px] text-(--text-muted) font-bold uppercase">
                    Original Document
                  </span>
                </div>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
