// Nội dung 4 trang pháp lý của Cozy Milk Tea.
// Lưu ý: đây là bản soạn sẵn cho dự án, nên được người có chuyên môn pháp lý rà soát trước khi kinh doanh thật.

export const BUSINESS = {
  name: 'Cozy Milk Tea',
  owner: 'Nguyễn Quốc Thái',
  address: 'Khu phố 5, Phường Trảng Bom, Thành phố Đồng Nai',
  hotline: '0365565270',
  zalo: 'https://zalo.me/0365565270',
  hours: '08:00 – 22:30 hằng ngày',
  legalStatus: 'Dự án học tập, chưa đăng ký hộ kinh doanh nên chưa có mã số thuế.',
  effectiveDate: '09/12/2026',
};

const contactSection = {
  heading: 'Liên hệ',
  list: [
    `Đơn vị: ${BUSINESS.name} (chủ dự án: ${BUSINESS.owner})`,
    `Địa chỉ: ${BUSINESS.address}`,
    `Hotline / Zalo: ${BUSINESS.hotline} (${BUSINESS.hours})`,
    `Tình trạng pháp lý: ${BUSINESS.legalStatus}`,
  ],
};

export const LEGAL_DOCS = [
  {
    id: 'privacy',
    slug: 'chinh-sach-bao-mat',
    title: 'Chính sách bảo mật',
    intro:
      'Chính sách này cho bạn biết Cozy Milk Tea thu thập dữ liệu cá nhân nào, dùng để làm gì, lưu ở đâu, bao lâu và bạn có những quyền gì. Chính sách được xây dựng theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân và Luật Bảo vệ dữ liệu cá nhân (có hiệu lực từ 01/01/2026).',
    sections: [
      {
        heading: '1. Dữ liệu chúng tôi thu thập',
        paragraphs: ['Chúng tôi chỉ thu thập những dữ liệu thật sự cần để nhận và giao đơn:'],
        list: [
          'Khi đặt hàng: họ tên người nhận, số điện thoại, địa chỉ giao hàng (chỉ khi chọn giao tận nơi), số bàn (khi uống tại quán) và ghi chú bạn tự nhập.',
          'Khi đăng ký thành viên: họ tên, số điện thoại và mật khẩu. Mật khẩu được băm bằng bcrypt trước khi lưu, chúng tôi không đọc được mật khẩu gốc.',
          'Lịch sử đơn hàng: món, kích cỡ, topping, số lượng, tổng tiền, thời gian và trạng thái đơn.',
        ],
      },
      {
        heading: '2. Dữ liệu chúng tôi KHÔNG thu thập',
        list: [
          'Không thu thập số CCCD, ngày sinh, giới tính, email, vị trí GPS hay danh bạ.',
          'Không lưu số thẻ hoặc thông tin tài khoản ngân hàng của bạn. Thanh toán VietQR do ứng dụng ngân hàng của bạn xử lý.',
          'Không gắn công cụ theo dõi quảng cáo (Google Analytics, Facebook Pixel, TikTok Pixel...).',
        ],
      },
      {
        heading: '3. Mục đích sử dụng',
        list: [
          'Xác nhận, pha chế và giao đơn hàng.',
          'Liên hệ với bạn khi đơn có vấn đề (hết món, sai địa chỉ, cần xác nhận lại).',
          'Cho phép bạn tra cứu tiến trình đơn bằng số điện thoại.',
          'Xử lý khiếu nại, đổi trả và hoàn tiền.',
        ],
        paragraphs: [
          'Chúng tôi không dùng dữ liệu của bạn để gửi quảng cáo, không bán và không chia sẻ cho bên thứ ba vì mục đích tiếp thị.',
        ],
      },
      {
        heading: '4. Cơ sở xử lý: sự đồng ý của bạn',
        paragraphs: [
          'Trước khi gửi đơn hàng hoặc đăng ký tài khoản, bạn phải tích vào ô đồng ý với Chính sách bảo mật. Nếu không đồng ý, bạn vẫn có thể xem thực đơn nhưng không thể gửi đơn trực tuyến (bạn có thể gọi hotline để đặt).',
          'Việc ghi nhớ thông tin giao hàng trên thiết bị là tùy chọn riêng và mặc định tắt.',
        ],
      },
      {
        heading: '5. Nơi lưu trữ và thời gian lưu',
        list: [
          'Đơn hàng và tài khoản được lưu trên máy chủ cơ sở dữ liệu của dự án đặt tại Việt Nam.',
          'Giỏ hàng, chế độ sáng/tối, phiên đăng nhập và (nếu bạn chọn) thông tin giao hàng được lưu trong bộ nhớ trình duyệt (localStorage) trên chính thiết bị của bạn.',
          'Dữ liệu đơn hàng được giữ tối đa 24 tháng kể từ đơn gần nhất, hoặc đến khi bạn yêu cầu xóa, trừ trường hợp pháp luật bắt buộc lưu lâu hơn.',
        ],
      },
      {
        heading: '6. Ai được tiếp cận dữ liệu',
        list: [
          'Nhân viên quán và người giao hàng: chỉ xem thông tin cần cho đơn đang xử lý.',
          'Quản trị viên: truy cập qua trang quản trị có đăng nhập.',
          'Dịch vụ bên thứ ba mà website tải nội dung từ đó (xem mục 7).',
          'Cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp.',
        ],
      },
      {
        heading: '7. Dịch vụ bên thứ ba',
        paragraphs: [
          'Website tải một số tài nguyên từ máy chủ bên ngoài. Khi đó, trình duyệt của bạn sẽ gửi địa chỉ IP và thông tin trình duyệt tới các dịch vụ này. Đây không phải công cụ theo dõi quảng cáo:',
        ],
        list: [
          'Google Fonts (fonts.googleapis.com, fonts.gstatic.com): tải phông chữ hiển thị.',
          'Pexels và Unsplash: tải ảnh minh họa đồ uống.',
          'VietQR (img.vietqr.io): tạo mã QR chuyển khoản. Dịch vụ này nhận số tiền và mã đơn (ví dụ "DH123"), không nhận họ tên hay số điện thoại của bạn.',
        ],
      },
      {
        heading: '8. Biện pháp bảo vệ',
        list: [
          'Mật khẩu được băm bằng bcrypt.',
          'Thông tin kết nối cơ sở dữ liệu được tách khỏi mã nguồn công khai.',
          'Trang và API quản trị yêu cầu xác thực quản trị viên.',
          'Giá đơn hàng được máy chủ tính lại, không tin số tiền trình duyệt gửi lên.',
          'Nếu xảy ra sự cố lộ lọt dữ liệu, chúng tôi sẽ thông báo cho cơ quan chuyên trách và người bị ảnh hưởng theo thời hạn pháp luật quy định.',
        ],
      },
      {
        heading: '9. Quyền của bạn',
        list: [
          'Được biết về việc xử lý dữ liệu của mình (chính là trang này).',
          'Đồng ý hoặc không đồng ý; rút lại sự đồng ý bất cứ lúc nào.',
          'Xem, chỉnh sửa dữ liệu của mình.',
          'Yêu cầu xóa dữ liệu hoặc hạn chế xử lý.',
          'Yêu cầu cung cấp bản sao dữ liệu của mình.',
          'Phản đối việc xử lý, khiếu nại, tố cáo và yêu cầu bồi thường theo quy định pháp luật.',
        ],
      },
      {
        heading: '10. Cách yêu cầu xóa dữ liệu',
        list: [
          'Dữ liệu trên thiết bị này: bấm nút "Xóa dữ liệu trên thiết bị này" ở cuối trang. Giỏ hàng, phiên đăng nhập và thông tin giao hàng đã ghi nhớ sẽ bị xóa ngay.',
          `Dữ liệu trên máy chủ (tài khoản, lịch sử đơn): nhắn Zalo hoặc gọi ${BUSINESS.hotline}, cung cấp số điện thoại đã dùng để đặt hàng. Chúng tôi xác minh và xử lý trong vòng 72 giờ.`,
        ],
      },
      {
        heading: '11. Trẻ em',
        paragraphs: [
          'Nếu bạn dưới 16 tuổi, vui lòng nhờ cha mẹ hoặc người giám hộ đồng ý và đặt hàng giúp.',
        ],
      },
      {
        heading: '12. Thay đổi chính sách',
        paragraphs: [
          'Khi chính sách thay đổi, chúng tôi cập nhật ngày hiệu lực ở đầu trang. Thay đổi quan trọng sẽ được thông báo trên website trước khi áp dụng.',
        ],
      },
      contactSection,
    ],
  },
  {
    id: 'terms',
    slug: 'dieu-khoan-su-dung',
    title: 'Điều khoản sử dụng',
    intro:
      'Khi sử dụng website và đặt hàng tại Cozy Milk Tea, bạn đồng ý với các điều khoản dưới đây. Vui lòng đọc kỹ trước khi đặt hàng.',
    sections: [
      {
        heading: '1. Phạm vi',
        paragraphs: [
          'Điều khoản áp dụng cho website đặt món Cozy Milk Tea, ứng dụng di động đi kèm và mọi đơn hàng được tạo qua hai kênh này.',
        ],
      },
      {
        heading: '2. Tài khoản',
        list: [
          'Bạn có thể đặt hàng không cần tài khoản.',
          'Nếu đăng ký, bạn chịu trách nhiệm giữ bí mật mật khẩu và thông báo ngay cho quán khi nghi ngờ tài khoản bị dùng trái phép.',
          'Một số điện thoại chỉ đăng ký được một tài khoản.',
        ],
      },
      {
        heading: '3. Đặt hàng và giá',
        list: [
          'Giá hiển thị đã gồm giá món, phụ thu kích cỡ và topping. Phí giao hàng (nếu có) được hiển thị trước khi bạn xác nhận.',
          'Máy chủ sẽ tính lại tổng tiền theo bảng giá hiện hành. Nếu có chênh lệch do lỗi hiển thị, giá do máy chủ tính là giá áp dụng và quán sẽ liên hệ nếu cần xác nhận lại.',
          'Đơn hàng được coi là đã đặt khi bạn nhận được mã đơn. Quán có quyền từ chối đơn có dấu hiệu giả mạo, hoặc khi hết nguyên liệu (sẽ báo và hoàn tiền nếu đã thanh toán).',
        ],
      },
      {
        heading: '4. Thanh toán',
        list: [
          'Hỗ trợ tiền mặt khi nhận hàng (COD) và chuyển khoản qua mã VietQR.',
          'Với VietQR, vui lòng giữ đúng nội dung chuyển khoản (mã đơn) để quán đối soát.',
        ],
      },
      {
        heading: '5. Giao hàng',
        list: [
          'Thời gian giao dự kiến khoảng 20–30 phút trong khu vực Trảng Bom. Thời gian thực tế có thể lâu hơn vào giờ cao điểm hoặc khi thời tiết xấu.',
          'Bạn cần cung cấp đúng số điện thoại và địa chỉ. Quán không chịu trách nhiệm khi không giao được do thông tin sai.',
        ],
      },
      {
        heading: '6. Khuyến mãi',
        list: [
          'Mỗi mã ưu đãi có điều kiện riêng (giá trị đơn tối thiểu, thời hạn, đối tượng) được ghi kèm mã.',
          'Mã ưu đãi không quy đổi thành tiền mặt và không cộng dồn, trừ khi có ghi chú khác.',
        ],
      },
      {
        heading: '7. Hành vi không được phép',
        list: [
          'Đặt đơn ảo, dùng thông tin của người khác khi chưa được đồng ý.',
          'Can thiệp, sửa giá, tấn công hoặc dò quét lỗ hổng hệ thống.',
          'Sao chép nội dung website để sử dụng thương mại khi chưa được cho phép.',
        ],
      },
      {
        heading: '8. Nội dung và hình ảnh',
        list: [
          'Tên gọi, bố cục, văn bản và mã nguồn website thuộc về dự án Cozy Milk Tea.',
          'Ảnh đồ uống là ảnh minh họa lấy từ Pexels và Unsplash theo giấy phép miễn phí của các nền tảng này. Ly đồ uống thực tế có thể khác ảnh về màu sắc, cách trình bày và dụng cụ.',
          'Các mô tả như "trà ủ mới trong ngày" là cam kết về quy trình của quán, không phải xếp hạng so với đơn vị khác.',
        ],
      },
      {
        heading: '9. Giới hạn trách nhiệm',
        paragraphs: [
          'Quán nỗ lực để website hoạt động ổn định nhưng không bảo đảm không bao giờ gián đoạn. Trách nhiệm của quán với một đơn hàng không vượt quá giá trị đơn hàng đó, trừ trường hợp pháp luật quy định khác.',
        ],
      },
      {
        heading: '10. Luật áp dụng',
        paragraphs: [
          'Điều khoản được điều chỉnh bởi pháp luật Việt Nam. Tranh chấp trước hết được giải quyết bằng thương lượng; nếu không thành sẽ đưa ra cơ quan có thẩm quyền.',
        ],
      },
      contactSection,
    ],
  },
  {
    id: 'cookie',
    slug: 'chinh-sach-cookie',
    title: 'Chính sách cookie',
    intro:
      'Trang này giải thích website lưu gì trên trình duyệt của bạn. Tóm tắt: chúng tôi chỉ dùng bộ nhớ cần thiết để website hoạt động, không dùng cookie quảng cáo hay theo dõi.',
    sections: [
      {
        heading: '1. Bộ nhớ trình duyệt (localStorage) chúng tôi dùng',
        list: [
          'SAVED_CART_ITEMS: giỏ hàng của bạn, để không bị mất khi tải lại trang.',
          'COZY_CURRENT_USER: thông tin thành viên sau khi bạn đăng nhập.',
          'COZY_THEME: lựa chọn giao diện sáng hoặc tối.',
          'SAVED_CUSTOMER_NAME / PHONE / ADDRESS: chỉ lưu khi bạn tích "Ghi nhớ thông tin trên thiết bị này" lúc đặt hàng.',
          'COZY_COOKIE_NOTICE_ACK: ghi nhớ rằng bạn đã đọc thông báo này.',
          'COZY_ADMIN_SESSION / COZY_ADMIN_TOKEN: chỉ dành cho quản trị viên đã đăng nhập.',
        ],
      },
      {
        heading: '2. Cookie',
        list: [
          'Website bán hàng không đặt cookie theo dõi.',
          'Trang quản trị dùng một cookie phiên (PHPSESSID) để giữ trạng thái đăng nhập của quản trị viên. Cookie này tự hết hạn khi đóng trình duyệt.',
        ],
      },
      {
        heading: '3. Dịch vụ bên thứ ba',
        paragraphs: [
          'Website tải phông chữ từ Google Fonts, ảnh từ Pexels/Unsplash và mã QR từ VietQR. Các dịch vụ này nhận địa chỉ IP của bạn khi trình duyệt tải tài nguyên. Chúng tôi không gắn mã quảng cáo hay đo lường của họ. Chi tiết xem mục 7 trong Chính sách bảo mật.',
        ],
      },
      {
        heading: '4. Cách xóa',
        list: [
          'Bấm "Xóa dữ liệu trên thiết bị này" trong Chính sách bảo mật.',
          'Hoặc xóa dữ liệu trang web trong phần cài đặt của trình duyệt.',
        ],
        paragraphs: ['Xóa dữ liệu sẽ làm mất giỏ hàng và đăng xuất tài khoản trên thiết bị đó.'],
      },
      contactSection,
    ],
  },
  {
    id: 'refund',
    slug: 'chinh-sach-hoan-tien',
    title: 'Chính sách hoàn tiền',
    intro:
      'Đồ uống là sản phẩm pha chế theo từng đơn và dùng ngay, vì vậy chính sách hoàn tiền tập trung vào các lỗi từ phía quán.',
    sections: [
      {
        heading: '1. Trường hợp được làm lại món hoặc hoàn tiền',
        list: [
          'Giao sai món, sai kích cỡ, sai topping hoặc thiếu món so với đơn.',
          'Ly bị đổ, vỡ, rò rỉ trong quá trình giao.',
          'Đồ uống có dị vật hoặc có dấu hiệu hư hỏng.',
          'Quán hủy đơn vì hết nguyên liệu hoặc không giao được do lỗi của quán.',
        ],
      },
      {
        heading: '2. Thời hạn và cách báo',
        list: [
          `Báo cho quán trong vòng 2 giờ kể từ lúc nhận hàng qua Zalo hoặc hotline ${BUSINESS.hotline}.`,
          'Gửi kèm mã đơn và ảnh hoặc video ly đồ uống, tem niêm phong (nếu có).',
          'Quán phản hồi trong giờ mở cửa, chậm nhất 24 giờ.',
        ],
      },
      {
        heading: '3. Trường hợp không áp dụng',
        list: [
          'Đổi ý sau khi quán đã bắt đầu pha chế (đơn chuyển sang trạng thái "Đang pha chế").',
          'Khẩu vị cá nhân như ngọt hay nhạt hơn mong muốn. Quán sẽ ghi chú để điều chỉnh cho lần sau.',
          'Không giao được do bạn cung cấp sai số điện thoại hoặc địa chỉ, hoặc không nghe máy khi shipper tới.',
          'Đồ uống đã dùng quá nửa ly, hoặc báo sau thời hạn ở mục 2.',
        ],
      },
      {
        heading: '4. Hủy đơn',
        list: [
          'Bạn được hủy miễn phí khi đơn còn ở trạng thái "Đang xử lý".',
          'Sau khi đơn chuyển sang "Đang pha chế", quán không nhận hủy.',
        ],
      },
      {
        heading: '5. Hình thức hoàn tiền',
        list: [
          'Đã chuyển khoản VietQR: hoàn lại vào đúng tài khoản đã chuyển trong 1–3 ngày làm việc sau khi xác nhận.',
          'Thanh toán tiền mặt: hoàn tiền mặt tại quán hoặc chuyển khoản theo số tài khoản bạn cung cấp.',
          'Bạn có thể chọn nhận ly làm lại thay cho hoàn tiền.',
          'Phần giảm giá từ mã ưu đãi không được quy đổi thành tiền mặt.',
        ],
      },
      contactSection,
    ],
  },
];

export function findLegalDoc(idOrSlug) {
  return LEGAL_DOCS.find((d) => d.id === idOrSlug || d.slug === idOrSlug) || null;
}

// Xóa dữ liệu cá nhân lưu trên thiết bị (giữ lại cấu hình không mang tính cá nhân như theme, URL API)
export const PERSONAL_STORAGE_KEYS = [
  'SAVED_CART_ITEMS',
  'COZY_CURRENT_USER',
  'SAVED_CUSTOMER_NAME',
  'SAVED_CUSTOMER_PHONE',
  'SAVED_CUSTOMER_ADDRESS',
  'COZY_ADMIN_SESSION',
  'COZY_ADMIN_TOKEN',
];

export function clearLocalPersonalData() {
  PERSONAL_STORAGE_KEYS.forEach((k) => {
    try {
      localStorage.removeItem(k);
    } catch {
      // bỏ qua nếu trình duyệt chặn localStorage
    }
  });
}
