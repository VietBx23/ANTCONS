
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
      <h2>Quy Trình Thiết Kế Toàn Diện & Sáng Tạo</h2>
      <p>Dịch vụ thiết kế kiến trúc của Antcons không chỉ dừng lại ở việc tạo ra những bản vẽ đẹp. Đó là quá trình kiến tạo nên những không gian sống và làm việc thực sự tối ưu, bền vững và mang đậm dấu ấn cá nhân. Chúng tôi tin rằng một công trình vĩ đại bắt đầu từ một ý tưởng vĩ đại.</p>
      <ul>
        <li><strong>Lắng nghe & Thấu hiểu:</strong> Quy trình của chúng tôi bắt đầu bằng việc lắng nghe sâu sắc ý tưởng và nhu cầu của bạn, từ thói quen sinh hoạt đến phong cách sống mong muốn.</li>
        <li><strong>Phát triển ý tưởng:</strong> Từ những thông tin đó, đội ngũ kiến trúc sư sẽ phát triển thành các phương án mặt bằng công năng, phối cảnh 3D trực quan, giúp bạn hình dung rõ nét về công trình tương lai.</li>
        <li><strong>Hồ sơ kỹ thuật chi tiết:</strong> Giai đoạn cuối là hoàn thiện bộ hồ sơ thiết kế kỹ thuật thi công chi tiết, đảm bảo tính chính xác tuyệt đối cho quá trình xây dựng.</li>
      </ul>
      <h2>Am Hiểu Chuyên Sâu & Đón Đầu Xu Hướng</h2>
      <p>Chúng tôi không ngừng cập nhật các quy chuẩn xây dựng, các giải pháp vật liệu mới và xu hướng kiến trúc đương đại. Điều này đảm bảo mỗi công trình là sự kết hợp hoàn hảo giữa thẩm mỹ, công năng, phong thủy và hiệu quả kinh tế. Đội ngũ kiến trúc sư của chúng tôi luôn tìm tòi, sáng tạo để đưa ra những giải pháp đột phá, tối ưu hóa không gian và ánh sáng tự nhiên, mang lại trải nghiệm sống đẳng cấp cho gia chủ.</p>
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
      <p>Với vai trò tổng thầu thi công, Antcons tự tin đảm nhận trọn vẹn việc hiện thực hóa bản vẽ thiết kế thành công trình thực tế. Năng lực của chúng tôi trải dài trên nhiều loại hình dự án, từ nhà phố, biệt thự sang trọng, cao ốc văn phòng hiện đại cho đến nhà xưởng công nghiệp quy mô lớn.</p>
      <h2>Quản Lý Chất Lượng & An Toàn Nghiêm Ngặt</h2>
      <p>Chất lượng và an toàn là hai yếu tố không thể tách rời trong triết lý làm việc của chúng tôi. Chúng tôi áp dụng hệ thống quản lý chất lượng nghiêm ngặt theo tiêu chuẩn ISO 9001:2015, kết hợp với đội ngũ kỹ sư giám sát giàu kinh nghiệm và công nhân lành nghề.</p>
      <ul>
        <li><strong>Kiểm soát từng công đoạn:</strong> Mỗi giai đoạn, từ xử lý nền móng, xây dựng phần thô đến hoàn thiện chi tiết, đều được kiểm soát chặt chẽ.</li>
        <li><strong>Đảm bảo tiêu chuẩn:</strong> Chúng tôi đảm bảo công trình không chỉ đẹp mà còn bền vững, an toàn tuyệt đối và đúng tiến độ cam kết.</li>
        <li><strong>An toàn là trên hết:</strong> An toàn lao động là ưu tiên số một trên mọi công trường của Antcons, với các quy trình và trang thiết bị bảo hộ đạt chuẩn.</li>
      </ul>
    `,
  },
  {
    title: "Nội thất & Hoàn thiện",
    slug: "noi-that-hoan-thien",
    description: "Giải pháp trọn gói, kiến tạo không gian sống và làm việc đẳng cấp.",
    icon: Paintbrush,
    imageId: "service-interior",
    details: `
      <h2>Giải Pháp "Chìa Khóa Trao Tay" Toàn Diện</h2>
      <p>Một công trình chỉ thực sự hoàn hảo khi không gian nội thất được chăm chút tỉ mỉ, phản ánh đúng phong cách và cá tính của chủ nhân. Antcons cung cấp giải pháp hoàn thiện nội thất 'chìa khóa trao tay', đồng bộ từ phong cách thiết kế đến chất lượng thi công, biến ngôi nhà thành tổ ấm thực sự.</p>
      <ul>
        <li><strong>Đa dạng phong cách:</strong> Dù bạn yêu thích phong cách hiện đại, tối giản, tân cổ điển hay industrial, đội ngũ thiết kế của chúng tôi sẽ tạo ra những không gian 3D sống động, giúp bạn hình dung rõ nét nhất.</li>
        <li><strong>Sản xuất & Thi công:</strong> Chúng tôi sở hữu xưởng sản xuất nội thất và mạng lưới đối tác cung cấp vật liệu uy tín, đảm bảo từng sản phẩm đồ gỗ, từng chi tiết trang trí đều đạt đến độ tinh xảo cao nhất.</li>
      </ul>
      <h2>Chất Lượng Tinh Xảo Trong Từng Chi Tiết</h2>
      <p>Chúng tôi tin rằng vẻ đẹp nằm ở những chi tiết. Từ việc lựa chọn vật liệu, xử lý bề mặt, cho đến lắp đặt hoàn thiện, mọi công đoạn đều được thực hiện bởi những người thợ lành nghề, mang lại một không gian sống không chỉ đẹp, tiện nghi mà còn bền bỉ với thời gian.</p>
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
      <p>Đối với các chủ đầu tư không có nhiều kinh nghiệm trong xây dựng hoặc không có đủ thời gian, việc kiểm soát chất lượng nhà thầu là một thách thức lớn. Dịch vụ Tư vấn & Giám sát của Antcons ra đời để trở thành 'cánh tay phải' đắc lực, là người đại diện chuyên nghiệp bảo vệ quyền lợi và chất lượng công trình cho bạn.</p>
      <h2>Quy Trình Giám Sát Chặt Chẽ & Minh Bạch</h2>
      <p>Đội ngũ kỹ sư giám sát độc lập của chúng tôi sẽ thay mặt bạn làm việc tại công trường, thực hiện một quy trình kiểm soát toàn diện:</p>
      <ul>
        <li><strong>Kiểm tra vật liệu:</strong> Đảm bảo vật liệu đầu vào đúng chủng loại, chất lượng và số lượng theo hợp đồng.</li>
        <li><strong>Giám sát thi công:</strong> Theo dõi quy trình thi công của nhà thầu, đảm bảo tuân thủ đúng bản vẽ thiết kế và tiêu chuẩn kỹ thuật.</li>
        <li><strong>Xử lý vấn đề:</strong> Phát hiện sớm và đề xuất giải pháp cho các sai sót tiềm ẩn, ngăn ngừa rủi ro và tránh phát sinh chi phí không đáng có.</li>
        <li><strong>Báo cáo định kỳ:</strong> Cung cấp các báo cáo chi tiết, minh bạch về tiến độ và chất lượng công việc, giúp bạn hoàn toàn an tâm.</li>
      </ul>
    `,
  },
  {
    title: "Quản lý dự án",
    slug: "quan-ly-du-an",
    description: "Tối ưu hóa nguồn lực, kiểm soát tiến độ và chi phí, đảm bảo dự án thành công.",
    icon: Users,
    imageId: "service-management",
    details: `
      <h2>Đơn Giản Hóa Sự Phức Tạp Của Dự Án</h2>
      <p>Quản lý một dự án xây dựng đòi hỏi sự phối hợp phức tạp giữa nhiều bên: thiết kế, các nhà thầu phụ, nhà cung cấp, cơ quan chức năng... Dịch vụ quản lý dự án chuyên nghiệp của Antcons giúp bạn đơn giản hóa quá trình này, giải phóng bạn khỏi những lo toan thường nhật để tập trung vào các quyết định chiến lược.</p>
      <h2>Tối Ưu Hóa Hiệu Quả Bằng Kinh Nghiệm & Công Nghệ</h2>
      <p>Chúng tôi đóng vai trò là nhạc trưởng của dự án, chịu trách nhiệm toàn bộ quá trình từ lúc bắt đầu đến khi kết thúc.</p>
      <ul>
        <li><strong>Lập kế hoạch tổng thể:</strong> Xây dựng một lộ trình chi tiết về tiến độ, ngân sách và các mốc quan trọng.</li>
        <li><strong>Điều phối công việc:</strong> Phân công và điều phối nhịp nhàng công việc giữa các bên liên quan.</li>
        <li><strong>Quản lý dòng tiền & rủi ro:</strong> Kiểm soát chặt chẽ chi phí, quản lý dòng tiền và dự báo các rủi ro tiềm ẩn để có phương án xử lý kịp thời.</li>
        <li><strong>Ứng dụng công nghệ:</strong> Chúng tôi áp dụng các công cụ quản lý hiện đại như BIM (Building Information Modeling) để tối ưu hóa thiết kế, phát hiện xung đột và quản lý thi công hiệu quả, đảm bảo dự án hoàn thành đúng ngân sách, đúng thời hạn và đạt chất lượng như kỳ vọng.</li>
      </ul>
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
      <p>Thời gian và quá trình sử dụng có thể làm công trình xuống cấp, lỗi thời hoặc không còn phù hợp với nhu cầu hiện tại. Dịch vụ sửa chữa và cải tạo của Antcons giúp 'thổi một luồng sinh khí mới' vào không gian cũ của bạn, biến những điều không thể thành có thể và nâng tầm giá trị bất động sản.</p>
      <h2>Giải Pháp Cải Tạo Toàn Diện & Tiết Kiệm</h2>
      <p>Chúng tôi cung cấp một danh mục dịch vụ cải tạo đa dạng, đáp ứng mọi nhu cầu của khách hàng:</p>
      <ul>
          <li><strong>Cải tạo nhỏ:</strong> Thực hiện các công việc như sơn mới, chống thấm, sửa chữa hệ thống điện nước, thay thế thiết bị.</li>
          <li><strong>Cải tạo lớn:</strong> Các dự án phức tạp hơn như thay đổi công năng (ví dụ: biến nhà ở thành văn phòng), cơi nới thêm không gian, hoặc làm mới hoàn toàn mặt tiền kiến trúc.</li>
      </ul>
      <p>Với sự khảo sát kỹ lưỡng hiện trạng và tư vấn tận tâm, chúng tôi sẽ đưa ra giải pháp cải tạo thông minh, vừa đáp ứng công năng mới, vừa tối ưu hóa chi phí và đảm bảo kết cấu an toàn cho công trình.</p>
    `,
  },
];

export const projects = [
  {
    title: "Biệt thự Hiện đại Quận 2",
    slug: "biet-thu-hien-dai-quan-2",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-1",
    description: "Một kiệt tác kiến trúc tọa lạc tại khu vực Thảo Điền, dự án này là sự kết hợp hoàn hảo giữa phong cách hiện đại và không gian sống gần gũi thiên nhiên. Antcons đã đảm nhận vai trò tổng thầu trọn gói, từ thiết kế kiến trúc, thi công xây dựng đến hoàn thiện nội thất. Thách thức lớn nhất là tạo ra một không gian mở, sang trọng nhưng vẫn đảm bảo sự riêng tư và ấm cúng. Chúng tôi đã sử dụng các vật liệu cao cấp như đá marble Ý, gỗ óc chó và kính Low-E khổ lớn. Điểm nhấn của công trình là hồ bơi vô cực trên tầng thượng với tầm nhìn panorama và hệ thống nhà thông minh (smarthome) điều khiển toàn bộ các tiện ích, mang lại một trải nghiệm sống tiện nghi và đẳng cấp vượt trội.",
    info: {
      area: "450 m²",
      duration: "12 tháng",
      location: "Quận 2, TP.HCM",
    },
    images: ["project-residential-1", "service-interior", "hero-slide-3", "service-design"]
  },
  {
    title: "Tòa nhà Văn phòng The Peak",
    slug: "toa-nha-van-phong-the-peak",
    category: "Cao ốc văn phòng",
    imageId: "project-office-1",
    description: "The Peak là một tòa nhà văn phòng hạng A, một biểu tượng kiến trúc mới tại trung tâm tài chính Quận 1. Yêu cầu của chủ đầu tư là một công trình bền vững, tiết kiệm năng lượng và tối ưu hóa không gian làm việc. Antcons đã áp dụng các giải pháp kỹ thuật tiên tiến nhất như mặt dựng kính Double Glazing cản nhiệt, hệ thống điều hòa trung tâm VRV hiệu suất cao và hệ thống quản lý tòa nhà thông minh (BMS) toàn diện. Kiến trúc của The Peak gây ấn tượng mạnh với các đường nét mạnh mẽ, dứt khoát và không gian sảnh lobby thông tầng sang trọng. Dự án này không chỉ là một nơi làm việc lý tưởng mà còn là minh chứng cho năng lực của Antcons trong việc triển khai các công trình quy mô lớn, đòi hỏi kỹ thuật phức tạp và tiêu chuẩn chất lượng quốc tế.",
    info: {
      area: "12,000 m²",
      duration: "24 tháng",
      location: "Quận 1, TP.HCM",
    },
    images: ["project-office-1", "project-office-2", "hero-slide-2", "service-management"]
  },
  {
    title: "Nhà máy Chế biến Starlight",
    slug: "nha-may-che-bien-starlight",
    category: "Công trình công nghiệp",
    imageId: "project-industrial-1",
    description: "Dự án nhà xưởng sản xuất công nghệ cao này đòi hỏi những tiêu chuẩn cực kỳ khắt khe về phòng sạch, an toàn, vệ sinh và môi trường theo chuẩn GMP và HACCP. Antcons đã tư vấn và áp dụng giải pháp xây dựng nhà thép tiền chế kết hợp sàn bê tông siêu phẳng, phủ epoxy chống tĩnh điện và kháng khuẩn. Toàn bộ hệ thống PCCC tự động, hệ thống xử lý khí và nước thải hiện đại được lắp đặt để đảm bảo an toàn tuyệt đối và tuân thủ các quy định về môi trường. Công trình đã được bàn giao vượt tiến độ 2 tuần, giúp chủ đầu tư nhanh chóng đưa dây chuyền sản xuất vào hoạt động, thể hiện sự chuyên nghiệp và hiệu quả của Antcons trong lĩnh vực xây dựng công nghiệp.",
    info: {
      area: "30,000 m²",
      duration: "18 tháng",
      location: "KCN Sóng Thần, Bình Dương",
    },
    images: ["project-industrial-1", "project-industrial-2", "service-construction", "about-story"]
  },
  {
    title: "Nhà phố Tân Cổ điển",
    slug: "nha-pho-tan-co-dien",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-2",
    description: "Công trình là sự giao thoa tinh tế giữa vẻ đẹp lãng mạn, sang trọng của kiến trúc cổ điển châu Âu và sự tiện nghi của lối sống hiện đại. Đội ngũ kiến trúc sư và kỹ sư của Antcons đã nghiên cứu kỹ lưỡng để tạo ra một không gian sống quyền quý nhưng vẫn ấm cúng. Các chi tiết phào chỉ, hoa văn được chế tác thủ công tinh xảo bởi những người thợ lành nghề. Nội thất được lựa chọn kỹ lưỡng từ các thương hiệu cao cấp của Ý, đồng bộ với phong cách kiến trúc. Mặc dù mang dáng vẻ cổ điển, ngôi nhà vẫn được trang bị đầy đủ các thiết bị thông minh và giải pháp không gian tối ưu, đáp ứng hoàn hảo nhu cầu của một gia đình hiện đại, thành đạt.",
    info: {
      area: "300 m²",
      duration: "8 tháng",
      location: "Quận 7, TP.HCM",
    },
    images: ["project-residential-2", "service-design", "hero-slide-1", "service-interior"]
  },
  {
    title: "Cải tạo Khách sạn Majestic",
    slug: "cai-tao-khach-san-majestic",
    category: "Hạ tầng & công cộng",
    imageId: "project-infra-1",
    description: "Đây là một dự án đầy thử thách và tự hào của Antcons. Công việc đòi hỏi vừa phải làm mới không gian, nâng cấp toàn bộ hệ thống kỹ thuật để đáp ứng tiêu chuẩn 5 sao hiện đại, vừa phải bảo tồn trọn vẹn giá trị lịch sử và nét đẹp kiến trúc Đông Dương của một khách sạn di sản. Antcons đã tiến hành khảo sát 3D laser scanning, lên phương án cải tạo chi tiết, phục chế các chi tiết kiến trúc cổ, đồng thời hiện đại hóa hệ thống M&E (cơ điện), PCCC và các tiện ích trong phòng. Kết quả là một khách sạn Majestic vừa mang hơi thở thời đại, vừa giữ được linh hồn và vẻ đẹp vượt thời gian, tiếp tục là một biểu tượng của thành phố.",
    info: {
        area: "5,000 m²",
        duration: "10 tháng",
        location: "Quận 1, TP.HCM",
    },
    images: ["project-infra-1", "project-infra-2", "about-main", "news-1"]
  },
  {
      title: "Khu phức hợp The Sun",
      slug: "khu-phuc-hop-the-sun",
      category: "Cao ốc văn phòng",
      imageId: "project-office-2",
      description: "The Sun là một tổ hợp đa chức năng bao gồm trung tâm thương mại, văn phòng cho thuê và căn hộ cao cấp, được xem là một biểu tượng mới của thành phố Đà Nẵng năng động. Antcons, với vai trò tổng thầu, đã đối mặt với thách thức về quy mô, tiến độ và yêu cầu kỹ thuật phức tạp của một dự án phức hợp cao tầng. Chúng tôi đã triển khai các phương pháp quản lý dự án hiện đại, áp dụng công nghệ BIM để tối ưu hóa thiết kế và thi công, đảm bảo sự phối hợp nhịp nhàng giữa các hạng mục. Công trình hoàn thành đúng tiến độ, trở thành một điểm nhấn đô thị và góp phần vào sự phát triển của thành phố biển xinh đẹp.",
      info: {
          area: "25,000 m²",
          duration: "36 tháng",
          location: "Đà Nẵng",
      },
      images: ["project-office-2", "project-office-1", "service-management", "news-2"]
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
