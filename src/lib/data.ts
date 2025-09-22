import {
  HardHat,
  Paintbrush,
  ClipboardList,
  Users,
  Building2,
  Home,
  Factory,
  Landmark,
  Icon,
  MessageCircle,
  PenTool,
  FileText,
  Construction,
  Key,
  Calendar,
  Building,
  ThumbsUp,
  ShieldCheck,
  Award,
  Gem,
  LifeBuoy,
  CircleCheckBig,
  Wrench
} from "lucide-react";
import { CraneIcon } from "@/components/icons";

export const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/services", label: "Dịch vụ" },
  { href: "/projects", label: "Dự án" },
  { href: "/news", label: "Tin tức" },
  { href: "/clients", label: "Khách hàng" },
  { href: "/contact", label: "Liên hệ" },
];

type Service = {
  title: string;
  description: string;
  icon: Icon;
  imageId: string;
  details: string;
}

export const services: Service[] = [
  {
    title: "Thiết kế kiến trúc",
    description: "Giải pháp sáng tạo, tối ưu công năng, thẩm mỹ.",
    icon: HardHat,
    imageId: "service-design",
    details: "Chúng tôi cung cấp các giải pháp thiết kế kiến trúc sáng tạo và bền vững, từ khâu lên ý tưởng sơ bộ đến hoàn thiện bản vẽ thi công chi tiết. Đội ngũ kiến trúc sư tài năng của chúng tôi luôn lắng nghe và biến tầm nhìn của bạn thành hiện thực.",
  },
  {
    title: "Thi công xây dựng",
    description: "Cam kết tiến độ, chất lượng và an toàn tuyệt đối.",
    icon: CraneIcon,
    imageId: "service-construction",
    details: "Với năng lực và kinh nghiệm dày dặn, Antcons nhận tổng thầu thi công các loại hình công trình: nhà ở, biệt thự, cao ốc văn phòng, nhà xưởng công nghiệp. Chúng tôi cam kết chất lượng, tiến độ và an toàn lao động tuyệt đối.",
  },
  {
    title: "Nội thất & Hoàn thiện",
    description: "Giải pháp trọn gói, mang lại không gian đẳng cấp.",
    icon: Paintbrush,
    imageId: "service-interior",
    details: "Dịch vụ hoàn thiện nội thất trọn gói của chúng tôi bao gồm từ thiết kế 3D đến thi công lắp đặt, mang đến cho bạn một không gian sống và làm việc hoàn hảo, đồng bộ và thể hiện đúng phong cách cá nhân.",
  },
  {
    title: "Tư vấn & Giám sát",
    description: "Đảm bảo chất lượng theo đúng tiêu chuẩn kỹ thuật.",
    icon: ClipboardList,
    imageId: "service-consulting",
    details: "Đội ngũ kỹ sư giám sát chuyên nghiệp của Antcons sẽ thay mặt chủ đầu tư theo dõi, kiểm tra và đảm bảo mọi hạng mục thi công đều tuân thủ nghiêm ngặt thiết kế, tiêu chuẩn kỹ thuật và hợp đồng đã ký kết.",
  },
  {
    title: "Quản lý dự án",
    description: "Tối ưu hóa nguồn lực, đảm bảo dự án thành công.",
    icon: Users,
    imageId: "service-management",
    details: "Cung cấp dịch vụ quản lý dự án chuyên nghiệp, giúp chủ đầu tư kiểm soát tiến độ, chi phí và chất lượng công trình một cách hiệu quả, từ khi khởi công đến lúc bàn giao.",
  },
  {
    title: "Sửa chữa & Cải tạo",
    description: "Mang lại diện mạo mới cho công trình hiện hữu.",
    icon: Wrench,
    imageId: "service-renovation",
    details: "Dịch vụ sửa chữa và cải tạo của chúng tôi giúp nâng cấp và làm mới các công trình cũ, từ nhà ở, văn phòng đến các cơ sở sản xuất, mang lại giá trị và công năng sử dụng mới.",
  },
];

