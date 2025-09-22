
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
    details: `
      <h2>Quy Trình Thiết Kế Toàn Diện</h2>
      <p>Dịch vụ thiết kế kiến trúc của Antcons không chỉ dừng lại ở việc tạo ra những bản vẽ đẹp, mà là quá trình kiến tạo nên những không gian sống và làm việc thực sự tối ưu, bền vững và mang đậm dấu ấn cá nhân. Quy trình của chúng tôi bắt đầu bằng việc lắng nghe sâu sắc ý tưởng và nhu cầu của bạn, từ đó phát triển thành các phương án mặt bằng công năng, phối cảnh 3D trực quan và cuối cùng là bộ hồ sơ thiết kế kỹ thuật thi công chi tiết.</p>
      <h2>Am Hiểu Chuyên Sâu & Sáng Tạo Vượt Bậc</h2>
      <p>Chúng tôi am hiểu các quy chuẩn xây dựng, các giải pháp vật liệu mới và xu hướng kiến trúc đương đại để đảm bảo mỗi công trình là sự kết hợp hoàn hảo giữa thẩm mỹ, công năng, phong thủy và hiệu quả kinh tế. Đội ngũ kiến trúc sư của chúng tôi luôn tìm tòi, sáng tạo để đưa ra những giải pháp đột phá, tối ưu hóa không gian và ánh sáng tự nhiên, mang lại trải nghiệm sống đẳng cấp cho gia chủ.</p>
    `,
  },
  {
    title: "Thi công xây dựng",
    slug: "thi-cong-xay-dung",
    description: "Tổng thầu uy tín, cam kết tiến độ, chất lượng và an toàn tuyệt đối.",
    icon: CraneIcon,
    imageId: "service-construction",
    details: `
      <h2>Tổng Thầu Uy Tín & Chuyên Nghiệp</h2>
      <p>Với vai trò tổng thầu thi công, Antcons tự tin đảm nhận trọn vẹn việc hiện thực hóa bản vẽ thiết kế thành công trình thực tế. Năng lực của chúng tôi trải dài trên nhiều loại hình dự án, từ nhà phố, biệt thự, cao ốc văn phòng cho đến nhà xưởng công nghiệp quy mô lớn.</p>
      <h2>Quản Lý Chất Lượng Nghiêm Ngặt</h2>
      <p>Chúng tôi áp dụng hệ thống quản lý chất lượng nghiêm ngặt theo tiêu chuẩn ISO, kết hợp với đội ngũ kỹ sư giám sát giàu kinh nghiệm và công nhân lành nghề. Mỗi công đoạn, từ xử lý nền móng, xây dựng phần thô đến hoàn thiện chi tiết, đều được kiểm soát chặt chẽ để đảm bảo công trình không chỉ đẹp mà còn bền vững, an toàn tuyệt đối và đúng tiến độ cam kết. An toàn lao động là ưu tiên số một trên mọi công trường của chúng tôi.</p>
    `,
  },
  {
    title: "Nội thất & Hoàn thiện",
    slug: "noi-that-hoan-thien",
    description: "Giải pháp trọn gói, kiến tạo không gian sống và làm việc đẳng cấp.",
    icon: Paintbrush,
    imageId: "service-interior",
    details: `
      <h2>Giải Pháp "Chìa Khóa Trao Tay"</h2>
      <p>Một công trình chỉ thực sự hoàn hảo khi không gian nội thất được chăm chút tỉ mỉ. Antcons cung cấp giải pháp hoàn thiện nội thất 'chìa khóa trao tay', đồng bộ từ phong cách thiết kế đến chất lượng thi công. Dù bạn yêu thích phong cách hiện đại, tối giản, tân cổ điển hay industrial, đội ngũ thiết kế của chúng tôi sẽ tạo ra những không gian 3D sống động, giúp bạn hình dung rõ nét về tổ ấm tương lai.</p>
      <h2>Chất Lượng Tinh Xảo</h2>
      <p>Chúng tôi có hệ thống xưởng sản xuất và đối tác cung cấp vật liệu uy tín, đảm bảo từng sản phẩm đồ gỗ, từng chi tiết trang trí đều đạt đến độ tinh xảo cao nhất, mang lại một không gian sống đẳng cấp, tiện nghi và thể hiện rõ cá tính của chủ nhân.</p>
    `,
  },
  {
    title: "Tư vấn & Giám sát",
    slug: "tu-van-giam-sat",
    description: "Đảm bảo chất lượng công trình theo đúng tiêu chuẩn kỹ thuật quốc tế.",
    icon: ClipboardList,
    imageId: "service-consulting",
    details: `
      <h2>Người "Bảo Vệ" Quyền Lợi Cho Chủ Đầu Tư</h2>
      <p>Đối với các chủ đầu tư không có nhiều kinh nghiệm trong xây dựng, việc kiểm soát chất lượng nhà thầu là một thách thức. Dịch vụ tư vấn và giám sát của Antcons ra đời để trở thành 'cánh tay phải' đắc lực, bảo vệ quyền lợi và chất lượng công trình cho bạn.</p>
      <h2>Quy Trình Giám Sát Chặt Chẽ</h2>
      <p>Đội ngũ kỹ sư giám sát độc lập của chúng tôi sẽ thay mặt bạn làm việc tại công trường, kiểm tra chất lượng vật liệu đầu vào, giám sát quy trình thi công của nhà thầu, đảm bảo mọi thứ đều tuân thủ đúng bản vẽ thiết kế và tiêu chuẩn kỹ thuật. Dịch vụ này giúp bạn ngăn ngừa các sai sót tiềm ẩn, tránh phát sinh chi phí không đáng có và đảm bảo chất lượng công trình ở mức cao nhất.</p>
    `,
  },
  {
    title: "Quản lý dự án",
    slug: "quan-ly-du-an",
    description: "Tối ưu hóa nguồn lực, kiểm soát tiến độ và chi phí, đảm bảo dự án thành công.",
    icon: Users,
    imageId: "service-management",
    details: `
      <h2>Đơn Giản Hóa Sự Phức Tạp</h2>
      <p>Quản lý một dự án xây dựng đòi hỏi sự phối hợp phức tạp giữa nhiều bên, từ thiết kế, nhà thầu, nhà cung cấp đến các cơ quan chức năng. Dịch vụ quản lý dự án chuyên nghiệp của Antcons giúp bạn đơn giản hóa quá trình này, giải phóng bạn khỏi những lo toan thường nhật.</p>
      <h2>Tối Ưu Hóa & Hiệu Quả</h2>
      <p>Chúng tôi sẽ thay bạn lập kế hoạch tổng thể, điều phối công việc, quản lý dòng tiền, kiểm soát tiến độ và xử lý mọi vấn đề phát sinh. Bằng cách áp dụng các công cụ quản lý hiện đại như BIM và kinh nghiệm thực tiễn, chúng tôi giúp tối ưu hóa nguồn lực, đảm bảo dự án hoàn thành đúng ngân sách, đúng thời hạn và đạt chất lượng như kỳ vọng.</p>
    `,
  },
  {
    title: "Sửa chữa & Cải tạo",
    slug: "sua-chua-cai-tao",
    description: "Mang lại diện mạo mới và giá trị bền vững cho công trình hiện hữu.",
    icon: Wrench,
    imageId: "service-renovation",
    details: `
      <h2>"Thổi Hồn" Cho Không Gian Cũ</h2>
      <p>Thời gian và quá trình sử dụng có thể làm công trình xuống cấp hoặc không còn phù hợp với nhu cầu hiện tại. Dịch vụ sửa chữa và cải tạo của Antcons giúp 'thổi một luồng sinh khí mới' vào không gian cũ của bạn, biến những điều không thể thành có thể.</p>
      <h2>Giải Pháp Toàn Diện & Tiết Kiệm</h2>
      <p>Chúng tôi thực hiện từ các công việc nhỏ như sơn mới, chống thấm, sửa chữa hệ thống điện nước, đến các dự án lớn như thay đổi công năng, cơi nới không gian, hay làm mới hoàn toàn mặt tiền. Với sự khảo sát kỹ lưỡng và tư vấn tận tâm, chúng tôi sẽ đưa ra giải pháp cải tạo thông minh, tiết kiệm chi phí và giúp nâng cao giá trị bất động sản của bạn một cách bền vững.</p>
    `,
  },
];

