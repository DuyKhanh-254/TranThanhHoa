export type Assignment = {
  slug: string;
  week: number;
  title: string;
  shortTitle: string;
  description: string;
  pages: number;
  displayPages?: number[];
  pdf: string;
  accent: string;
};

export const assignments: Assignment[] = [
  {
    slug: "week-1",
    week: 1,
    title: "Thao tác cơ bản với tệp tin và thư mục",
    shortTitle: "Tệp tin & thư mục",
    description: "Thực hành tổ chức dữ liệu, tạo cấu trúc thư mục tối ưu và xây dựng quy tắc đặt tên tệp khoa học.",
    pages: 6,
    pdf: "/pdfs/week-1.pdf",
    accent: "#d95786",
  },
  {
    slug: "week-2",
    week: 2,
    title: "Tìm kiếm và đánh giá thông tin học thuật",
    shortTitle: "Thông tin học thuật",
    description: "Tìm kiếm nguồn học thuật, đánh giá độ tin cậy và tổng hợp thông tin phục vụ học tập, nghiên cứu.",
    pages: 11,
    displayPages: [2, 3, 4, 5, 6, 7, 8, 9, 11],
    pdf: "/pdfs/week-2.pdf",
    accent: "#ec789c",
  },
  {
    slug: "week-3",
    week: 3,
    title: "Viết prompt hiệu quả cho các tác vụ học tập",
    shortTitle: "Viết prompt hiệu quả",
    description: "So sánh prompt cơ bản, cải tiến và nâng cao để quan sát cách yêu cầu rõ ràng làm thay đổi kết quả AI.",
    pages: 5,
    pdf: "/pdfs/week-3.pdf",
    accent: "#bb6f9e",
  },
  {
    slug: "week-4",
    week: 4,
    title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    shortTitle: "Hợp tác trực tuyến",
    description: "Minh chứng quá trình tổ chức dự án, phân công nhiệm vụ và phối hợp nhóm bằng công cụ trực tuyến.",
    pages: 2,
    pdf: "/pdfs/week-4.pdf",
    accent: "#e886a8",
  },
  {
    slug: "week-5",
    week: 5,
    title: "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
    shortTitle: "AI & sáng tạo nội dung",
    description: "Xây dựng bộ slide về AI trong dạy và học với sự hỗ trợ của ChatGPT, DALL·E và Canva AI.",
    pages: 9,
    pdf: "/pdfs/week-5.pdf",
    accent: "#c6638c",
  },
  {
    slug: "week-6",
    week: 6,
    title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    shortTitle: "AI có trách nhiệm",
    description: "Tìm hiểu liêm chính học thuật, minh bạch khi dùng AI và những nguyên tắc sử dụng công nghệ có trách nhiệm.",
    pages: 5,
    pdf: "/pdfs/week-6.pdf",
    accent: "#a94c77",
  },
];

export function pageImage(slug: string, page: number) {
  return `/pages/${slug}/page-${page}.webp`;
}

export function assignmentPages(assignment: Assignment) {
  return assignment.displayPages ?? Array.from({ length: assignment.pages }, (_, index) => index + 1);
}