export const projects = [
  {
    title: "Biệt thự Hiện đại Quận 2",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-1",
    info: {
      area: "450 m²",
      duration: "12 tháng",
      location: "Quận 2, TP.HCM",
    },
    images: ["project-residential-1", "service-interior", "about1"]
  },
  {
    title: "Tòa nhà Văn phòng The Peak",
    category: "Cao ốc văn phòng",
    imageId: "project-office-1",
    info: {
      area: "12,000 m²",
      duration: "24 tháng",
      location: "Quận 1, TP.HCM",
    },
    images: ["project-office-1", "project-office-2", "about2"]
  },
  {
    title: "Nhà máy Chế biến Starlight",
    category: "Công trình công nghiệp",
    imageId: "project-industrial-1",
    info: {
      area: "30,000 m²",
      duration: "18 tháng",
      location: "KCN Sóng Thần, Bình Dương",
    },
    images: ["project-industrial-1", "project-industrial-2", "service-construction"]
  },
  {
    title: "Nhà phố Tân Cổ điển",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-2",
    info: {
      area: "300 m²",
      duration: "8 tháng",
      location: "Quận 7, TP.HCM",
    },
    images: ["project-residential-2", "service-design", "hero-1"]
  },
    {
    title: "Cầu vượt bộ hành An Sương",
    category: "Hạ tầng & công cộng",
    imageId: "project-infra-1",
    info: {
      area: "Dài 250m",
      duration: "6 tháng",
      location: "Quận 12, TP.HCM",
    },
    images: ["project-infra-1", "project-infra-2"]
  },
];

export const projectCategories = [
    { name: "Tất cả", icon: null },
    { name: "Nhà ở & biệt thự", icon: Home },
    { name: "Cao ốc văn phòng", icon: Building2 },
    { name: "Công trình công nghiệp", icon: Factory },
    { name: "Hạ tầng & công cộng", icon: Landmark }
]

export const featuredProjects = projects.slice(0, 3);

export const testimonials = [
  {
    name: "Anh Trần Văn An",
    company: "Giám đốc, Công ty ABC",
    quote: "Đội ngũ Antcons rất chuyên nghiệp và tận tâm. Họ đã biến ngôi nhà mơ ước của chúng tôi thành hiện thực, chất lượng vượt cả mong đợi.",
    imageId: "testimonial-1",
  },
  {
    name: "Chị Lê Thị Bích",
    company: "Chủ đầu tư dự án The Villa",
    quote: "Chúng tôi hoàn toàn tin tưởng vào năng lực quản lý dự án và thi công của Antcons. Tiến độ nhanh, an toàn và chất lượng đảm bảo.",
    imageId: "testimonial-2",
  },
  {
    name: "Ông John Doe",
    company: "CEO, Starlight Factory",
    quote: "Antcons demonstrated exceptional professionalism and technical expertise throughout the construction of our new factory. Highly recommended.",
    imageId: "testimonial-3",
  },
];

export const partners = [
  { name: "Vingroup", imageId: "partner-vingroup" },
  { name: "Novaland", imageId: "partner-novaland" },
  { name: "SunGroup", imageId: "partner-sungroup" },
  { name: "Partner A", imageId: "partner-other1" },
  { name: "Partner B", imageId: "partner-other2" },
];

export const teamMembers = [
    {
        name: "Nguyễn Văn A",
        role: "Tổng Giám đốc",
        imageId: "team-1",
        bio: "Hơn 20 năm kinh nghiệm trong lĩnh vực quản lý và xây dựng. Dẫn dắt Antcons với tầm nhìn trở thành thương hiệu hàng đầu Việt Nam."
    },
    {
        name: "Trần Thị B",
        role: "Kiến trúc sư trưởng",
        imageId: "team-2",
        bio: "Chuyên gia thiết kế các công trình kiến trúc hiện đại, bền vững. Đã đoạt nhiều giải thưởng uy tín trong và ngoài nước."
    },
    {
        name: "Lê Văn C",
        role: "Giám đốc dự án",
        imageId: "team-3",
        bio: "Quản lý và điều phối hàng trăm dự án lớn nhỏ, luôn đảm bảo tiến độ, chất lượng và sự hài lòng của khách hàng."
    },
    {
        name: "Phạm Thị D",
        role: "Trưởng phòng Kỹ thuật",
        imageId: "team-4",
        bio: "Am hiểu sâu sắc về các giải pháp kỹ thuật và công nghệ mới, tối ưu hóa chi phí và hiệu quả cho mọi công trình."
    }
]

