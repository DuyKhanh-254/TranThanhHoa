import { motion } from "motion/react";

export default function Services() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
      <section className="text-center mb-stack-lg">
        <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary mb-stack-sm">Dịch Vụ Thiết Kế</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Biến ý tưởng của bạn thành hiện thực với những thiết kế mang đậm phong cách Kawaii đáng yêu, chuyên nghiệp và đầy cảm hứng.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        <article className="bg-surface-container-lowest rounded-xl p-stack-md kawaii-shadow kawaii-shadow-hover transition-all duration-300 flex flex-col h-full">
          <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-stack-sm text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '32px' }}>web</span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-unit">Thiết kế UI/UX</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-stack-md flex-grow">
            Thiết kế giao diện người dùng trực quan, thân thiện và tối ưu hóa trải nghiệm. Phong cách thiết kế mềm mại, hiện đại giúp ứng dụng hoặc website của bạn nổi bật và thu hút.
          </p>
          <div className="mt-auto">
            <div className="inline-block bg-secondary-fixed px-4 py-2 rounded-full font-label-md text-label-md text-primary mb-stack-sm">
              Từ $500
            </div>
            <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Wireframing & Prototyping</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Visual Design (Figma)</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Design System</li>
            </ul>
          </div>
        </article>

        <article className="bg-surface-container-lowest rounded-xl p-stack-md kawaii-shadow kawaii-shadow-hover transition-all duration-300 flex flex-col h-full lg:translate-y-[-20px]">
          <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-stack-sm text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '32px' }}>brush</span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-unit">Thiết kế Logo & Branding</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-stack-md flex-grow">
            Xây dựng bộ nhận diện thương hiệu độc đáo, mang đậm dấu ấn cá nhân. Dịch vụ bao gồm thiết kế logo, bảng màu, typography và các yếu tố đồ họa đồng bộ.
          </p>
          <div className="mt-auto">
            <div className="inline-block bg-secondary-fixed px-4 py-2 rounded-full font-label-md text-label-md text-primary mb-stack-sm">
              Từ $300
            </div>
            <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Custom Logo Design</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Brand Guidelines</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Stationery Design</li>
            </ul>
          </div>
        </article>

        <article className="bg-surface-container-lowest rounded-xl p-stack-md kawaii-shadow kawaii-shadow-hover transition-all duration-300 flex flex-col h-full">
          <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-stack-sm text-primary">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: '32px' }}>draw</span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-unit">Minh họa Kawaii</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-stack-md flex-grow">
            Vẽ minh họa nhân vật, icon, hoặc bối cảnh theo phong cách dễ thương (Kawaii) phong cách Nhật Bản. Phù hợp cho sách, bao bì, hoặc nội dung truyền thông xã hội.
          </p>
          <div className="mt-auto">
            <div className="inline-block bg-secondary-fixed px-4 py-2 rounded-full font-label-md text-label-md text-primary mb-stack-sm">
              Từ $150 / Illustration
            </div>
            <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Character Design</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Custom Icons & Stickers</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[16px]">spark</span> Social Media Assets</li>
            </ul>
          </div>
        </article>
      </div>

      <div className="mt-stack-lg bg-primary-fixed rounded-xl p-stack-lg text-center kawaii-shadow relative overflow-hidden">
        <div className="absolute top-[-20px] left-[-20px] w-32 h-32 bg-white/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-[-20px] right-[-20px] w-48 h-48 bg-white/20 rounded-full blur-2xl"></div>
        <h2 className="font-headline-lg text-headline-lg text-on-primary-container mb-stack-sm relative z-10">Sẵn sàng bắt đầu dự án mới?</h2>
        <p className="font-body-lg text-body-lg text-on-primary-container/80 max-w-xl mx-auto mb-stack-md relative z-10">
          Hãy cùng nhau tạo ra những sản phẩm thiết kế không chỉ đẹp mắt mà còn mang lại trải nghiệm tuyệt vời cho người dùng.
        </p>
        <button className="bg-primary-container text-white font-label-md text-label-md px-8 py-4 rounded-full transition-transform cubic-bezier(0.34,1.56,0.64,1) hover:scale-105 shadow-[0px_8px_20px_rgba(250,127,170,0.3)] relative z-10">
          Nhận báo giá chi tiết
        </button>
      </div>
    </motion.div>
  );
}
