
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
  slug: string;
  description: string;
  icon: Icon;
  imageId: string;
  details: string;
}

export const services: Service[] = [
  {
    title: "Thiết kế kiến trúc",
    slug: "thiet-ke-kien-truc",
    description: "Giải pháp sáng tạo, tối ưu công năng và thẩm mỹ cho từng không gian sống.",
    icon: HardHat,
    imageId: "service-design",
    details: "Chúng tôi cung cấp các giải pháp thiết kế kiến trúc sáng tạo và bền vững, từ khâu lên ý tưởng sơ bộ đến hoàn thiện bản vẽ thi công chi tiết. Đội ngũ kiến trúc sư tài năng của chúng tôi luôn lắng nghe và biến tầm nhìn của bạn thành hiện thực, đảm bảo sự hài hòa giữa công năng, thẩm mỹ và ngân sách.",
  },
  {
    title: "Thi công xây dựng",
    slug: "thi-cong-xay-dung",
    description: "Tổng thầu uy tín, cam kết tiến độ, chất lượng và an toàn tuyệt đối.",
    icon: CraneIcon,
    imageId: "service-construction",
    details: "Với năng lực tổng thầu, Antcons nhận thi công các loại hình công trình: nhà ở, biệt thự, cao ốc văn phòng, nhà xưởng công nghiệp. Chúng tôi áp dụng quy trình quản lý xây dựng tiên tiến, công nghệ hiện đại và đội ngũ kỹ sư, công nhân lành nghề để đảm bảo chất lượng, tiến độ và an toàn lao động tuyệt đối.",
  },
  {
    title: "Nội thất & Hoàn thiện",
    slug: "noi-that-hoan-thien",
    description: "Giải pháp trọn gói, kiến tạo không gian sống và làm việc đẳng cấp.",
    icon: Paintbrush,
    imageId: "service-interior",
    details: "Dịch vụ hoàn thiện nội thất trọn gói của chúng tôi bao gồm từ thiết kế 3D đến thi công lắp đặt. Chúng tôi hợp tác với các xưởng sản xuất uy tín và các thương hiệu nội thất hàng đầu để mang đến cho bạn một không gian sống và làm việc hoàn hảo, đồng bộ và thể hiện đúng phong cách cá nhân.",
  },
  {
    title: "Tư vấn & Giám sát",
    slug: "tu-van-giam-sat",
    description: "Đảm bảo chất lượng công trình theo đúng tiêu chuẩn kỹ thuật quốc tế.",
    icon: ClipboardList,
    imageId: "service-consulting",
    details: "Đội ngũ kỹ sư giám sát chuyên nghiệp của Antcons sẽ thay mặt chủ đầu tư theo dõi, kiểm tra và đảm bảo mọi hạng mục thi công đều tuân thủ nghiêm ngặt thiết kế, tiêu chuẩn kỹ thuật và hợp đồng đã ký kết. Dịch vụ này giúp đảm bảo chất lượng, ngăn chặn sai sót và mang lại sự yên tâm tuyệt đối.",
  },
  {
    title: "Quản lý dự án",
    slug: "quan-ly-du-an",
    description: "Tối ưu hóa nguồn lực, kiểm soát tiến độ và chi phí, đảm bảo dự án thành công.",
    icon: Users,
    imageId: "service-management",
    details: "Chúng tôi cung cấp dịch vụ quản lý dự án chuyên nghiệp, giúp chủ đầu tư kiểm soát chặt chẽ tiến độ, chi phí và chất lượng công trình một cách hiệu quả. Từ việc lập kế hoạch, điều phối các nhà thầu phụ đến quản lý rủi ro, chúng tôi đảm bảo dự án của bạn đi đúng hướng và thành công.",
  },
  {
    title: "Sửa chữa & Cải tạo",
    slug: "sua-chua-cai-tao",
    description: "Mang lại diện mạo mới và giá trị bền vững cho công trình hiện hữu.",
    icon: Wrench,
    imageId: "service-renovation",
    details: "Dịch vụ sửa chữa và cải tạo của chúng tôi giúp nâng cấp và làm mới các công trình cũ, từ nhà ở, văn phòng đến các cơ sở sản xuất. Chúng tôi đưa ra các giải pháp tối ưu để cải thiện công năng, nâng cao thẩm mỹ và gia tăng giá trị cho bất động sản của bạn.",
  },
];