export const newsArticles = [
    {
        title: "Xu hướng xây dựng bền vững lên ngôi năm 2025",
        category: "Xu hướng kiến trúc",
        date: "20/07/2024",
        imageId: "news-1",
        excerpt: "Vật liệu xanh, tiết kiệm năng lượng và giảm thiểu tác động môi trường đang là những yếu tố được quan tâm hàng đầu trong ngành..."
    },
    {
        title: "5 Kinh nghiệm 'vàng' khi chọn nhà thầu xây dựng",
        category: "Mẹo & kinh nghiệm xây dựng",
        date: "15/07/2024",
        imageId: "news-3",
        excerpt: "Lựa chọn đúng nhà thầu quyết định đến 80% sự thành công của công trình. Dưới đây là những lưu ý bạn không thể bỏ qua..."
    },
    {
        title: "Công nghệ in 3D trong xây dựng: Tương lai đã đến",
        category: "Tin ngành xây dựng",
        date: "10/07/2024",
        imageId: "news-2",
        excerpt: "Công nghệ in 3D đang cách mạng hóa ngành xây dựng, giúp rút ngắn thời gian thi công và tạo ra những kiến trúc phức tạp một cách dễ dàng."
    }
]

export const workflowSteps = [
  {
    icon: MessageCircle,
    title: "Tư vấn & Tiếp nhận",
    description: "Lắng nghe nhu cầu, tư vấn giải pháp sơ bộ và tiếp nhận thông tin dự án từ khách hàng.",
  },
  {
    icon: PenTool,
    title: "Thiết kế & Báo giá",
    description: "Phát triển phương án thiết kế chi tiết và lập dự toán, báo giá minh bạch, rõ ràng.",
  },
  {
    icon: FileText,
    title: "Ký kết hợp đồng",
    description: "Thống nhất các điều khoản, ký kết hợp đồng thi công để đảm bảo quyền lợi đôi bên.",
  },
  {
    icon: Construction,
    title: "Triển khai Thi công",
    description: "Tổ chức thi công chuyên nghiệp, giám sát chặt chẽ, đảm bảo an toàn và tiến độ.",
  },
    {
    icon: CircleCheckBig,
    title: "Nghiệm thu & Hoàn thiện",
    description: "Kiểm tra chất lượng công trình, hoàn thiện các chi tiết cuối cùng trước khi bàn giao.",
  },
  {
    icon: Key,
    title: "Bàn giao & Bảo hành",
    description: "Bàn giao công trình đúng hẹn và kích hoạt chính sách bảo hành, bảo trì dài hạn.",
  },
];

export const achievements = [
  {
    icon: Calendar,
    value: 10,
    label: "Năm kinh nghiệm",
    suffix: "+"
  },
  {
    icon: Building,
    value: 200,
    label: "Công trình đã hoàn thành",
    suffix: "+"
  },
  {
    icon: Users,
    value: 50,
    label: "Đối tác chiến lược",
    suffix: "+"
  },
  {
    icon: ThumbsUp,
    value: 95,
    label: "Khách hàng hài lòng",
    suffix: "%"
  },
];

export const commitments = [
  {
    icon: ShieldCheck,
    title: "An toàn lao động tuyệt đối",
    description: "Tuân thủ nghiêm ngặt các quy định về an toàn, đảm bảo môi trường làm việc an toàn cho tất cả mọi người.",
  },
  {
    icon: Award,
    title: "Bảo hành công trình dài hạn",
    description: "Cung cấp chính sách bảo hành rõ ràng, minh bạch, đồng hành cùng khách hàng sau khi bàn giao.",
  },
  {
    icon: Gem,
    title: "Sử dụng vật liệu chính hãng",
    description: "Cam kết sử dụng vật liệu đúng chủng loại, nguồn gốc xuất xứ rõ ràng, chất lượng đảm bảo.",
  },
  {
    icon: LifeBuoy,
    title: "Tư vấn miễn phí trọn đời",
    description: "Sẵn sàng hỗ trợ, tư vấn mọi vấn đề liên quan đến công trình ngay cả sau khi đã hết thời gian bảo hành.",
  },
];