export const projects = [
  {
    title: "Biệt thự Hiện đại Quận 2",
    slug: "biet-thu-hien-dai-quan-2",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-1",
    description: "Dự án là một biệt thự sang trọng tọa lạc tại khu vực Thảo Điền, Quận 2, được thiết kế theo phong cách hiện đại với không gian mở, tối đa hóa ánh sáng tự nhiên và tầm nhìn ra khu vườn xanh mát. Yêu cầu của chủ đầu tư là một không gian sống vừa đẳng cấp, tinh tế, vừa ấm cúng và gần gũi với thiên nhiên. Antcons đã đảm nhận vai trò tổng thầu từ khâu thiết kế kiến trúc, thi công xây dựng đến hoàn thiện nội thất. Giải pháp của chúng tôi tập trung vào việc sử dụng vật liệu cao cấp như đá marble, gỗ tự nhiên và kính khổ lớn. Điểm nhấn của công trình là hồ bơi vô cực trên tầng thượng và hệ thống smart home điều khiển toàn bộ ngôi nhà, mang lại một trải nghiệm sống tiện nghi và thời thượng.",
    info: {
      area: "450 m²",
      duration: "12 tháng",
      location: "Quận 2, TP.HCM",
    },
    images: ["project-residential-1", "service-interior", "hero-slide-3"]
  },
  {
    title: "Tòa nhà Văn phòng The Peak",
    slug: "toa-nha-van-phong-the-peak",
    category: "Cao ốc văn phòng",
    imageId: "project-office-1",
    description: "The Peak là một tòa nhà văn phòng hạng A tọa lạc tại vị trí đắc địa ở Quận 1. Thách thức của dự án là tạo ra một biểu tượng kiến trúc hiện đại, bền vững và tối ưu hóa không gian làm việc. Antcons đã áp dụng các giải pháp tiên tiến như mặt dựng kính Double Glazing cản nhiệt, hệ thống điều hòa trung tâm VRV tiết kiệm năng lượng và hệ thống quản lý tòa nhà thông minh (BMS). Kiến trúc của The Peak gây ấn tượng mạnh với các đường nét mạnh mẽ, dứt khoát và không gian sảnh lobby sang trọng. Dự án không chỉ là một nơi làm việc lý tưởng mà còn là minh chứng cho năng lực của Antcons trong việc triển khai các công trình quy mô lớn, đòi hỏi kỹ thuật phức tạp và tiêu chuẩn chất lượng quốc tế.",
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
    description: "Dự án nhà xưởng sản xuất công nghệ cao này đòi hỏi những tiêu chuẩn cực kỳ khắt khe về an toàn, vệ sinh và môi trường theo chuẩn GMP. Antcons đã tư vấn và áp dụng giải pháp xây dựng nhà thép tiền chế để tối ưu hóa tiến độ và chi phí. Sàn nhà xưởng được thi công bằng bê tông siêu phẳng, phủ epoxy chống tĩnh điện. Hệ thống PCCC tự động và hệ thống xử lý nước thải hiện đại được lắp đặt để đảm bảo an toàn và tuân thủ các quy định về môi trường. Công trình đã được bàn giao vượt tiến độ 2 tuần, giúp chủ đầu tư nhanh chóng đưa dây chuyền sản xuất vào hoạt động, thể hiện sự chuyên nghiệp và hiệu quả của Antcons trong lĩnh vực xây dựng công nghiệp.",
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
    description: "Công trình là sự giao thoa tinh tế giữa vẻ đẹp lãng mạn của kiến trúc cổ điển châu Âu và sự tiện nghi của lối sống hiện đại. Đội ngũ kiến trúc sư và kỹ sư của Antcons đã nghiên cứu kỹ lưỡng để tạo ra một không gian sống sang trọng, ấm cúng với các chi tiết phào chỉ, hoa văn được chế tác thủ công tinh xảo. Nội thất được lựa chọn kỹ lưỡng từ các thương hiệu cao cấp, đồng bộ với phong cách kiến trúc. Mặc dù mang dáng vẻ cổ điển, ngôi nhà vẫn được trang bị đầy đủ các thiết bị thông minh và giải pháp không gian tối ưu, đáp ứng hoàn hảo nhu cầu của một gia đình hiện đại.",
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
    description: "Đây là một dự án đầy thử thách, đòi hỏi vừa phải làm mới không gian, nâng cấp hệ thống kỹ thuật, vừa phải bảo tồn trọn vẹn giá trị lịch sử và nét đẹp kiến trúc di sản của khách sạn. Antcons đã tiến hành khảo sát kỹ lưỡng, lên phương án cải tạo chi tiết, phục chế các chi tiết kiến trúc cổ, đồng thời hiện đại hóa hệ thống M&E (cơ điện), PCCC và các tiện ích trong phòng. Kết quả là một khách sạn Majestic vừa mang hơi thở thời đại, vừa giữ được linh hồn và vẻ đẹp vượt thời gian, tiếp tục là một biểu tượng của thành phố.",
    info: {
        area: "5,000 m²",
        duration: "10 tháng",
        location: "Quận 1, TP.HCM",
    },
    images: ["project-infra-1", "project-infra-2", "about-main"]
  },
  {
      title: "Khu phức hợp The Sun",
      slug: "khu-phuc-hop-the-sun",
      category: "Cao ốc văn phòng",
      imageId: "project-office-2",
      description: "The Sun là một tổ hợp đa chức năng bao gồm trung tâm thương mại, văn phòng cho thuê và căn hộ cao cấp, được xem là một biểu tượng mới của thành phố Đà Nẵng năng động. Antcons, với vai trò tổng thầu, đã đối mặt với thách thức về quy mô, tiến độ và yêu cầu kỹ thuật phức tạp của một dự án phức hợp. Chúng tôi đã triển khai các phương pháp quản lý dự án hiện đại, áp dụng công nghệ BIM để tối ưu hóa thiết kế và thi công, đảm bảo sự phối hợp nhịp nhàng giữa các hạng mục. Công trình hoàn thành đúng tiến độ, trở thành một điểm nhấn đô thị và góp phần vào sự phát triển của thành phố.",
      info: {
          area: "25,000 m²",
          duration: "36 tháng",
          location: "Đà Nẵng",
      },
      images: ["project-office-2", "project-office-1", "service-management"]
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