export const projects = [
  {
    title: "Biệt thự Hiện đại Quận 2",
    slug: "biet-thu-hien-dai-quan-2",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-1",
    description: "Dự án biệt thự sang trọng với thiết kế không gian mở, hồ bơi vô cực và nội thất tinh tế. Antcons đảm nhận vai trò tổng thầu, từ thiết kế kiến trúc, thi công xây dựng đến hoàn thiện nội thất, mang đến một không gian sống đẳng cấp và hài hòa với thiên nhiên.",
    info: {
      area: "450 m²",
      duration: "12 tháng",
      location: "Quận 2, TP.HCM",
    },
    images: ["project-residential-1", "service-interior", "about-main"]
  },
  {
    title: "Tòa nhà Văn phòng The Peak",
    slug: "toa-nha-van-phong-the-peak",
    category: "Cao ốc văn phòng",
    imageId: "project-office-1",
    description: "Là một trong những tòa nhà văn phòng hạng A tại trung tâm thành phố, The Peak sở hữu kiến trúc mặt dựng kính ấn tượng và không gian làm việc hiện đại. Dự án là minh chứng cho năng lực của Antcons trong việc triển khai các công trình quy mô lớn, đòi hỏi kỹ thuật phức tạp.",
    info: {
      area: "12,000 m²",
      duration: "24 tháng",
      location: "Quận 1, TP.HCM",
    },
    images: ["project-office-1", "project-office-2", "hero-slide-2"]
  },
  {
    title: "Nhà máy Chế biến Starlight",
    slug: "nha-may-che-bien-starlight",
    category: "Công trình công nghiệp",
    imageId: "project-industrial-1",
    description: "Dự án nhà xưởng công nghệ cao, đáp ứng các tiêu chuẩn khắt khe về an toàn và sản xuất. Antcons đã áp dụng các giải pháp xây dựng tiên tiến, kết cấu thép tiền chế để tối ưu hóa tiến độ và chi phí, bàn giao công trình vượt mong đợi của chủ đầu tư.",
    info: {
      area: "30,000 m²",
      duration: "18 tháng",
      location: "KCN Sóng Thần, Bình Dương",
    },
    images: ["project-industrial-1", "project-industrial-2", "service-construction"]
  },
  {
    title: "Nhà phố Tân Cổ điển",
    slug: "nha-pho-tan-co-dien",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-2",
    description: "Sự kết hợp hài hòa giữa nét đẹp cổ điển châu Âu và tiện nghi hiện đại. Công trình được đội ngũ Antcons chăm chút trong từng chi tiết, từ những đường phào chỉ tinh xảo đến việc lựa chọn vật liệu cao cấp, tạo nên một không gian sống sang trọng và ấm cúng.",
    info: {
      area: "300 m²",
      duration: "8 tháng",
      location: "Quận 7, TP.HCM",
    },
    images: ["project-residential-2", "service-design", "hero-slide-1"]
  },
  {
    title: "Cải tạo Khách sạn Majestic",
    slug: "cai-tao-khach-san-majestic",
    category: "Hạ tầng & công cộng",
    imageId: "project-infra-1",
    description: "Dự án cải tạo và nâng cấp một trong những khách sạn lâu đời và mang tính biểu tượng của thành phố. Antcons đã thực hiện việc làm mới không gian nội thất, hiện đại hóa hệ thống kỹ thuật mà vẫn giữ trọn vẹn nét đẹp kiến trúc di sản của công trình.",
    info: {
        area: "5,000 m²",
        duration: "10 tháng",
        location: "Quận 1, TP.HCM",
    },
    images: ["project-infra-1", "project-infra-2"]
  },
  {
      title: "Khu phức hợp The Sun",
      slug: "khu-phuc-hop-the-sun",
      category: "Cao ốc văn phòng",
      imageId: "project-office-2",
      description: "Một tổ hợp đa chức năng bao gồm trung tâm thương mại, văn phòng cho thuê và căn hộ cao cấp. Antcons tự hào là nhà thầu chính, góp phần kiến tạo nên một biểu tượng mới cho thành phố Đà Nẵng, một công trình hiện đại và năng động.",
      info: {
          area: "25,000 m²",
          duration: "36 tháng",
          location: "Đà Nẵng",
      },
      images: ["project-office-2", "project-office-1"]
  }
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
    quote: "Đội ngũ Antcons rất chuyên nghiệp và tận tâm. Họ đã biến ngôi nhà mơ ước của chúng tôi thành hiện thực, chất lượng vượt cả mong đợi. Mọi chi tiết đều được chăm chút tỉ mỉ.",
    imageId: "testimonial-1",
  },
  {
    name: "Chị Lê Thị Bích",
    company: "Chủ đầu tư dự án The Villa",
    quote: "Chúng tôi hoàn toàn tin tưởng vào năng lực quản lý dự án và thi công của Antcons. Tiến độ luôn được đảm bảo, an toàn lao động được đặt lên hàng đầu và chất lượng công trình thì không có gì phải bàn cãi.",
    imageId: "testimonial-2",
  },
  {
    name: "Ông John Doe",
    company: "CEO, Starlight Factory",
    quote: "Antcons demonstrated exceptional professionalism and technical expertise throughout the construction of our new factory. They are a reliable partner we would confidently recommend.",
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
        name: "Nguyễn Văn An",
        role: "Tổng Giám đốc",
        imageId: "team-1",
        bio: "Với hơn 20 năm kinh nghiệm trong ngành, ông An dẫn dắt Antcons bằng tầm nhìn chiến lược và cam kết không ngừng về chất lượng."
    },
    {
        name: "Trần Thị Bích",
        role: "Kiến trúc sư trưởng",
        imageId: "team-2",
        bio: "Chuyên gia thiết kế với nhiều giải thưởng danh giá, bà Bích là người thổi hồn vào các công trình, tạo ra những không gian đầy cảm hứng."
    },
    {
        name: "Lê Văn Cường",
        role: "Giám đốc dự án",
        imageId: "team-3",
        bio: "Kinh nghiệm quản lý và điều phối hàng trăm dự án lớn nhỏ, luôn đảm bảo tiến độ, chất lượng và sự hài lòng tuyệt đối của khách hàng."
    },
    {
        name: "Phạm Thị Dung",
        role: "Trưởng phòng Kỹ thuật",
        imageId: "team-4",
        bio: "Am hiểu sâu sắc về giải pháp kỹ thuật và công nghệ mới, bà Dung luôn tìm ra những phương án tối ưu nhất cho mọi công trình."
    }
]

