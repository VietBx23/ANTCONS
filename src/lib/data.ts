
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
  Wrench,
  HelpCircle
} from "lucide-react";
import { CraneIcon } from "@/components/icons";

export const navLinks = [
  { href: "/", label: "Trang chủ" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/services", label: "Dịch vụ" },
  { href: "/projects", label: "Dự án" },
  { href: "/news", label: "Tin tức" },
  { href: "/clients", label: "Khách hàng" },
  { href: "/faq", label: "Hỏi & Đáp" },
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
    description: "Dự án là một biệt thự sang trọng tọa lạc tại khu vực Thảo Điền, Quận 2, được thiết kế theo phong cách hiện đại với không gian mở, tối đa hóa ánh sáng tự nhiên và tầm nhìn ra khu vườn xanh mát. Yêu cầu của chủ đầu tư là một không gian sống vừa đẳng cấp, tinh tế, vừa ấm cúng và gần gũi với thiên nhiên. Antcons đã đảm nhận vai trò tổng thầu từ khâu thiết kế kiến trúc, thi công xây dựng đến hoàn thiện nội thất. Giải pháp của chúng tôi tập trung vào việc sử dụng vật liệu cao cấp như đá marble, gỗ tự nhiên và kính khổ lớn. Điểm nhấn của công trình là hồ bơi vô cực trên tầng thượng và hệ thống smart home điều khiển toàn bộ ngôi nhà, mang lại một trải nghiệm sống tiện nghi và thời thượng. Thách thức lớn nhất của dự án là việc xử lý kết cấu để tạo ra các không gian lớn không cột, và tích hợp hệ thống M&E phức tạp vào trong một kiến trúc tối giản. Chúng tôi đã sử dụng công nghệ BIM để mô phỏng và giải quyết các xung đột ngay từ giai đoạn thiết kế, đảm bảo quá trình thi công diễn ra suôn sẻ, chính xác. Kết quả là một công trình kiến trúc không chỉ đẹp về mặt thẩm mỹ mà còn hoàn hảo về công năng, phản ánh đúng phong cách sống của gia chủ và khẳng định năng lực của Antcons.",
    info: {
      area: "450 m²",
      duration: "12 tháng",
      location: "Quận 2, TP.HCM",
    },
    images: ["project-residential-1", "service-interior", "hero-slide-3", "service-design", "project-residential-2"]
  },
  {
    title: "Tòa nhà Văn phòng The Peak",
    slug: "toa-nha-van-phong-the-peak",
    category: "Cao ốc văn phòng",
    imageId: "project-office-1",
    description: "Tọa lạc tại vị trí đắc địa ở trung tâm tài chính Quận 1, The Peak là một tòa nhà văn phòng hạng A được thiết kế để trở thành biểu tượng kiến trúc mới của thành phố. Chủ đầu tư đặt ra yêu cầu cao về một công trình không chỉ sang trọng mà còn phải đạt các tiêu chuẩn về xây dựng xanh, bền vững và tiết kiệm năng lượng. Antcons đã tiếp cận dự án với vai trò tổng thầu, áp dụng các giải pháp kỹ thuật tiên tiến nhất. Hệ thống mặt dựng kính Double Glazing cản nhiệt, chống ồn được lựa chọn để tối ưu hóa việc sử dụng năng lượng cho điều hòa không khí. Bên trong, hệ thống điều hòa trung tâm VRV hiệu suất cao và hệ thống quản lý tòa nhà thông minh (BMS) toàn diện được tích hợp, cho phép kiểm soát và tối ưu hóa mọi hoạt động của tòa nhà từ ánh sáng, an ninh đến tiêu thụ điện năng. Kiến trúc của The Peak gây ấn tượng mạnh với các đường nét mạnh mẽ, dứt khoát và không gian sảnh lobby thông tầng hoành tráng, tạo cảm giác choáng ngợp và đẳng cấp. Dự án này không chỉ là một nơi làm việc lý tưởng mà còn là minh chứng cho năng lực của Antcons trong việc triển khai các công trình quy mô lớn, đòi hỏi kỹ thuật phức tạp và tiêu chuẩn chất lượng quốc tế.",
    info: {
      area: "12,000 m²",
      duration: "24 tháng",
      location: "Quận 1, TP.HCM",
    },
    images: ["project-office-1", "project-office-2", "hero-slide-2", "service-management", "about-main"]
  },
  {
    title: "Nhà máy Chế biến Starlight",
    slug: "nha-may-che-bien-starlight",
    category: "Công trình công nghiệp",
    imageId: "project-industrial-1",
    description: "Đây là dự án xây dựng một nhà máy sản xuất và chế biến thực phẩm công nghệ cao, đòi hỏi những tiêu chuẩn cực kỳ khắt khe về phòng sạch (cleanroom), an toàn, vệ sinh và môi trường theo các chuẩn quốc tế như GMP và HACCP. Antcons đã tham gia từ giai đoạn tư vấn ban đầu, đề xuất giải pháp xây dựng nhà thép tiền chế để tối ưu hóa tiến độ và chi phí. Phần sàn nhà xưởng được thi công bằng bê tông siêu phẳng, sau đó phủ lớp epoxy chống tĩnh điện và kháng khuẩn để đáp ứng yêu cầu vệ sinh an toàn thực phẩm. Toàn bộ hệ thống PCCC tự động, hệ thống xử lý khí và nước thải tuần hoàn hiện đại được chúng tôi thiết kế và lắp đặt, đảm bảo an toàn tuyệt đối cho sản xuất và tuân thủ các quy định nghiêm ngặt về bảo vệ môi trường. Bằng kinh nghiệm và quy trình quản lý chuyên nghiệp, Antcons đã bàn giao công trình vượt tiến độ 2 tuần, giúp chủ đầu tư nhanh chóng đưa dây chuyền sản xuất vào hoạt động, qua đó thể hiện sự chuyên nghiệp và hiệu quả vượt trội của chúng tôi trong lĩnh vực xây dựng công nghiệp.",
    info: {
      area: "30,000 m²",
      duration: "18 tháng",
      location: "KCN Sóng Thần, Bình Dương",
    },
    images: ["project-industrial-1", "project-industrial-2", "service-construction", "about-story", "hero-slide-1"]
  },
  {
    title: "Nhà phố Tân Cổ điển",
    slug: "nha-pho-tan-co-dien",
    category: "Nhà ở & biệt thự",
    imageId: "project-residential-2",
    description: "Công trình này là sự giao thoa tinh tế giữa vẻ đẹp lãng mạn, sang trọng của kiến trúc cổ điển châu Âu và sự tiện nghi của lối sống hiện đại. Gia chủ là người yêu thích nghệ thuật và mong muốn một không gian sống quyền quý nhưng vẫn ấm cúng, thể hiện được cá tính của mình. Đội ngũ kiến trúc sư và kỹ sư của Antcons đã nghiên cứu kỹ lưỡng để tạo ra một bản thiết kế hoàn hảo. Các chi tiết phào chỉ, hoa văn trên tường và trần nhà được chế tác thủ công một cách tinh xảo bởi những người thợ lành nghề nhất. Phần nội thất được chúng tôi tư vấn và lựa chọn kỹ lưỡng từ các thương hiệu cao cấp của Ý, đảm bảo sự đồng bộ tuyệt đối với phong cách kiến trúc chung. Mặc dù mang dáng vẻ cổ điển, ngôi nhà vẫn được trang bị đầy đủ các thiết bị thông minh và các giải pháp không gian tối ưu như giếng trời, ban công rộng, đáp ứng hoàn hảo nhu cầu của một gia đình hiện đại, thành đạt.",
    info: {
      area: "300 m²",
      duration: "8 tháng",
      location: "Quận 7, TP.HCM",
    },
    images: ["project-residential-2", "service-design", "hero-slide-1", "service-interior", "project-residential-1"]
  },
  {
    title: "Cải tạo Khách sạn Majestic",
    slug: "cai-tao-khach-san-majestic",
    category: "Hạ tầng & công cộng",
    imageId: "project-infra-1",
    description: "Đây là một dự án đầy thử thách và cũng là niềm tự hào lớn của Antcons. Việc cải tạo một khách sạn di sản như Majestic đòi hỏi sự cân bằng tinh tế giữa hai yếu tố: vừa phải làm mới không gian, nâng cấp toàn bộ hệ thống kỹ thuật để đáp ứng tiêu chuẩn 5 sao hiện đại, vừa phải bảo tồn và phục chế trọn vẹn những giá trị lịch sử và nét đẹp kiến trúc Đông Dương vốn có. Chúng tôi đã ứng dụng công nghệ 3D laser scanning để quét và lập mô hình hiện trạng một cách chính xác tuyệt đối, từ đó lên phương án cải tạo chi tiết. Quá trình thi công là một công việc tỉ mỉ, nơi các chi tiết kiến trúc cổ như sàn gạch mosaic, lan can sắt nghệ thuật, và cửa gỗ được phục chế thủ công. Song song đó, toàn bộ hệ thống M&E (cơ điện), PCCC, và các tiện ích trong phòng được hiện đại hóa ngầm. Kết quả là một khách sạn Majestic vừa mang hơi thở thời đại, vừa giữ được linh hồn và vẻ đẹp vượt thời gian, tiếp tục là một biểu tượng của thành phố.",
    info: {
        area: "5,000 m²",
        duration: "10 tháng",
        location: "Quận 1, TP.HCM",
    },
    images: ["project-infra-1", "project-infra-2", "about-main", "news-1", "hero-slide-2"]
  },
  {
      title: "Khu phức hợp The Sun",
      slug: "khu-phuc-hop-the-sun",
      category: "Cao ốc văn phòng",
      imageId: "project-office-2",
      description: "The Sun là một tổ hợp đa chức năng bao gồm trung tâm thương mại, văn phòng cho thuê và căn hộ cao cấp, được kỳ vọng sẽ trở thành một biểu tượng mới của thành phố Đà Nẵng năng động. Antcons, với vai trò tổng thầu, đã đối mặt với thách thức về quy mô, tiến độ và yêu cầu kỹ thuật phức tạp của một dự án phức hợp cao tầng. Chúng tôi đã triển khai các phương pháp quản lý dự án hiện đại, áp dụng công nghệ BIM (Building Information Modeling) trong suốt vòng đời dự án, từ thiết kế ý tưởng, quản lý thi công đến vận hành. Việc này giúp tối ưu hóa thiết kế, phát hiện và xử lý sớm các xung đột, đảm bảo sự phối hợp nhịp nhàng giữa hàng chục nhà thầu phụ. Công trình hoàn thành đúng tiến độ cam kết, trở thành một điểm nhấn đô thị ấn tượng và góp phần vào sự phát triển của thành phố biển xinh đẹp, khẳng định vị thế của Antcons trong các dự án quy mô lớn.",
      info: {
          area: "25,000 m²",
          duration: "36 tháng",
          location: "Đà Nẵng",
      },
      images: ["project-office-2", "project-office-1", "service-management", "news-2", "project-infra-2"]
  },
  {
    title: "Biệt thự Vườn Nhiệt Đới",
    slug: "biet-thu-vuon-nhiet-doi",
    category: "Nhà ở & biệt thự",
    imageId: "project-new-1",
    description: "Một không gian sống xanh mát, hòa mình với thiên nhiên ngay giữa lòng đô thị. Dự án này tập trung vào việc tạo ra các mảng xanh, hồ nước và không gian mở, mang lại cảm giác thư thái và trong lành. Antcons đã thực hiện từ khâu thiết kế cảnh quan đến thi công hoàn thiện, sử dụng các vật liệu thân thiện môi trường và giải pháp thông gió tự nhiên, giúp tiết kiệm năng lượng và nâng cao chất lượng sống.",
    info: {
      area: "600 m²",
      duration: "14 tháng",
      location: "TP. Thủ Đức, TP.HCM",
    },
    images: ["project-new-1", "project-new-2", "service-design", "hero-slide-1", "service-interior"]
  },
  {
    title: "Nhà xưởng Bao bì Delta",
    slug: "nha-xuong-bao-bi-delta",
    category: "Công trình công nghiệp",
    imageId: "project-new-3",
    description: "Dự án nhà xưởng sản xuất bao bì với quy mô lớn, yêu cầu tiến độ nhanh và tối ưu hóa chi phí. Antcons đã áp dụng giải pháp nhà thép tiền chế kết hợp hệ thống panel cách nhiệt, giúp rút ngắn thời gian thi công đáng kể. Hệ thống thông gió và chiếu sáng được thiết kế khoa học, tạo môi trường làm việc an toàn, hiệu quả cho công nhân và đáp ứng các tiêu chuẩn sản xuất công nghiệp hiện đại.",
    info: {
      area: "15,000 m²",
      duration: "9 tháng",
      location: "KCN Long Hậu, Long An",
    },
    images: ["project-new-3", "project-industrial-2", "service-construction", "hero-slide-1", "about-story"]
  },
  {
    title: "Nhà phố Phong cách Tối giản",
    slug: "nha-pho-phong-cach-toi-gian",
    category: "Nhà ở & biệt thự",
    imageId: "project-new-4",
    description: "Một dự án cải tạo toàn diện nhà phố cũ thành không gian sống hiện đại, tinh tế theo phong cách tối giản (minimalism). Chúng tôi tập trung vào việc loại bỏ các chi tiết thừa, sử dụng các gam màu trung tính và tối ưu hóa công năng trong từng mét vuông. Giải pháp giếng trời và các vách kính lớn được đưa vào để giải quyết vấn đề thiếu sáng, tạo ra một ngôi nhà tràn ngập ánh sáng tự nhiên và thông thoáng.",
    info: {
      area: "250 m²",
      duration: "6 tháng",
      location: "Quận Bình Thạnh, TP.HCM",
    },
    images: ["project-new-4", "project-new-5", "service-renovation", "service-interior", "hero-slide-3"]
  },
  {
    title: "Tổ hợp Văn phòng & Thương mại Connect",
    slug: "van-phong-thuong-mai-connect",
    category: "Cao ốc văn phòng",
    imageId: "project-new-6",
    description: "Dự án Connect là một tòa nhà phức hợp hiện đại, kết hợp không gian làm việc chung (co-working), văn phòng truyền thống và các cửa hàng bán lẻ. Antcons đã đảm nhiệm vai trò tổng thầu thi công, áp dụng các giải pháp kết cấu linh hoạt để dễ dàng phân chia không gian. Mặt tiền tòa nhà sử dụng hệ lam nhôm trang trí, vừa tạo điểm nhấn kiến trúc độc đáo, vừa có tác dụng chắn nắng, giảm nhiệt hiệu quả.",
    info: {
      area: "8,500 m²",
      duration: "20 tháng",
      location: "Quận 3, TP.HCM",
    },
    images: ["project-new-6", "project-office-1", "service-management", "hero-slide-2", "about-main"]
  },
  {
    title: "Resort nghỉ dưỡng The Coast",
    slug: "resort-nghi-duong-the-coast",
    category: "Hạ tầng & công cộng",
    imageId: "project-new-7",
    description: "Xây dựng khu nghỉ dưỡng ven biển đẳng cấp 5 sao, bao gồm các bungalow, biệt thự và khu tiện ích chung như nhà hàng, spa, hồ bơi. Thách thức của dự án là thi công trên nền đất cát và chịu ảnh hưởng của khí hậu biển. Antcons đã sử dụng các giải pháp móng đặc biệt và vật liệu chống ăn mòn cao cấp để đảm bảo sự bền vững của công trình. Kiến trúc hòa hợp với cảnh quan thiên nhiên, mang lại trải nghiệm nghỉ dưỡng đích thực.",
    info: {
      area: "5 hecta",
      duration: "28 tháng",
      location: "Hồ Tràm, Bà Rịa - Vũng Tàu",
    },
    images: ["project-new-7", "project-new-8", "project-infra-1", "project-residential-1", "hero-slide-1"]
  },
  {
    title: "Nhà máy Dược phẩm Mediphar",
    slug: "nha-may-duoc-pham-mediphar",
    category: "Công trình công nghiệp",
    imageId: "project-new-9",
    description: "Một dự án đặc thù với các yêu cầu cực kỳ nghiêm ngặt về phòng sạch cấp độ cao (chuẩn GMP-WHO) và hệ thống kiểm soát môi trường. Antcons đã tư vấn và thi công toàn bộ hệ thống HVAC, xử lý không khí và kiểm soát áp suất, đảm bảo môi trường sản xuất vô trùng tuyệt đối. Sự chính xác trong từng chi tiết thi công đã giúp dự án đạt được chứng nhận quốc tế, khẳng định năng lực của Antcons trong lĩnh vực xây dựng chuyên biệt.",
    info: {
      area: "18,000 m²",
      duration: "16 tháng",
      location: "Khu Công nghệ cao, TP.HCM",
    },
    images: ["project-new-9", "project-industrial-1", "service-construction", "hero-slide-2", "project-industrial-2"]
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
    title: "Hỗ trợ tận tâm 24/7",
    description: "Luôn sẵn sàng lắng nghe và giải quyết mọi thắc mắc, vấn đề của khách hàng một cách nhanh chóng và hiệu quả.",
  },
];

