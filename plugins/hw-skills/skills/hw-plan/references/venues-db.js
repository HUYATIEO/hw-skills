/*
 * hw-skills venue database (single source of truth for venue-finder and hw-plan).
 *
 * official.*  = paraphrased from the venue's own pages (see sources), checked on `checked`.
 *               Page limits and rules change every year: always re-check the current CFP.
 * tier, topics, contrib, evidence, tips = hw-skills guidance (NOT an official ranking).
 *
 * Topic keys:   digital_ic analog_rf memory_cim ai_hw fpga eda comp_arch dsp_comm
 *               security low_power test_verif emerging biomed          (weights 0..3)
 * Contrib keys: arch circuit codesign eda system survey                (weights 0..2)
 * Evidence:     analysis simulation synthesis layout fpga_board silicon
 *   need    -> hard requirement (any of); missing it cuts the score sharply
 *   prefer  -> evidence the venue rewards; missing it multiplies by `penalty`
 * Lengths:      short (<=5 pages) | conf (6-8) | long (>=10)
 */
(function (root) {
  var CHECKED = "2026-12-20";
  var SSCS_TOPICS = { digital_ic: 3, analog_rf: 3, memory_cim: 3, ai_hw: 3, fpga: 0, eda: 0, comp_arch: 1, dsp_comm: 2, security: 2, low_power: 3, test_verif: 0, emerging: 1, biomed: 2 };
  var CAS_TOPICS = { digital_ic: 3, analog_rf: 3, memory_cim: 2, ai_hw: 2, fpga: 2, eda: 1, comp_arch: 1, dsp_comm: 3, security: 2, low_power: 2, test_verif: 1, emerging: 2, biomed: 2 };
  var ARCH_TOPICS = { digital_ic: 1, analog_rf: 0, memory_cim: 2, ai_hw: 3, fpga: 1, eda: 0, comp_arch: 3, dsp_comm: 0, security: 2, low_power: 2, test_verif: 0, emerging: 2, biomed: 0 };
  var SSCS_CONTRIB = { arch: 2, circuit: 2, codesign: 1, eda: 0, system: 1, survey: 0 };
  var ARCH_CONTRIB = { arch: 2, circuit: 0, codesign: 2, eda: 0, system: 1, survey: 0 };
  function clone(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  function merge(a, b) { var r = clone(a); for (var k in b) r[k] = b[k]; return r; }

  var VENUES = [
    // ---------------------------------------------------------------- SSCS (silicon)
    {
      id: "isscc", short: "ISSCC", name: "IEEE International Solid-State Circuits Conference",
      kind: "conference", family: "sscs", tier: 1, url: "https://www.isscc.org/",
      topics: SSCS_TOPICS, contrib: SSCS_CONTRIB, lengths: ["short"],
      evidence: { need: ["silicon"], prefer: ["silicon"], penalty: 0.3 },
      official: {
        scope: "Diễn đàn hàng đầu về mạch tích hợp và SoC. Tìm bài có đổi mới nổi bật (kiến trúc mạch/hệ thống mới) và/hoặc có tầm quan trọng (triển khai sản phẩm số lượng lớn, đẩy chỉ số state-of-the-art).",
        format: "Nộp 2 PDF: phần chữ tối đa 5 trang một cột giãn đôi (dưới 11.000 ký tự), phần hình tối đa 2 trang theo mẫu 6 ô/trang. Tóm tắt tối đa 500 ký tự. Tối đa 30 tài liệu tham khảo, nhập riêng trên web.",
        criteria: [
          "Tóm tắt phải nêu sự thật, định lượng, có số liệu đo cụ thể; không dùng từ quảng cáo như \"novel\", \"advanced\".",
          "Bảy hình đầu (gồm ảnh die) phải được nhắc đến trong phần chữ; bảng đặt trong trang hình.",
          "Hình phải qua công cụ kiểm tra mật độ hình (Figure Density Check); độ rõ của hình ảnh hưởng trực tiếp đến đánh giá.",
          "Tính mới được đánh giá so với mọi công bố trước đó; phải trích dẫn đủ công trình liên quan, kể cả của chính mình.",
          "Phản biện kín hai chiều; vi phạm bị trừ điểm, báo cho thành viên hội đồng ngoài tổ chức về bài nộp sẽ bị loại ngay.",
          "Không nhận bài có ý tưởng/kết quả chính đã công khai (bài hội nghị khác, datasheet chi tiết...); bản arXiv không bị coi là công bố trước nhưng mọi công bố liên quan phải khai báo."
        ],
        process: ["Từ 2027 có huy hiệu Open Design / Open Data (tự nguyện) cho bài chia sẻ dữ liệu đo hoặc thiết kế; huy hiệu gán sau khi bài được nhận."],
        sources: [
          { label: "ISSCC – Paper Submission", url: "https://isscc.org/paper-submission" },
          { label: "ISSCC 2027 – Topics of Interest", url: "https://www.isscc.org/topics-of-interest-26" },
          { label: "ISSCC 2027 – CFP overview", url: "https://www.isscc.org/call-for-papers-overview-26" }
        ],
        checked: CHECKED
      },
      tips: [
        "Bài số / bộ tăng tốc AI thường vào subcommittee Digital Architectures & Systems; chọn đúng subcommittee khi nộp.",
        "Chuẩn bị bảng so sánh chỉ với các chip đo thực khác, ghi rõ node, điện áp, độ chính xác số học."
      ]
    },
    {
      id: "vlsi", short: "VLSI Symp.", name: "Symposium on VLSI Technology and Circuits (Circuits)",
      kind: "conference", family: "sscs", tier: 1, url: "https://www.vlsisymposium.org/",
      topics: merge(SSCS_TOPICS, { eda: 1, emerging: 2 }), contrib: SSCS_CONTRIB, lengths: ["short"],
      evidence: { need: [], prefer: ["silicon"], penalty: 0.55 },
      official: {
        scope: "Hội nghị quốc tế về công nghệ bán dẫn và mạch, từ công nghệ chế tạo đến SoC; mảng Circuits gồm mạch số, bộ nhớ, clocking, quản lý nguồn, mạch cho AI...",
        format: "Bài hoàn chỉnh tối đa 3 trang kể cả hình (từ 2025 tăng từ 2 lên 3 trang); tóm tắt 150 từ; bài được nhận được in nguyên như bản đã nộp.",
        criteria: [
          "Bài được xét theo tính độc đáo, đổi mới và mức độ thúc đẩy lĩnh vực.",
          "Có hiện thực prototype và kết quả đo sẽ được đánh giá cao hơn.",
          "Phải có chấp thuận của tổ chức trước khi nộp; rút bài sau khi được nhận bị coi là thiếu chuyên nghiệp.",
          "Bài sai độ dài trang không được đưa vào phản biện."
        ],
        sources: [
          { label: "VLSI Symposium 2026 – Paper guidelines", url: "https://www.vlsisymposium.org/?p=161" },
          { label: "VLSI Symposium – Author's Guide", url: "https://vlsisymposium.org/authorsguide" },
          { label: "VLSI Symposium – Paper preparation", url: "https://www.vlsisymposium.org/paper-preparation/" }
        ],
        checked: CHECKED
      },
      tips: ["Không có chip đo thì cơ hội thấp; nếu chỉ có FPGA, cân nhắc TCAS/TVLSI hoặc hội nghị FPGA."]
    },
    {
      id: "jssc", short: "JSSC", name: "IEEE Journal of Solid-State Circuits",
      kind: "journal", family: "sscs", tier: 1, url: "https://sscs.ieee.org/publications/ieee-journal-of-solid-state-circuits-jssc/",
      topics: SSCS_TOPICS, contrib: SSCS_CONTRIB, lengths: ["long"],
      evidence: { need: [], prefer: ["silicon"], penalty: 0.45 },
      official: {
        scope: "Mạch bán dẫn tích hợp, đặc biệt nhấn mạnh thiết kế IC ở mức transistor.",
        format: "Tối đa 10 trang hai cột (không tính tài liệu tham khảo và tiểu sử); có thể xin thêm tối đa 4 trang cho hệ thống phức tạp; từ trang 11 tính phí vượt trang bắt buộc.",
        criteria: [
          "Bài mạch/hệ thống số có thể nêu đổi mới thuật toán và kiến trúc, nhưng phải có nội dung thiết kế IC số đáng kể.",
          "Nên đề cập ít nhất một trong bốn nhóm: (1) vi kiến trúc và cấp cổng (gating, pipeline, thiết kế bộ nhớ, số học cấp cổng); (2) thiết kế VLSI (chọn tần số, đường tới hạn, floorplan, đặt macro, thiết lập tổng hợp và P&R); (3) điện áp và xung nhịp (miền clock/áp, CDC, mạng cấp nguồn, quản lý năng lượng); (4) phép đo silicon khó có trước khi có chip (hiệu năng cấp hệ thống, vết công suất, rò rỉ, DVFS, biến thiên quy trình).",
          "Mô tả rõ bàn đo: số hiệu năng/công suất gồm và không gồm những gì, phần nào chạy trên chip, giao tiếp với bộ nhớ ngoài thế nào.",
          "Với claim DNN đầu-cuối: nói rõ cái gì đo, cái gì ước lượng và ước lượng ra sao.",
          "Bài không chạm tới nhóm nào ở trên bị coi là ngoài phạm vi và có thể bị loại không qua phản biện; đã đăng ở hội nghị mạch không bảo đảm đạt chuẩn JSSC.",
          "Khuyến khích trình bày cả những điểm chưa tốt của thiết kế.",
          "Phải liệt kê đầy đủ tác giả của mọi tài liệu trích dẫn khi nộp."
        ],
        sources: [
          { label: "Criteria for Good JSSC Submissions on Digital Circuits and Systems (10/2025)", url: "https://sscs.ieee.org/wp-content/uploads/Criteria-for-Good-JSSC-Submissions-on-Digital-Circuits-and-Systems.pdf" },
          { label: "JSSC Submission – Information for Authors", url: "https://sscs.ieee.org/publications/ieee-journal-of-solid-state-circuits-jssc/jssc-submission/" }
        ],
        checked: CHECKED
      },
      tips: ["Trên thực tế phần lớn bài JSSC có chip đo; không có silicon thì nên chọn TCAS-I, TVLSI hoặc TCASAI."]
    },
    {
      id: "sscl", short: "SSCL", name: "IEEE Solid-State Circuits Letters",
      kind: "journal", family: "sscs", tier: 2, url: "https://sscs.ieee.org/publications/ieee-solid-state-circuits-letters-ssc-l",
      topics: SSCS_TOPICS, contrib: SSCS_CONTRIB, lengths: ["short"],
      evidence: { need: [], prefer: ["silicon"], penalty: 0.6 },
      official: {
        scope: "Công bố nhanh các đóng góp độc đáo và có ý nghĩa trong lĩnh vực mạch bán dẫn tích hợp.",
        format: "Dạng thư ngắn, dùng mẫu Word/LaTeX của tạp chí; xem giới hạn trang trên trang nộp bài.",
        criteria: ["Rất khuyến khích có kiểm chứng thực nghiệm."],
        process: ["Tác giả bài ISSCC có thể nộp bài đồng hành sau hội nghị với khoảng 30% nội dung mới (chi tiết hoặc kết quả đo mới), trích bài ISSCC làm tài liệu đầu tiên."],
        sources: [{ label: "SSC-L Submission Information", url: "https://sscs.ieee.org/publications/ieee-solid-state-circuits-letters-ssc-l/ssc-l-submission-information/" }],
        checked: CHECKED
      },
      tips: ["Hợp với một kỹ thuật mạch gọn, đã có kết quả đo, cần công bố nhanh."]
    },
    {
      id: "ojsscs", short: "OJ-SSCS", name: "IEEE Open Journal of the Solid-State Circuits Society",
      kind: "journal", family: "sscs", tier: 2, url: "https://sscs.ieee.org/publications/ieee-open-journal-of-the-solid-state-circuits-society/",
      topics: SSCS_TOPICS, contrib: merge(SSCS_CONTRIB, { survey: 2 }), lengths: ["long"],
      evidence: { need: [], prefer: ["silicon"], penalty: 0.5 },
      official: {
        scope: "Tạp chí truy cập mở về mạch bán dẫn tích hợp, nhấn mạnh thiết kế IC ở mức transistor; quy trình phản biện và chuẩn chất lượng tương đương JSSC.",
        format: "Mẫu bài Transactions của IEEE; giới hạn trang tính trên toàn bài, không gồm tài liệu tham khảo và tiểu sử; có phí xuất bản (APC).",
        criteria: [
          "Bài tổng quan (survey) và hướng dẫn (tutorial) được nhận nếu chỉ ra hướng quan trọng cho thiết kế mạch và chưa có nội dung tương tự.",
          "Khuyến khích trình bày cả những điểm chưa tốt của thiết kế."
        ],
        process: ["Vòng phản biện đầu thường khoảng 60 ngày, tối đa 90 ngày."],
        sources: [
          { label: "OJ-SSCS – Aims and Scope", url: "https://sscs.ieee.org/publications/ieee-open-journal-of-the-solid-state-circuits-society/" },
          { label: "OJ-SSCS Submission", url: "https://sscs.ieee.org/publications/ieee-open-journal-of-the-solid-state-circuits-society/oj-sscs-submission" }
        ],
        checked: CHECKED
      },
      tips: ["Cân nhắc nếu cần truy cập mở và có ngân sách APC."]
    },
    {
      id: "cicc", short: "CICC", name: "IEEE Custom Integrated Circuits Conference",
      kind: "conference", family: "sscs", tier: 2, url: "https://www.ieee-cicc.org/",
      topics: { digital_ic: 3, analog_rf: 3, memory_cim: 2, ai_hw: 2, fpga: 0, eda: 1, comp_arch: 0, dsp_comm: 2, security: 1, low_power: 3, test_verif: 1, emerging: 2, biomed: 2 },
      contrib: SSCS_CONTRIB, lengths: ["short"],
      evidence: { need: [], prefer: ["silicon"], penalty: 0.55 },
      official: {
        scope: "Hội nghị về phát triển IC: công trình kỹ thuật công bố lần đầu và kỹ thuật mạch sáng tạo giải quyết vấn đề thực tế.",
        format: "Bài phiên kỹ thuật dùng định dạng hội nghị IEEE 4 trang (có chỉnh nhỏ) theo hướng dẫn 2026; hạn nộp cứng, không gia hạn.",
        criteria: [
          "Mảng Digital Circuits chào đón bài có prototype IC giúp tăng hiệu quả, hiệu năng, độ tin cậy hoặc tính toàn vẹn của IC và hệ thống.",
          "Mảng Advanced and Emerging Technologies nhận bài thiên về phần cứng: linh kiện, mạch, đóng gói và ứng dụng mới."
        ],
        sources: [
          { label: "CICC 2027 Call for Papers", url: "https://www.ieee-cicc.org/?p=4491" },
          { label: "CICC 2026 Author Submission Guidelines", url: "https://www.ieee-cicc.org/?p=4831" },
          { label: "CICC 2027 – IEEE CASS event page", url: "https://ieee-cas.org/event/conference/2027-ieee-custom-integrated-circuits-conference" }
        ],
        checked: CHECKED
      },
      tips: ["Hợp với chip đo được nhưng chưa đủ \"đỉnh\" cho ISSCC/VLSI."]
    },
    {
      id: "asscc", short: "A-SSCC", name: "IEEE Asian Solid-State Circuits Conference",
      kind: "conference", family: "sscs", tier: 2, url: "https://www.a-sscc2026.org/",
      topics: SSCS_TOPICS, contrib: SSCS_CONTRIB, lengths: ["short"],
      evidence: { need: [], prefer: ["silicon"], penalty: 0.55 },
      official: {
        scope: "Diễn đàn quốc tế tổ chức tại châu Á để trình bày chip và thiết kế mạch tiên tiến nhất trong lĩnh vực bán dẫn.",
        format: "Bản thảo 2 trang, gồm cả hình, bảng và tài liệu tham khảo (CFP 2026).",
        criteria: [
          "Bài trình bày chip/thiết kế mạch mới; xem danh sách mảng (analog/RF, hệ thống số, bộ xử lý AI, bộ nhớ, công nghệ mới...) trong CFP."
        ],
        sources: [{ label: "A-SSCC 2026 Call for Papers (PDF)", url: "https://ieee.org.tw/wp-content/uploads/2026/05/A-SSCC_2026_CFP_260408.pdf" }],
        checked: CHECKED
      },
      tips: ["Lựa chọn tốt cho chip từ shuttle học thuật ở châu Á; 2 trang nên chỉ giữ kết quả đo mạnh nhất."]
    },
    {
      id: "esserc", short: "ESSERC", name: "IEEE European Solid-State Electronics Research Conference",
      kind: "conference", family: "sscs", tier: 2, url: "https://www.esserc2025.org/",
      topics: { digital_ic: 3, analog_rf: 3, memory_cim: 2, ai_hw: 3, fpga: 0, eda: 1, comp_arch: 0, dsp_comm: 2, security: 1, low_power: 3, test_verif: 1, emerging: 3, biomed: 1 },
      contrib: SSCS_CONTRIB, lengths: ["short"],
      evidence: { need: ["silicon"], prefer: ["silicon"], penalty: 0.3 },
      official: {
        scope: "Diễn đàn châu Âu về linh kiện và mạch bán dẫn; các mảng gồm Digital Circuits & Systems, Architectures and Circuits for AI, Emerging Computing Devices and Circuits...",
        format: "Theo mẫu trên trang nộp bài của năm hiện hành.",
        criteria: [
          "Bắt buộc có kết quả đo hoặc hiệu chỉnh theo dữ liệu đo để chứng minh các claim.",
          "Nộp bài là cam kết công trình không công khai trước hội nghị."
        ],
        sources: [
          { label: "ESSERC 2024 Call for Papers (PDF)", url: "https://engage.ieee.org/rs/756-GPH-899/images/ESSERC24_call4papers_V2.pdf?version=0" },
          { label: "ESSERC 2025 Call for Papers (PDF)", url: "https://ieee-cas.org/files/ieeecass/2025-01/ESSERC-2025_CallForPapers.pdf" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    // ---------------------------------------------------------------- CASS journals
    {
      id: "tcas1", short: "TCAS-I", name: "IEEE Transactions on Circuits and Systems I: Regular Papers",
      kind: "journal", family: "cas", tier: 2, url: "https://ieee-cas.org/publication/TCAS-I/tcas-i-manuscript-submission-guide",
      topics: CAS_TOPICS, contrib: { arch: 2, circuit: 2, codesign: 2, eda: 1, system: 1, survey: 1 }, lengths: ["long"],
      evidence: { need: [], prefer: ["layout", "fpga_board", "silicon"], penalty: 0.85 },
      official: {
        scope: "Lý thuyết, phân tích, thiết kế và hiện thực thực tế của mạch, và ứng dụng kỹ thuật mạch vào hệ thống và xử lý tín hiệu (analog, số, hỗn hợp, phi tuyến, truyền thông...).",
        format: "Thường 7–11 trang, tối đa 14 trang kể cả tài liệu tham khảo và tiểu sử (định dạng Transactions hai cột); tóm tắt 100–200 từ, ít nhất 5 index terms. Bài dưới 6 trang nội dung nên nộp TCAS-II.",
        criteria: [
          "Nội dung phải gắn rõ với chủ đề mạch và hệ thống; bài ở vùng giao với lĩnh vực khác (truyền thông, điều khiển, xử lý tín hiệu) cần tập trung vào khía cạnh mạch/hệ thống.",
          "Tài liệu tham khảo đầy đủ và cập nhật, gồm các bài TCAS-I và IEEE gần đây có liên quan.",
          "Khai báo mọi công bố hoặc bài nộp liên quan đáng kể.",
          "Nếu bài từng bị từ chối: mô tả rõ các sửa đổi theo góp ý và khác biệt so với bản trước."
        ],
        sources: [
          { label: "TCAS-I Manuscript Submission Guide", url: "https://ieee-cas.org/publication/TCAS-I/tcas-i-manuscript-submission-guide" },
          { label: "TCAS-I – Scope", url: "https://ieee-cas.org/node/4918" }
        ],
        checked: CHECKED
      },
      tips: ["Kết quả FPGA hoặc sau P&R ASIC được chấp nhận rộng rãi nếu so sánh công bằng và có phân tích."]
    },
    {
      id: "tcas2", short: "TCAS-II", name: "IEEE Transactions on Circuits and Systems II: Express Briefs",
      kind: "journal", family: "cas", tier: 2, url: "https://ieee-cas.org/publication/TCAS-II/tcas-ii-manuscript-submission-guide",
      topics: CAS_TOPICS, contrib: { arch: 2, circuit: 2, codesign: 1, eda: 1, system: 1, survey: 0 }, lengths: ["short"],
      evidence: { need: [], prefer: ["layout", "fpga_board", "silicon"], penalty: 0.85 },
      official: {
        scope: "Bài ngắn (brief) về lý thuyết, phân tích, thiết kế và hiện thực mạch, và ứng dụng kỹ thuật mạch vào hệ thống và xử lý tín hiệu.",
        format: "Đúng tối đa 5 trang hai cột: 4,5 trang nội dung và nửa trang (cột cuối) chỉ dành cho tài liệu tham khảo — yêu cầu bắt buộc.",
        criteria: [
          "Phải có kết quả, ý tưởng hoặc đổi mới tiến bộ đáng kể so với state-of-the-art.",
          "Gắn rõ với chủ đề mạch và hệ thống; nên tham chiếu phù hợp các bài TCAS-II và TCAS-I trước đó.",
          "Bài mảng SYSTEMS rõ ràng hợp với tạp chí IEEE khác có thể bị chuyển đi mà không qua phản biện đầy đủ."
        ],
        process: ["Mục tiêu xuất bản khoảng 4 tháng tính từ cuối tháng nhận bài, nếu tác giả phản hồi ngay mọi liên lạc."],
        sources: [{ label: "TCAS-II Manuscript Submission Guide", url: "https://ieee-cas.org/publication/TCAS-II/tcas-ii-manuscript-submission-guide" }],
        checked: CHECKED
      },
      tips: ["Hợp với một ý tưởng gọn kèm kết quả hiện thực; đừng nhồi một bài journal dài vào 4,5 trang."]
    },
    {
      id: "tvlsi", short: "TVLSI", name: "IEEE Transactions on Very Large Scale Integration (VLSI) Systems",
      kind: "journal", family: "cas", tier: 2, url: "https://ieee-cas.org/publication/tvlsi",
      topics: { digital_ic: 3, analog_rf: 1, memory_cim: 3, ai_hw: 3, fpga: 3, eda: 2, comp_arch: 2, dsp_comm: 2, security: 2, low_power: 3, test_verif: 2, emerging: 2, biomed: 1 },
      contrib: { arch: 2, circuit: 2, codesign: 2, eda: 1, system: 1, survey: 1 }, lengths: ["long", "short"],
      evidence: { need: [], prefer: ["layout", "fpga_board", "silicon"], penalty: 0.85 },
      official: {
        scope: "Thiết kế và hiện thực hệ thống vi điện tử dùng công nghệ VLSI/ULSI, nhấn mạnh khía cạnh tích hợp hệ thống; chủ đề gồm mạng nơ-ron trên VLSI, tính toán thích nghi dùng FPGA, hệ thống hỗn hợp analog/số, đánh đổi chi phí–hiệu năng.",
        format: "Trang tạp chí không nêu giới hạn trang; xem hướng dẫn tác giả khi nộp. Nhận bản mở rộng từ bài hội nghị.",
        criteria: [
          "Công trình phải bổ sung vào tri thức hiện có (tính độc đáo).",
          "Kết quả chưa được nộp hoặc công bố ở nơi khác (bản mở rộng từ bài hội nghị được phép, cần nêu rõ).",
          "Bài viết dễ hiểu, bằng tiếng Anh chuẩn.",
          "Nằm trong các chủ đề quan tâm: đặc tả/thiết kế/phân hoạch hệ thống, kiểm thử cấp hệ thống, hệ thống VLSI tin cậy, tính toán hiệu năng cao, mạng nơ-ron trên VLSI, tính toán thích nghi dùng FPGA, hệ thống hỗn hợp analog/số, đánh đổi chi phí–hiệu năng."
        ],
        process: ["Ít nhất hai phản biện độc lập, phản biện kín một chiều.", "Kiểm tra đạo văn trước khi nhận bài.", "Xuất bản thường không mất phí; có lựa chọn truy cập mở trả phí (APC)."],
        sources: [{ label: "TVLSI – Scope (IEEE CASS)", url: "https://ieee-cas.org/publication/tvlsi" }],
        checked: CHECKED
      },
      tips: ["Rất hợp bộ tăng tốc có hiện thực FPGA/ASIC kèm bảng tài nguyên, Fmax, công suất và so sánh SOTA đã chuẩn hóa."]
    },
    {
      id: "tcasai", short: "TCASAI", name: "IEEE Transactions on Circuits and Systems for Artificial Intelligence",
      kind: "journal", family: "cas", tier: 2, url: "https://ieee-cas.org/publication/ieee-transactions-circuits-and-systems-artificial-intelligence",
      topics: { digital_ic: 2, analog_rf: 1, memory_cim: 3, ai_hw: 3, fpga: 2, eda: 1, comp_arch: 2, dsp_comm: 1, security: 1, low_power: 2, test_verif: 0, emerging: 3, biomed: 1 },
      contrib: { arch: 2, circuit: 2, codesign: 2, eda: 1, system: 2, survey: 1 }, lengths: ["long"],
      evidence: { need: [], prefer: ["layout", "fpga_board", "silicon"], penalty: 0.85 },
      official: {
        scope: "Tạp chí IEEE đầu tiên chuyên về phần cứng AI: thiết kế, hiện thực và trình diễn mạch và hệ thống điện tử cho trí tuệ nhân tạo.",
        format: "Mẫu IEEE chuẩn; tối đa 14 trang; quá 11 trang (gồm tài liệu tham khảo và tiểu sử) tính phí 125 USD/trang; có phí xuất bản (APC).",
        criteria: [
          "Đóng góp thuộc mạch và hệ thống cho AI: thiết kế, hiện thực và trình diễn (trang không nêu tiêu chí phản biện riêng)."
        ],
        process: ["Ít nhất hai phản biện độc lập, phản biện kín một chiều (phản biện biết tác giả).", "Kiểm tra đạo văn trước khi phản biện và trước khi nhận bài."],
        sources: [{ label: "TCASAI Manuscript Submission Guide", url: "https://ieee-cas.org/publication/ieee-transactions-circuits-and-systems-artificial-intelligence/tcasai-manuscript-submission-guide" }],
        checked: CHECKED
      },
      tips: ["Đóng góp nên là đồng thiết kế thuật toán–phần cứng có hiện thực; độ chính xác báo theo định dạng số trên phần cứng."]
    },
    {
      id: "jetcas", short: "JETCAS", name: "IEEE Journal on Emerging and Selected Topics in Circuits and Systems",
      kind: "journal", family: "cas", tier: 2, url: "https://ieee-cas.org/publication/JETCAS/guidelines-authors",
      topics: { digital_ic: 2, analog_rf: 2, memory_cim: 2, ai_hw: 2, fpga: 1, eda: 1, comp_arch: 1, dsp_comm: 2, security: 1, low_power: 2, test_verif: 1, emerging: 3, biomed: 2 },
      contrib: { arch: 2, circuit: 1, codesign: 2, eda: 1, system: 1, survey: 1 }, lengths: ["long", "conf"],
      evidence: { need: [], prefer: ["layout", "fpga_board", "silicon"], penalty: 0.85 },
      specialIssueOnly: true,
      official: {
        scope: "Ra theo các số đặc biệt về chủ đề mới nổi trong toàn bộ phạm vi IEEE CAS.",
        format: "Bản nộp tối thiểu 8, tối đa 14 trang trước phần tiểu sử; có phí trang vượt và APC.",
        criteria: [
          "Chỉ nộp vào một số đặc biệt đang mở và đúng chủ đề.",
          "Nhận bản mở rộng từ bài hội nghị IEEE nếu có ít nhất 50% nội dung mới đáng kể."
        ],
        sources: [
          { label: "JETCAS Manuscript Submission Guide", url: "https://ieee-cas.org/node/2990" },
          { label: "JETCAS Guidelines for Authors", url: "https://ieee-cas.org/publication/JETCAS/guidelines-authors" }
        ],
        checked: CHECKED
      },
      tips: ["Kiểm tra danh sách call for papers của JETCAS trước; không có số đặc biệt phù hợp thì bỏ qua."]
    },
    {
      id: "ojcas", short: "OJCAS", name: "IEEE Open Journal of Circuits and Systems",
      kind: "journal", family: "cas", tier: 3, url: "https://ieee-cas.org/publication/OJCAS",
      topics: CAS_TOPICS, contrib: { arch: 2, circuit: 2, codesign: 2, eda: 1, system: 2, survey: 1 }, lengths: ["conf", "long"],
      evidence: { need: [], prefer: ["layout", "fpga_board", "silicon", "simulation"], penalty: 0.95 },
      official: {
        scope: "Tạp chí truy cập mở về lý thuyết, phân tích, thiết kế, công cụ và hiện thực mạch và hệ thống, kể cả hiện thực thuật toán xử lý tín hiệu và thông tin.",
        format: "Bài dài 5–12 trang kể cả tài liệu tham khảo và tiểu sử; không nhận bài ngắn hoặc dài hơn; có phí xuất bản (APC).",
        criteria: [
          "Bài phải có kết quả, ý tưởng hoặc đổi mới tiến bộ đáng kể so với state-of-the-art.",
          "Nhận bản mở rộng từ bài hội nghị IEEE nếu có ít nhất 30% nội dung mới đáng kể.",
          "Nếu từng bị từ chối: mô tả rõ sửa đổi theo góp ý trước đó."
        ],
        process: ["Có kênh nộp bài 5–8 trang thẳng vào OJCAS và trình bày tại phiên đặc biệt ISCAS (đợt ISCAS 2027)."],
        sources: [
          { label: "OJCAS Manuscript Submission Guide", url: "https://ieee-cas.org/publication/OJCAS/ojcas-manuscript-submission-guide" },
          { label: "OJCAS Special Session @ ISCAS 2027 (PDF)", url: "https://ieee-cas.org/files/ieeecass/2026-07/ojcas_special_session_cfp_2026_0.pdf" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    // ---------------------------------------------------------------- EDA
    {
      id: "tcad", short: "TCAD", name: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems",
      kind: "journal", family: "eda", tier: 1, url: "https://ieee-ceda.org/node/24",
      topics: { digital_ic: 1, analog_rf: 1, memory_cim: 1, ai_hw: 1, fpga: 2, eda: 3, comp_arch: 1, dsp_comm: 0, security: 2, low_power: 2, test_verif: 3, emerging: 1, biomed: 0 },
      contrib: { arch: 1, circuit: 0, codesign: 1, eda: 2, system: 0, survey: 1 }, lengths: ["long", "short"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "analysis"], penalty: 0.9 },
      official: {
        scope: "Thiết kế có máy tính hỗ trợ (CAD) cho mạch tích hợp và hệ thống gồm thành phần analog, số, hỗn hợp, quang hoặc vi sóng.",
        format: "Regular tối đa 14 trang; Transactions Brief tối đa 5 trang; hai cột IEEE, chữ tối thiểu 10 pt; sai định dạng hoặc độ dài bị trả lại.",
        criteria: [
          "Khai báo các phiên bản của bài đã được bình duyệt ở tạp chí/hội nghị khác trong hai năm qua, bất kể kết quả.",
          "Nếu bản trước từng bị từ chối nơi khác: nêu cách đã xử lý góp ý của phản biện và biên tập."
        ],
        sources: [
          { label: "TCAD Paper Submission Instructions", url: "https://ieee-ceda.org/node/25" },
          { label: "TCAD – Publication page", url: "https://ieee-ceda.org/node/24" }
        ],
        checked: CHECKED
      },
      tips: ["Cần benchmark chuẩn, so sánh runtime và chất lượng kết quả với công cụ/phương pháp tốt nhất hiện có."]
    },
    {
      id: "dac", short: "DAC", name: "ACM/IEEE Design Automation Conference",
      kind: "conference", family: "eda", tier: 1, url: "https://dac.com/",
      topics: { digital_ic: 2, analog_rf: 1, memory_cim: 2, ai_hw: 3, fpga: 2, eda: 3, comp_arch: 2, dsp_comm: 0, security: 3, low_power: 2, test_verif: 2, emerging: 2, biomed: 0 },
      contrib: { arch: 2, circuit: 0, codesign: 2, eda: 2, system: 1, survey: 0 }, lengths: ["conf"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "fpga_board", "silicon"], penalty: 0.95 },
      official: {
        scope: "Hội nghị hàng đầu về thiết kế và tự động hóa thiết kế mạch và hệ thống điện tử (AI, Design, Systems, EDA, Security).",
        format: "Tối đa 6 trang nội dung + 1 trang chỉ cho tài liệu tham khảo, mẫu ACM hai cột; có nội dung khác trên trang tham khảo sẽ bị loại ngay. Phản biện kín hai chiều.",
        criteria: [
          "Chất lượng đóng góp kỹ thuật (thiết kế, giải pháp, phương pháp luận).",
          "Tính độc đáo của ý tưởng, tiến bộ so với cách tiếp cận trước và có so sánh với chúng.",
          "Ý nghĩa của kết quả theo tiêu chí định lượng (runtime, mức tối ưu, thời gian thiết kế tiết kiệm...).",
          "Mức độ bằng chứng thực nghiệm; thiết kế cỡ công nghiệp hoặc benchmark được chấp nhận rộng rãi được đánh giá rất cao.",
          "Thảo luận tốt về giới hạn của phương pháp và hướng cải tiến.",
          "Chất lượng viết, tiếng Anh, bố cục và độ rõ ràng.",
          "Bài được xét như bản hoàn chỉnh; bài sơ bộ bị bất lợi.",
          "Ẩn danh hoàn toàn: không lộ tên/đơn vị, trích bài của mình ở ngôi thứ ba, xóa thông tin tác giả trong metadata PDF."
        ],
        process: ["Tỉ lệ nhận track Research khoảng 20–25% (DAC 2026)."],
        sources: [
          { label: "DAC 2026 Research Manuscript Submissions", url: "https://dac.com/2026/research-manuscript-submissions" },
          { label: "DAC 2026 Research FAQ", url: "https://dac.com/2026/research-frequently-asked-questions" },
          { label: "IEEE CEDA – DAC 2026 Call for Contributions", url: "https://ieee-ceda.org/post/announcement/dac-2026-call-contributions" }
        ],
        checked: CHECKED
      },
      tips: ["Nếu đóng góp là kiến trúc bộ tăng tốc, chọn đúng chủ đề AI/Design khi nộp; trích bài của mình ở ngôi thứ ba."]
    },
    {
      id: "iccad", short: "ICCAD", name: "IEEE/ACM International Conference on Computer-Aided Design",
      kind: "conference", family: "eda", tier: 1, url: "https://iccad.com/",
      topics: { digital_ic: 1, analog_rf: 1, memory_cim: 1, ai_hw: 2, fpga: 2, eda: 3, comp_arch: 1, dsp_comm: 0, security: 2, low_power: 2, test_verif: 3, emerging: 2, biomed: 0 },
      contrib: { arch: 1, circuit: 0, codesign: 1, eda: 2, system: 0, survey: 0 }, lengths: ["conf"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "analysis"], penalty: 0.9 },
      official: {
        scope: "Toàn bộ EDA từ vật lý linh kiện đến kiến trúc hệ thống: tổng hợp logic, kiểm chứng, thiết kế vật lý, mô phỏng, độ tin cậy, sản xuất, 3D IC/chiplet, bảo mật phần cứng, năng lượng thấp, kiến trúc tái cấu hình; 2026 nhấn mạnh AI cho CAD và CAD cho bộ tăng tốc AI.",
        format: "Bài được nhận tối đa 6 trang + 1 trang tài liệu tham khảo, mua thêm tối đa 2 trang nội dung; phản biện kín hai chiều, có vòng phản hồi (rebuttal).",
        criteria: [
          "Bài thường được xét như bản hoàn chỉnh; bài sơ bộ bị bất lợi (hướng dẫn 2025)."
        ],
        process: ["Bản camera-ready phải giống bản đã phản biện, chỉ được thêm tên tác giả, sửa lỗi và chỉnh theo yêu cầu."],
        sources: [
          { label: "ICCAD 2026 Call for Papers", url: "https://iccad.com/2026/call-for-papers" },
          { label: "ICCAD 2026 Final Author Instructions", url: "https://iccad.com/2026/final-author-instructions" },
          { label: "ICCAD 2025 Initial Author Information", url: "https://2025.iccad.com/authors/initial-author-information" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "date", short: "DATE", name: "Design, Automation and Test in Europe",
      kind: "conference", family: "eda", tier: 2, url: "https://www.date-conference.com/",
      topics: { digital_ic: 2, analog_rf: 1, memory_cim: 2, ai_hw: 2, fpga: 2, eda: 3, comp_arch: 2, dsp_comm: 0, security: 2, low_power: 2, test_verif: 3, emerging: 2, biomed: 1 },
      contrib: { arch: 2, circuit: 0, codesign: 2, eda: 2, system: 2, survey: 0 }, lengths: ["conf"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "fpga_board", "silicon"], penalty: 0.95 },
      official: {
        scope: "Sự kiện châu Âu về thiết kế, tự động hóa, kiểm thử và sản xuất mạch và hệ thống điện tử; bốn track: D (phương pháp và công cụ thiết kế, kiến trúc phần cứng), A (thiết kế ứng dụng, kinh nghiệm thiết kế có tính công nghiệp cao), T (kiểm thử và độ tin cậy), E (hệ thống nhúng).",
        format: "Xem hướng dẫn nộp bài Research Papers trên trang CFP của năm hiện hành.",
        criteria: [
          "Track A ưu tiên phương pháp thiết kế/kiểm thử đổi mới hoặc lập kỷ lục, có giải pháp khả thi cho silicon và hệ thống nhúng tương lai."
        ],
        sources: [
          { label: "DATE 2027 Call for Papers", url: "https://www.date-conference.com/call-for-papers" },
          { label: "DATE 2027 TPC / tracks", url: "https://www.date-conference.com/tpc" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "aspdac", short: "ASP-DAC", name: "Asia and South Pacific Design Automation Conference",
      kind: "conference", family: "eda", tier: 2, url: "https://www.aspdac.com/",
      topics: { digital_ic: 2, analog_rf: 1, memory_cim: 1, ai_hw: 2, fpga: 2, eda: 3, comp_arch: 1, dsp_comm: 0, security: 2, low_power: 2, test_verif: 2, emerging: 2, biomed: 0 },
      contrib: { arch: 1, circuit: 1, codesign: 1, eda: 2, system: 1, survey: 0 }, lengths: ["conf"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "analysis"], penalty: 0.95 },
      official: {
        scope: "Hội nghị về tự động hóa thiết kế VLSI ở khu vực châu Á – Nam Thái Bình Dương, cả lý thuyết và thực tiễn thiết kế/EDA.",
        format: "Bài đầy đủ tối đa 6 trang PDF, phản biện kín (CFP 2025).",
        criteria: [
          "Rất khuyến khích bài kèm phần mềm mã nguồn mở."
        ],
        process: ["Bài chọn lọc được mời mở rộng vào số đặc biệt của Integration, the VLSI Journal (CFP 2025)."],
        sources: [
          { label: "ASP-DAC 2025 CFP (PDF)", url: "https://ieee-cas.org/files/ieeecass/2024-03/ASPDAC_2025_CFP.pdf" },
          { label: "ASP-DAC 2026 CFP", url: "https://www.aspdac.com/aspdac2026/cfp" }
        ],
        checked: CHECKED
      },
      tips: ["Có University LSI Design Contest cho thiết kế chip của trường đại học."]
    },
    // ---------------------------------------------------------------- Architecture
    {
      id: "isca", short: "ISCA", name: "IEEE/ACM International Symposium on Computer Architecture",
      kind: "conference", family: "arch", tier: 1, url: "https://www.iscaconf.org/",
      topics: ARCH_TOPICS, contrib: ARCH_CONTRIB, lengths: ["long"],
      evidence: { need: [], prefer: ["simulation", "fpga_board", "silicon", "analysis"], penalty: 0.9 },
      official: {
        scope: "Diễn đàn hàng đầu cho ý tưởng mới và kết quả thực nghiệm về kiến trúc máy tính; đặc biệt tìm bài có tầm nhìn xa và mới.",
        format: "Tối đa 11 trang không tính tài liệu tham khảo; tham khảo không giới hạn, phải ghi đủ tên mọi tác giả (không dùng \"et al.\").",
        criteria: ["Bài hướng tới tương lai và mới, có kết quả thực nghiệm.", "Ẩn danh bài nộp theo quy định phản biện kín; tuân thủ quy định tái sử dụng văn bản và hình."],
        sources: [
          { label: "ISCA 2026 Call for Papers", url: "https://iscaconf.org/isca2026/submit/callforpapers.php" },
          { label: "ISCA 2026 Submission Guidelines", url: "https://www.iscaconf.org/isca2026/submit/guidelines.php" }
        ],
        checked: CHECKED
      },
      tips: ["Cần phân tích sâu vì sao hiệu quả (breakdown, sensitivity) và so với baseline mạnh nhất, không chỉ một con số tổng."]
    },
    {
      id: "micro", short: "MICRO", name: "IEEE/ACM International Symposium on Microarchitecture",
      kind: "conference", family: "arch", tier: 1, url: "https://www.microarch.org/",
      topics: ARCH_TOPICS, contrib: ARCH_CONTRIB, lengths: ["long"],
      evidence: { need: [], prefer: ["simulation", "fpga_board", "silicon", "analysis"], penalty: 0.9 },
      official: {
        scope: "Diễn đàn hàng đầu về ý tưởng mới trong vi kiến trúc, trình biên dịch, giao diện phần cứng/phần mềm và thiết kế hệ thống tính toán, truyền thông tiên tiến.",
        format: "Tối đa 11 trang không tính tài liệu tham khảo, không có phụ lục; tham khảo không giới hạn và ghi đủ tên tác giả; không được ép định dạng để nhồi chữ.",
        criteria: [
          "Hội nghị nhận nhiều kiểu bài với kỳ vọng đánh giá tương ứng: bài xây trên nền tảng lớn cần đánh giá mạnh, bài mở hướng mới có thể đánh giá ít chặt hơn nhưng có giá trị ngang nhau.",
          "Phản biện kín hai chiều nghiêm ngặt; vi phạm hướng dẫn có thể bị trả về không phản biện."
        ],
        sources: [
          { label: "MICRO 2026 Submission Guidelines", url: "https://www.microarch.org/micro59/submit/guidelines.php" },
          { label: "MICRO 2026 Call for Papers", url: "https://www.microarch.org/micro59/submit/papers.php" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "hpca", short: "HPCA", name: "IEEE International Symposium on High-Performance Computer Architecture",
      kind: "conference", family: "arch", tier: 1, url: "https://conf.researchr.org/home/hpca-2027/",
      topics: ARCH_TOPICS, contrib: ARCH_CONTRIB, lengths: ["long"],
      evidence: { need: [], prefer: ["simulation", "fpga_board", "silicon", "analysis"], penalty: 0.9 },
      official: {
        scope: "Diễn đàn hàng đầu về kết quả nghiên cứu kiến trúc máy tính, gồm cả đánh giá và đo đạc hệ thống tính toán thực.",
        format: "Tối đa 11 trang không tính tài liệu tham khảo (mẫu dựa trên IEEEtran); tham khảo không giới hạn, ghi đủ tên tác giả.",
        criteria: [
          "Phương pháp đánh giá phù hợp (hội nghị chấp nhận nhiều phương pháp, gồm mô hình hóa và mô phỏng)."
        ],
        process: ["Tác giả được chỉ định có thể phải làm phản biện đúng hạn cho bài khác."],
        sources: [
          { label: "HPCA 2027 Main Conference CFP", url: "https://conf.researchr.org/track/hpca-2027/hpca-2027-main-conference" },
          { label: "HPCA 2027 submission template (PDF)", url: "https://conf.researchr.org/getImage/hpca-2027/orig/hpca2027_template.pdf" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "cal", short: "IEEE CAL", name: "IEEE Computer Architecture Letters",
      kind: "journal", family: "arch", tier: 2, url: "https://computer.org/digital-library/journals/ca/cfp-ieee-computer-architecture-letters",
      topics: ARCH_TOPICS, contrib: { arch: 2, circuit: 0, codesign: 1, eda: 0, system: 1, survey: 0 }, lengths: ["short"],
      evidence: { need: [], prefer: ["simulation", "fpga_board", "silicon", "analysis"], penalty: 0.9 },
      official: {
        scope: "Công bố nhanh kết quả sớm, tác động cao về hệ thống đơn/đa xử lý, kiến trúc, vi kiến trúc, đặc tả tải công việc.",
        format: "Tối đa 4 trang gồm mọi hình, bảng và tài liệu tham khảo; vượt độ dài bị trả về không phản biện.",
        criteria: [
          "Chọn bài có ý tưởng mới và/hoặc insight đáng chú ý, có thể tác động lớn.",
          "Theo quy định IEEE Computer Society, bài CAL chưa có quyết định cuối không được nộp sang hội nghị."
        ],
        sources: [
          { label: "IEEE CAL – Call for Papers", url: "https://computer.org/digital-library/journals/ca/cfp-ieee-computer-architecture-letters" },
          { label: "SIGARCH – CAL update and FAQs", url: "https://www.sigarch.org/ieee-computer-architecture-letters-cal-an-update-and-faqs/" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    // ---------------------------------------------------------------- FPGA
    {
      id: "isfpga", short: "FPGA (ISFPGA)", name: "ACM/SIGDA International Symposium on Field-Programmable Gate Arrays",
      kind: "conference", family: "fpga", tier: 1, url: "https://isfpga.org/",
      topics: { digital_ic: 1, analog_rf: 0, memory_cim: 1, ai_hw: 2, fpga: 3, eda: 2, comp_arch: 2, dsp_comm: 1, security: 1, low_power: 1, test_verif: 1, emerging: 1, biomed: 0 },
      contrib: { arch: 2, circuit: 1, codesign: 2, eda: 2, system: 2, survey: 0 }, lengths: ["long", "conf"],
      evidence: { need: [], prefer: ["fpga_board"], penalty: 0.7 },
      official: {
        scope: "Hội nghị nghiên cứu chính về công nghệ FPGA: kiến trúc FPGA, thiết kế mạch FPGA, CAD cho FPGA, trừu tượng và công cụ mức cao, hệ thống tính toán dựa trên FPGA, ứng dụng và nghiên cứu thiết kế (khai thác khả năng riêng của FPGA hoặc cải thiện đáng kể so với CPU/GPU).",
        format: "Regular tối đa 10 trang, Short tối đa 6 trang (không tính tài liệu tham khảo), mẫu ACM sigconf; xét đúng loại đã nộp (CFP 2024; kiểm tra lại CFP 2027).",
        criteria: [
          "Ẩn danh bài nộp (phản biện kín hai chiều); đăng arXiv không bị loại nhưng không được khuyến khích.",
          "Bài ứng dụng nên khai thác khả năng riêng của FPGA hoặc cải thiện đáng kể so với CPU/GPU."
        ],
        process: ["Artifact evaluation tự nguyện, có huy hiệu ACM, không ảnh hưởng quyết định nhận bài.", "Bài xuất sắc được mời mở rộng vào ACM TRETS."],
        sources: [
          { label: "SIGARCH – FPGA 2024 Call for Papers", url: "https://www.sigarch.org/call-contributions/isfpga/" },
          { label: "SIGARCH – FPGA 2025 Call for Papers", url: "https://www.sigarch.org/call-contributions/fpga-2025/" }
        ],
        checked: CHECKED
      },
      tips: ["Báo Fmax sau route, LUT/FF/DSP/BRAM, công suất đo trên board và thông lượng đầu-cuối; so với GPU/CPU nếu là bài ứng dụng."]
    },
    {
      id: "fccm", short: "FCCM", name: "IEEE Symposium on Field-Programmable Custom Computing Machines",
      kind: "conference", family: "fpga", tier: 2, url: "https://www.fccm.org/",
      topics: { digital_ic: 1, analog_rf: 0, memory_cim: 1, ai_hw: 2, fpga: 3, eda: 2, comp_arch: 2, dsp_comm: 2, security: 2, low_power: 1, test_verif: 0, emerging: 1, biomed: 0 },
      contrib: { arch: 2, circuit: 0, codesign: 2, eda: 2, system: 2, survey: 0 }, lengths: ["conf", "short"],
      evidence: { need: [], prefer: ["fpga_board"], penalty: 0.7 },
      official: {
        scope: "Diễn đàn về tính toán khai thác đặc điểm riêng của FPGA và phần cứng tái cấu hình: kiến trúc, trừu tượng/mô hình lập trình/công cụ (kể cả dùng LLM cho thiết kế FPGA), tái cấu hình lúc chạy, bảo mật, ứng dụng.",
        format: "Xem CFP của năm hiện hành; có Journal Track phối hợp với ACM TRETS (từ 2024).",
        criteria: [
          "Bài ứng dụng không nên chỉ là đưa một ứng dụng lên FPGA, mà phải cho thấy công nghệ tái cấu hình được khai thác thế nào và có bài học dùng lại được (CFP 2018)."
        ],
        process: ["Ít nhất một tác giả phải trình bày trực tiếp, nếu không bài có thể bị gỡ khỏi IEEE Xplore."],
        sources: [
          { label: "SIGARCH – FCCM 2026 CFP", url: "https://www.sigarch.org/call-contributions/fccm-2026/" },
          { label: "SIGARCH – FCCM 2024 CFP (Journal Track)", url: "https://www.sigarch.org/call-contributions/fccm-2024" },
          { label: "SIGARCH – FCCM 2018 CFP", url: "https://www.sigarch.org/call-contributions/fccm-2018/" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "fpl", short: "FPL", name: "International Conference on Field-Programmable Logic and Applications",
      kind: "conference", family: "fpga", tier: 2, url: "https://2026.fpl.org/",
      topics: { digital_ic: 1, analog_rf: 0, memory_cim: 1, ai_hw: 3, fpga: 3, eda: 2, comp_arch: 2, dsp_comm: 2, security: 2, low_power: 1, test_verif: 1, emerging: 1, biomed: 0 },
      contrib: { arch: 2, circuit: 0, codesign: 2, eda: 2, system: 2, survey: 0 }, lengths: ["conf", "short"],
      evidence: { need: [], prefer: ["fpga_board"], penalty: 0.7 },
      official: {
        scope: "Hội nghị lớn nhất về logic khả trình, tính toán tái cấu hình và ứng dụng: kiến trúc và công nghệ, phương pháp và công cụ thiết kế, tăng tốc ứng dụng, tăng tốc AI/ML.",
        format: "Long tối đa 8 trang + tối đa 2 trang tham khảo; Short tối đa 5 trang + tối đa 1 trang tham khảo; định dạng IEEE hai cột; vượt giới hạn bị loại tự động; nhận đúng loại đã nộp, không mua thêm trang (CFP 2026).",
        criteria: ["Giới hạn trang là bắt buộc, bài vượt bị loại tự động."],
        sources: [{ label: "FPL 2026 Call for Papers (EasyChair)", url: "https://easychair.org/cfp/fpl2026" }],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "fpt", short: "FPT", name: "International Conference on Field-Programmable Technology",
      kind: "conference", family: "fpga", tier: 3, url: "https://fpt2026.uark.edu/",
      topics: { digital_ic: 1, analog_rf: 0, memory_cim: 1, ai_hw: 2, fpga: 3, eda: 2, comp_arch: 1, dsp_comm: 2, security: 1, low_power: 1, test_verif: 1, emerging: 1, biomed: 0 },
      contrib: { arch: 2, circuit: 0, codesign: 1, eda: 2, system: 2, survey: 1 }, lengths: ["conf", "short"],
      evidence: { need: [], prefer: ["fpga_board"], penalty: 0.75 },
      official: {
        scope: "Hội nghị hàng đầu khu vực châu Á – Thái Bình Dương về công nghệ khả trình (FPGA, CPLD, CGRA, công cụ, kiến trúc, ứng dụng); có lựa chọn journal track với ACM TRETS.",
        format: "Xem CFP của năm hiện hành (có full paper, short paper, journal track).",
        criteria: ["Bài ứng dụng nên nhấn mạnh kỹ thuật thiết kế mới, cách dùng mới tài nguyên nhúng, hoặc lợi ích hiệu năng hệ thống được nêu rõ và đo đạc (CFP 2021)."],
        sources: [{ label: "FPT'21 Call for Papers", url: "https://parallel.auckland.ac.nz/fpt21/cfp.html" }],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "trets", short: "TRETS", name: "ACM Transactions on Reconfigurable Technology and Systems",
      kind: "journal", family: "fpga", tier: 2, url: "https://dl.acm.org/journal/trets",
      topics: { digital_ic: 1, analog_rf: 0, memory_cim: 1, ai_hw: 2, fpga: 3, eda: 2, comp_arch: 2, dsp_comm: 1, security: 1, low_power: 1, test_verif: 1, emerging: 1, biomed: 0 },
      contrib: { arch: 2, circuit: 0, codesign: 2, eda: 2, system: 2, survey: 1 }, lengths: ["long"],
      evidence: { need: [], prefer: ["fpga_board"], penalty: 0.75 },
      official: {
        scope: "Tạp chí ACM về hệ thống tái cấu hình và công nghệ nền: kiến trúc nền tảng, môi trường lập trình, ngôn ngữ và trình biên dịch, ứng dụng chứng minh được thành công.",
        format: "Theo hướng dẫn tác giả ACM TRETS; có journal track phối hợp với FCCM và FPT.",
        criteria: [],
        process: ["Chưa trích được tiêu chí phản biện chính thức — xem trang tác giả của TRETS."],
        sources: [{ label: "SIGARCH – FCCM 2024 CFP (TRETS Journal Track)", url: "https://www.sigarch.org/call-contributions/fccm-2024" }],
        checked: CHECKED
      },
      tips: []
    },
    // ---------------------------------------------------------------- broad / accessible
    {
      id: "iscas", short: "ISCAS", name: "IEEE International Symposium on Circuits and Systems",
      kind: "conference", family: "cas", tier: 3, url: "https://2027.ieee-iscas.org/",
      topics: { digital_ic: 3, analog_rf: 3, memory_cim: 2, ai_hw: 2, fpga: 2, eda: 1, comp_arch: 1, dsp_comm: 3, security: 2, low_power: 2, test_verif: 1, emerging: 3, biomed: 3 },
      contrib: { arch: 2, circuit: 2, codesign: 2, eda: 1, system: 2, survey: 1 }, lengths: ["short"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "fpga_board", "silicon"], penalty: 0.95 },
      official: {
        scope: "Hội nghị chủ lực của IEEE CAS về lý thuyết, thiết kế và hiện thực mạch và hệ thống; các mảng gồm Digital ICs and Systems, Neural Networks and Neuromorphic, High-Performance Computing for AI, DSP, Biomedical, Beyond CMOS...",
        format: "Xem hướng dẫn tác giả trên trang ISCAS 2027 (CFP không ghi giới hạn trang).",
        criteria: [
          "Bài thường phải là đóng góp nghiên cứu mới cho state-of-the-art về mạch và hệ thống."
        ],
        process: ["Bài chọn lọc được mời mở rộng sang các tạp chí IEEE CAS."],
        sources: [{ label: "ISCAS 2027 Call for Technical Contributions (PDF)", url: "https://ieee-cas.org/files/ieeecass/2026-07/iscas2027-cfp.pdf" }],
        checked: CHECKED
      },
      tips: ["Phù hợp kết quả đầu tiên của một hướng mới; sau đó mở rộng thành bài TCAS/TVLSI."]
    },
    {
      id: "aicas", short: "AICAS", name: "IEEE International Conference on Artificial Intelligence Circuits and Systems",
      kind: "conference", family: "cas", tier: 3, url: "https://2027.ieee-aicas.org/",
      topics: { digital_ic: 2, analog_rf: 1, memory_cim: 3, ai_hw: 3, fpga: 2, eda: 1, comp_arch: 2, dsp_comm: 1, security: 1, low_power: 2, test_verif: 0, emerging: 3, biomed: 1 },
      contrib: { arch: 2, circuit: 1, codesign: 2, eda: 1, system: 2, survey: 0 }, lengths: ["short"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "fpga_board", "silicon"], penalty: 0.95 },
      official: {
        scope: "Hội nghị chủ lực của IEEE CAS về mạch và hệ thống cho AI: tính toán trong bộ nhớ, kiến trúc cho AI, linh kiện mới cho AI, mạch cho mô hình ngôn ngữ, đồng thiết kế HW/SW và tự động hóa thiết kế cho AI, neuromorphic, ứng dụng IoT/y tế/robot.",
        format: "4 trang nội dung + trang thứ 5 tùy chọn chỉ cho tài liệu tham khảo (CFP 2026); trình bày trực tiếp tại hội nghị.",
        criteria: [
          "Bài phải là công trình chưa nộp ở tạp chí hoặc hội nghị khác.",
          "Tác giả trình bày trực tiếp tại hội nghị."
        ],
        process: ["Bài tốt nhất được giới thiệu sang số đặc biệt của TCASAI hoặc TVLSI (CFP 2026)."],
        sources: [
          { label: "AICAS 2026 CFP (PDF)", url: "https://ieee-cas.org/files/ieeecass/2025-06/AICAS-2026_CFP_Updated.pdf" },
          { label: "AICAS 2027 (EasyChair CFP)", url: "https://easychair.org/cfp/AICAS2027" }
        ],
        checked: CHECKED
      },
      tips: []
    },
    {
      id: "access", short: "IEEE Access", name: "IEEE Access",
      kind: "journal", family: "broad", tier: 3, url: "https://ieeeaccess.ieee.org/",
      topics: { digital_ic: 2, analog_rf: 2, memory_cim: 2, ai_hw: 2, fpga: 2, eda: 2, comp_arch: 2, dsp_comm: 2, security: 2, low_power: 2, test_verif: 2, emerging: 2, biomed: 2 },
      contrib: { arch: 1, circuit: 1, codesign: 1, eda: 1, system: 1, survey: 2 }, lengths: ["short", "conf", "long"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "fpga_board", "silicon", "analysis"], penalty: 1 },
      official: {
        scope: "Tạp chí truy cập mở đa ngành, mọi lĩnh vực của IEEE; bài phải độc đáo, đúng kỹ thuật và trình bày rõ.",
        format: "Không giới hạn trang; mẫu IEEE Access hai cột; cần cả file Word/LaTeX và PDF khớp nhau; có tiểu sử mọi tác giả; có phí xuất bản (APC).",
        criteria: [
          "Phản biện trả lời: bài có đóng góp vào tri thức chung không, và có đúng về kỹ thuật không.",
          "Không đòi hỏi mức mới cao, nhưng phải khác biệt với công bố trước và đúng kỹ thuật.",
          "Bài phải thể hiện tiến bộ rõ so với state-of-the-art, nếu không sẽ bị loại ngay không có góp ý chi tiết."
        ],
        process: ["Phản biện nhị phân (nhận/loại), kín một chiều, ít nhất 2 phản biện mỗi vòng.", "Thời gian từ nộp đến xuất bản thường 4–6 tuần; tỉ lệ nhận trung bình khoảng 27%."],
        sources: [
          { label: "IEEE Access – Reviewer Guidelines", url: "https://ieeeaccess.ieee.org/reviewers/reviewer-guidelines/" },
          { label: "IEEE Access – Stages of Peer Review", url: "https://ieeeaccess.ieee.org/authors/stages-of-peer-review/" },
          { label: "IEEE Access – Reviewer Information (PDF)", url: "https://ieeeaccess.ieee.org/wp-content/uploads/2025/09/Reviewer-Information.pdf" },
          { label: "IEEE Access – Submission Guidelines", url: "https://ieeeaccess.ieee.org/authors/submission-guidelines/" }
        ],
        checked: CHECKED
      },
      tips: ["Phản biện nhị phân: bài cần gần như hoàn chỉnh ngay lần nộp đầu, vì không có vòng major revision dài."]
    },
    {
      id: "icdv", short: "ICDV", name: "International Conference on Integrated Circuits, Design, and Verification (Vietnam)",
      kind: "conference", family: "cas", tier: 3, url: "http://icdv-conf.org",
      topics: { digital_ic: 3, analog_rf: 2, memory_cim: 2, ai_hw: 2, fpga: 2, eda: 2, comp_arch: 1, dsp_comm: 1, security: 2, low_power: 2, test_verif: 3, emerging: 1, biomed: 1 },
      contrib: { arch: 2, circuit: 2, codesign: 1, eda: 1, system: 2, survey: 0 }, lengths: ["short", "conf"],
      evidence: { need: [], prefer: ["simulation", "synthesis", "layout", "fpga_board", "silicon"], penalty: 0.95 },
      official: {
        scope: "Diễn đàn trao đổi ý tưởng, kết quả nghiên cứu, trình bày chip, thiết kế mạch và ứng dụng trong lĩnh vực bán dẫn; do IEEE CAS Vietnam Chapter tổ chức, có hỗ trợ kỹ thuật của IEEE SSCS Vietnam và IEICE Vietnam Section.",
        format: "Xem hướng dẫn và mẫu trên trang hội nghị của năm hiện hành.",
        criteria: [],
        process: ["Kỷ yếu các kỳ ICDV được Scopus index (theo CFP 2024)."],
        sources: [
          { label: "ICDV 2024 CFP (VNU-ITI)", url: "https://iti.vnu.edu.vn/su-kien/call-for-papers-the-9th-international-conference-on-integrated-circuits-design-and-verification-icdv-2024/" },
          { label: "ICDV 2024 CFP (PDF, IEEE CASS)", url: "https://ieee-cas.org/files/ieeecass/2024-01/ICDV-C4P.pdf" }
        ],
        checked: CHECKED
      },
      tips: ["Hợp với kết quả đầu tiên, bài của sinh viên, hoặc khi cần mạng lưới trong nước; sau đó mở rộng lên tạp chí."]
    }
  ];

  var TOPICS = [
    ["ai_hw", "Phần cứng AI / bộ tăng tốc"],
    ["fpga", "FPGA / tính toán tái cấu hình"],
    ["digital_ic", "Thiết kế IC số / kiến trúc VLSI / SoC"],
    ["analog_rf", "Analog / mixed-signal / RF"],
    ["memory_cim", "Bộ nhớ, tính toán trong/gần bộ nhớ (CIM)"],
    ["comp_arch", "Kiến trúc máy tính / vi kiến trúc"],
    ["eda", "EDA / CAD / tự động hóa thiết kế"],
    ["dsp_comm", "Xử lý tín hiệu / truyền thông / radar"],
    ["security", "Bảo mật phần cứng / mật mã"],
    ["low_power", "Năng lượng thấp / IoT / quản lý nguồn"],
    ["test_verif", "Kiểm chứng / kiểm thử / độ tin cậy"],
    ["emerging", "Neuromorphic / linh kiện mới / bất đồng bộ"],
    ["biomed", "Y sinh / cảm biến"]
  ];
  var EVIDENCE = [
    ["analysis", "Phân tích / mô hình lý thuyết"],
    ["simulation", "Mô phỏng (chức năng, chu kỳ, kiến trúc)"],
    ["synthesis", "Tổng hợp RTL (số liệu sau synthesis)"],
    ["layout", "Sau P&R / layout ASIC (chưa có chip)"],
    ["fpga_board", "Chạy và đo trên board FPGA"],
    ["silicon", "Chip thật đã đo (tapeout)"]
  ];
  var CONTRIB = [
    ["arch", "Kiến trúc / bộ tăng tốc mới"],
    ["circuit", "Kỹ thuật mạch (mức cổng / transistor)"],
    ["codesign", "Đồng thiết kế thuật toán – phần cứng"],
    ["eda", "Phương pháp / công cụ thiết kế (EDA)"],
    ["system", "Hệ thống / prototype / ứng dụng"],
    ["survey", "Tổng quan / hướng dẫn (survey, tutorial)"]
  ];
  var KEYWORDS = {
    ai_hw: ["ai", "dnn", "cnn", "rnn", "lstm", "transformer", "llm", "neural network", "mạng nơ", "nơ-ron", "học sâu", "deep learning", "machine learning", "học máy", "accelerator", "bộ tăng tốc", "npu", "inference", "suy luận", "lượng tử hóa", "quantiz", "har", "nhận dạng"],
    fpga: ["fpga", "reconfigur", "tái cấu hình", "hls", "high-level synthesis", "zynq", "ultrascale", "versal", "cyclone", "agilex", "de10", "vivado", "quartus", "bitstream"],
    digital_ic: ["asic", "rtl", "vlsi", "soc", "risc-v", "riscv", "processor", "bộ xử lý", "vi xử lý", "cpu", "mcu", "pipeline", "tapeout", "tape-out", "vi mạch số", "digital", "sky130", "tiny tapeout"],
    analog_rf: ["analog", "adc", "dac", "pll", "lna", "mixer", "tương tự", "mixed-signal", "bandgap", "ldo", "tdc", "time-to-digital", " rf "],
    memory_cim: ["sram", "dram", "cim", "in-memory", "near-memory", "bộ nhớ", "memory", "cache"],
    eda: ["eda", " cad", "placement", "routing", "logic synthesis", "openroad", "yosys", "librelane", "timing analysis", "floorplan", "định tuyến", "tự động hóa thiết kế"],
    comp_arch: ["microarchitecture", "vi kiến trúc", "gpu", "simd", "multicore", "đa nhân", "datacenter", "network-on-chip", " noc", "coherence", "kiến trúc máy tính"],
    dsp_comm: ["radar", "fmcw", "signal processing", "xử lý tín hiệu", "fft", "5g", "ofdm", "communication", "truyền thông", "mimo", "csi", "sdr", "bộ lọc", "filter", "micro-doppler"],
    security: ["security", "bảo mật", "crypto", "mật mã", "aes", "ascon", "speck", "puf", "side-channel", "kênh kề", "post-quantum", "trojan", "mã hóa"],
    low_power: ["low power", "low-power", "năng lượng thấp", "công suất thấp", "tiết kiệm năng lượng", "energy-efficient", "iot", "edge", "wearable", "dvfs", "near-threshold", "subthreshold", "power management"],
    test_verif: ["verification", "kiểm chứng", "kiểm thử", "dft", "atpg", "uvm", "formal", "reliability", "độ tin cậy", "fault"],
    emerging: ["neuromorphic", "spiking", "snn", "memristor", "rram", "quantum", "điện toán lượng tử", "photonic", "stochastic", "asynchronous", "bất đồng bộ", "clockless", "không xung nhịp"],
    biomed: ["biomedical", "y sinh", "ecg", "eeg", "implant", "sức khỏe", "health", "dental", "x-ray", "y tế"]
  };

  var DB = { checked: CHECKED, venues: VENUES, topics: TOPICS, evidence: EVIDENCE, contrib: CONTRIB, keywords: KEYWORDS };
  if (typeof module !== "undefined" && module.exports) module.exports = DB;
  else root.HW_VENUE_DB = DB;
})(typeof window !== "undefined" ? window : this);