export const newsArticles = [
    {
        title: "Xu hướng xây dựng bền vững lên ngôi năm 2025",
        category: "Xu hướng kiến trúc",
        date: "20/07/2024",
        imageId: "news-1",
        excerpt: "Vật liệu xanh, tiết kiệm năng lượng và giảm thiểu tác động môi trường đang là những yếu tố được quan tâm hàng đầu trong ngành kiến trúc và xây dựng hiện đại."
    },
    {
        title: "5 Kinh nghiệm 'vàng' khi chọn nhà thầu xây dựng",
        category: "Mẹo & kinh nghiệm xây dựng",
        date: "15/07/2024",
        imageId: "news-3",
        excerpt: "Lựa chọn đúng nhà thầu quyết định đến 80% sự thành công của công trình. Dưới đây là những lưu ý quan trọng bạn không thể bỏ qua để tìm được đối tác tin cậy."
    },
    {
        title: "Công nghệ in 3D trong xây dựng: Tương lai đã đến",
        category: "Tin ngành xây dựng",
        date: "10/07/2024",
        imageId: "news-2",
        excerpt: "Công nghệ in 3D đang cách mạng hóa ngành xây dựng toàn cầu, giúp rút ngắn thời gian thi công và tạo ra những kiến trúc phức tạp một cách dễ dàng và hiệu quả."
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

    