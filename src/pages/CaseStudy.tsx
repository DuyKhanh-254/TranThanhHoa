import { motion } from "motion/react";

export default function CaseStudy() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
      <header className="py-stack-md text-center">
        <div className="inline-block bg-secondary-fixed text-primary px-4 py-1 rounded-full font-label-md text-label-md mb-4 kawaii-shadow">UI/UX Case Study</div>
        <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary mb-stack-sm">Ứng dụng Quản lý Thú cưng Kawaii Pet</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-stack-md">Một giải pháp mềm mại, đáng yêu giúp người dùng dễ dàng theo dõi sức khỏe và lịch trình của thú cưng, mang lại cảm giác vui vẻ và chuyên nghiệp.</p>
        <div className="w-full h-64 md:h-[500px] rounded-xl overflow-hidden kawaii-shadow relative bg-surface-container-lowest mt-stack-md kawaii-transition kawaii-shadow-hover">
          <img className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiOH2QlS6mIL-_Ah8lhgrvD8KVwzc2vaL-y_UJiNfrM7A4q4ZpgVusno3P1dpNaf8SI9IfbFs9i4yxNvCkHbe0i74fMoisfA_XFMu3ON3-HMBbDf_loKYiSFDibBmWhnW0rJF5o6rhoCaYJK9C1ZjcgupujrX9WBNa4Dd_R9fwrQ1xJgsE6NlfJAoUE3cLZqHt1Gmx0lQWj2m3kQ52eFZ5dU8XILFVJGAigU7wOSWagduQzuoIsJK9qA" alt="Case Study Hero" />
        </div>
      </header>

      <section className="py-stack-md grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="md:col-span-1">
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-sm">Mục tiêu Dự án</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Tạo ra một trải nghiệm người dùng không chỉ hữu ích mà còn mang lại niềm vui qua từng tương tác nhỏ nhất.</p>
        </div>
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-surface-container-lowest p-6 rounded-xl kawaii-shadow kawaii-transition kawaii-shadow-hover">
            <span className="material-symbols-outlined text-primary-container text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Cảm xúc Tích cực</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Mang lại cảm giác ấm áp, thân thiện qua thiết kế Soft Minimalist và màu sắc pastel.</p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl kawaii-shadow kawaii-transition kawaii-shadow-hover">
            <span className="material-symbols-outlined text-primary-container text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Dễ Dàng Sử Dụng</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Giao diện trực quan, luồng tác vụ đơn giản giúp người dùng không bị choáng ngợp bởi thông tin.</p>
          </div>
        </div>
      </section>

      <section className="py-stack-lg">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-center text-primary mb-stack-md">Quy trình Thực hiện</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[250px]">
          <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-8 kawaii-shadow kawaii-transition kawaii-shadow-hover flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 bg-secondary-fixed text-primary px-3 py-1 rounded-full font-label-md text-label-md">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
                01. Research
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Thấu hiểu Người dùng</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Phân tích hành vi của những người yêu thú cưng trẻ tuổi, phát hiện nhu cầu về một ứng dụng không khô khan như hồ sơ y tế thông thường.</p>
            </div>
          </div>
          
          <div className="md:col-span-4 bg-surface-container-lowest rounded-xl overflow-hidden kawaii-shadow kawaii-transition kawaii-shadow-hover relative group">
            <div className="absolute inset-0 bg-primary/10 z-10 p-6 flex flex-col">
              <div className="inline-flex items-center gap-2 mb-4 bg-surface-container-lowest text-primary px-3 py-1 rounded-full w-max font-label-md text-label-md kawaii-shadow">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>edit</span>
                02. Sketch
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mt-auto bg-surface-container-lowest/80 backdrop-blur p-2 rounded-lg">Wireframing</h3>
            </div>
            <img className="object-cover w-full h-full absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6jvrrdDEUQSL7a8LOl4Gv8f-eMQ4qnJ-iVIVurHkZgSO8-Eyd0BW0BcjCC9Bx_c3A3zCnWbm0GkHc4LxYnMkj7bZGiI4TWX8wGWXAPdnYH8m0oEyrurjOUzqh-Vo-BZEmeFsBVl1zUYjKL2LmKI2Awf6m0Yjr6qnSu0ZH8mPl4K_lrIRrrPOf4xBYJnixga0iRNsbbTfAS_jFqlbH5TRT_LzeE30K6Egp9JqcFJKieq5PBtqAfuJkyg" alt="Wireframing" />
          </div>

          <div className="md:col-span-12 bg-surface-container-lowest rounded-xl p-8 kawaii-shadow kawaii-transition kawaii-shadow-hover flex flex-col md:flex-row gap-8 items-center h-auto md:h-[400px]">
            <div className="md:w-1/2">
              <div className="inline-flex items-center gap-2 mb-4 bg-primary text-on-primary px-3 py-1 rounded-full font-label-md text-label-md">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                03. Final Design
              </div>
              <h3 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">Giao diện Hoàn chỉnh</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary-container mt-1">spark</span>
                  <span className="font-body-md text-body-md text-on-surface-variant">Sử dụng không gian trắng (whitespace) rộng rãi để nội dung dễ thở.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary-container mt-1">spark</span>
                  <span className="font-body-md text-body-md text-on-surface-variant">Các thành phần UI dạng viên thuốc (pill-shaped) tạo cảm giác "squishy" dễ thương.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary-container mt-1">spark</span>
                  <span className="font-body-md text-body-md text-on-surface-variant">Hiệu ứng đổ bóng lớp (Tonal Layering) với sắc hồng nhạt tinh tế.</span>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2 h-64 md:h-full w-full rounded-lg overflow-hidden relative kawaii-shadow">
              <img className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaeak9KoNDD4cdRu1lb9sDimkdstSwiIr6Imw-UDXwtgpIZXS4AJLCvGRSu7U4PbMvhMC-gAGyEy4T7-KaXUD-Txr4oAdk-iaFUu9pNQ-_fLMcPin-XUADTGmH8gt4vH8qJD4UOhs2x6YnRqkccFlxR9_O9t-b03t-RHq_sna2drmosMfCzD6OyVep2THdylwreznRgbebVHXWjilBYbIvLBXR_BpM0b72mWX798ZuwpD6zZxdl5wRFQ" alt="Final Design" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-stack-md">
        <div className="bg-primary/5 rounded-[3rem] p-8 md:p-12 text-center kawaii-shadow">
          <span className="material-symbols-outlined text-primary text-6xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-sm">Kết quả Đạt được</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto mb-8">Dự án đã định hình thành công một phong cách thiết kế "Kawaii Professional", kết hợp giữa tính thẩm mỹ cao và sự thân thiện, tạo tiền đề cho các sản phẩm số hướng tới người dùng yêu thích sự nhẹ nhàng, tích cực.</p>
          <div className="flex justify-center gap-4">
            <button className="bg-primary-container text-white rounded-full px-8 py-3 font-label-md text-label-md hover:scale-105 transition-transform cubic-bezier(0.34,1.56,0.64,1) active:scale-95 kawaii-shadow kawaii-shadow-hover">Xem Prototype</button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