export const faqs = [
    {
        question: "Quy trình làm việc của Antcons diễn ra như thế nào?",
        answer: "Quy trình của chúng tôi gồm 6 bước rõ ràng: 1. Tư vấn & Tiếp nhận yêu cầu; 2. Thiết kế & Báo giá chi tiết; 3. Ký kết hợp đồng; 4. Triển khai thi công; 5. Nghiệm thu & Hoàn thiện; 6. Bàn giao & Bảo hành. Bạn có thể xem chi tiết hơn tại trang chủ của chúng tôi."
    },
    {
        question: "Antcons có nhận thi công các dự án ở tỉnh không?",
        answer: "Có. Chúng tôi có khả năng và kinh nghiệm triển khai các dự án trên khắp các tỉnh thành của Việt Nam. Vui lòng liên hệ trực tiếp với chúng tôi để thảo luận về dự án cụ thể của bạn."
    },
    {
        question: "Chi phí xây dựng được tính như thế nào?",
        answer: "Chi phí xây dựng phụ thuộc vào nhiều yếu tố như quy mô dự án, vị trí, mức độ phức tạp của thiết kế, và chủng loại vật liệu hoàn thiện. Sau khi tiếp nhận yêu cầu và có bản vẽ sơ bộ, chúng tôi sẽ cung cấp cho bạn một bảng dự toán chi tiết và minh bạch."
    },
    {
        question: "Chính sách bảo hành của công ty ra sao?",
        answer: "Antcons cam kết về chất lượng công trình. Chúng tôi cung cấp chính sách bảo hành rõ ràng, thường là 12 tháng cho phần hoàn thiện và 5 năm cho phần kết cấu. Mọi vấn đề phát sinh trong thời gian bảo hành sẽ được chúng tôi xử lý nhanh chóng và hoàn toàn miễn phí."
    },
    {
        question: "Tôi có thể sử dụng bản vẽ thiết kế từ một đơn vị khác để Antcons thi công không?",
        answer: "Hoàn toàn có thể. Chúng tôi cung cấp dịch vụ thi công xây dựng dựa trên hồ sơ thiết kế có sẵn. Đội ngũ kỹ sư của chúng tôi sẽ nghiên cứu kỹ lưỡng bản vẽ để đảm bảo quá trình thi công diễn ra chính xác và hiệu quả nhất."
    },
     {
        question: "Thời gian hoàn thành một dự án nhà phố trung bình là bao lâu?",
        answer: "Thời gian thi công phụ thuộc vào quy mô và độ phức tạp. Đối với một nhà phố tiêu chuẩn, thời gian thi công phần thô và hoàn thiện cơ bản thường mất khoảng 4-6 tháng. Chúng tôi sẽ cung cấp một tiến độ chi tiết và cam kết tuân thủ trong hợp đồng."
    }
]
