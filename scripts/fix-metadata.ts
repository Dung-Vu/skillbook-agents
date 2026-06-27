import fs from "fs";
import path from "path";
import matter from "gray-matter";

const SKILLS_DIR = path.join(process.cwd(), "content", "skills");

interface SkillContent {
  title: string;
  why: string;
  how: string;
  use: string;
  scenario: string;
  gotchas: string;
}

const skillUpdates: Record<string, SkillContent> = {
  "google-antigravity-sdk": {
    title: "Google Antigravity SDK",
    why: "Giúp lập trình viên thiết kế, triển khai và điều phối hệ thống AI Agents đa nhiệm tự động (Multi-agent systems). Cung cấp phương pháp thiết lập kênh giao tiếp, chia sẻ bộ nhớ (Memory) và ủy quyền tác vụ (Delegation) hiệu quả giữa các Agent con để giải quyết các luồng công việc phức tạp.",
    how: "Sử dụng các class `Agent`, `Memory`, `Tool` từ Antigravity SDK. Thiết lập cấu hình hệ thống bằng cách đăng ký các công cụ của bên thứ ba (MCP tools), cấu hình bộ nhớ ngữ cảnh ngắn hạn/dài hạn, và thiết kế sơ đồ giao tiếp dạng Graph hoặc Pipeline giữa các Agent con.",
    use: "Áp dụng khi cần xây dựng hệ thống nhiều Agent cộng tác (như Agent viết code và Agent kiểm thử cộng tác), hoặc khi xây dựng các chatbot thông minh có khả năng tự chia nhỏ nhiệm vụ cho các subagents chuyên biệt.",
    scenario: "### Yêu cầu:\n> \"Tạo 2 agent: một lập trình và một kiểm thử cộng tác với nhau.\"\n\n### Phản hồi:\n> \"Tôi sẽ viết mã khởi tạo Agent Lập trình và Agent Kiểm thử, thiết lập kênh giao tiếp trực tiếp giữa hai agent bằng Antigravity SDK:\"\n```typescript\nimport { Agent, ConversationGraph } from 'google-antigravity-sdk';\n\nconst coder = new Agent({ name: 'Coder', role: 'Software Developer' });\nconst tester = new Agent({ name: 'Tester', role: 'QA Engineer' });\n\nconst graph = new ConversationGraph();\ngraph.addNode(coder);\ngraph.addNode(tester);\ngraph.addEdge(coder, tester, 'Gửi code để test');\ngraph.addEdge(tester, coder, 'Báo cáo lỗi nếu test fail');\n```",
    gotchas: "Cần kiểm soát chặt chẽ số lượng tokens giao tiếp giữa các Agent để tránh vượt giới hạn Context Window. Luôn thiết lập điểm dừng (Max Iterations) để tránh vòng lặp suy luận vô tận giữa các Agent con."
  },
  "debug-optimize-lcp": {
    title: "Tối ưu LCP (Largest Contentful Paint)",
    why: "LCP là chỉ số Core Web Vitals đo lường tốc độ tải phần tử lớn nhất hiển thị trên màn hình. Kỹ năng này giúp lập trình viên xác định chính xác nguyên nhân tải chậm và tối ưu hóa thời gian hiển thị trang web dưới 2.5 giây, nâng cấp đáng kể điểm SEO và trải nghiệm người dùng.",
    how: "Sử dụng Lighthouse, Chrome DevTools Performance panel để đo lường các giai đoạn LCP (TTFB, Resource Load Delay, Resource Load Duration, Element Render Delay). Áp dụng các giải pháp nén ảnh hiện đại (WebP/AVIF), trì hoãn JS chặn render, tối ưu hóa CSS đường dẫn tới hạn (Critical CSS) và thiết lập tải ưu tiên.",
    use: "Áp dụng trong giai đoạn tối ưu hóa front-end của các dự án Web, đặc biệt khi trang chủ chứa hình ảnh banner lớn (Hero image), video giới thiệu hoặc khối văn bản lớn mất nhiều thời gian để render đầy đủ.",
    scenario: "### Yêu cầu:\n> \"Trang chủ của tôi mất 4 giây để hiển thị hình ảnh chính.\"\n\n### Phản hồi:\n> \"Tôi sẽ phân tích luồng tải và tối ưu hóa bằng cách thêm thuộc tính fetchpriority vào ảnh chính và nén ảnh:\":\"\n```html\n<!-- Thêm fetchpriority để tải ưu tiên hình ảnh chính LCP -->\n<link rel=\"preload\" fetchpriority=\"high\" as=\"image\" href=\"hero-desktop.webp\" type=\"image/webp\">\n<img src=\"hero-desktop.webp\" fetchpriority=\"high\" alt=\"Hero Banner\" />\n```",
    gotchas: "LCP thường bị ảnh hưởng lớn bởi các font chữ tự thiết kế (Custom fonts) gây giật màn hình khi tải (layout shift) hoặc việc hiển thị chậm do thư viện JavaScript render Client-side (như React/Vue chưa tối ưu SSR)."
  },
  "troubleshooting": {
    title: "Gỡ lỗi kết nối DevTools",
    why: "Giải quyết nhanh các sự cố kết nối, lỗi cổng mạng, hoặc lỗi treo trình duyệt khi chạy các công cụ tự động hóa UI và kiểm thử Chrome DevTools Protocol (CDP). Đảm bảo quy trình CI/CD và chạy test tự động diễn ra thông suốt không bị gián đoạn do lỗi môi trường.",
    how: "Quét và phát hiện các tiến trình Chrome/DevTools bị treo chạy ngầm chiếm dụng cổng 9222. Cấu hình đúng các cờ khởi động Chrome headless (như `--no-sandbox`, `--disable-dev-shm-usage`, `--remote-debugging-port`), và giải phóng cổng mạng bằng lệnh shell.",
    use: "Sử dụng ngay lập tức khi chạy các script kiểm thử tự động (Playwright, Puppeteer) bị báo lỗi mất kết nối cổng mạng ('Connection refused' hoặc 'Chrome failed to start').",
    scenario: "### Yêu cầu:\n> \"Agent báo lỗi không thể kết nối tới trình duyệt Chrome.\"\n\n### Phản hồi:\n> \"Tôi sẽ kiểm tra cổng 9222 và giải phóng tiến trình Chrome bị treo:\":\"\n```bash\n# Tìm tiến trình đang dùng cổng 9222\nlsof -i :9222\n# Tắt sạch các tiến trình Chrome bị treo\nkillall -9 \"Google Chrome\"\nkillall -9 chromium\n```",
    gotchas: "Chạy Chrome Headless trên môi trường Docker/CI thường yêu cầu bổ sung cờ `--disable-dev-shm-usage` để tránh lỗi cạn bộ nhớ chia sẻ (/dev/shm) khiến trình duyệt crash đột ngột."
  },
  "chrome-devtools": {
    title: "Tự động hóa Chrome DevTools",
    why: "Giúp lập trình viên viết kịch bản tương tác web, thu thập dữ liệu tự động, chụp ảnh giao diện và kiểm thử luồng người dùng (User flows) trực tiếp trên nhân trình duyệt Chromium thông qua giao thức Chrome DevTools Protocol (CDP).",
    how: "Gửi lệnh JSON-RPC tương tác trực tiếp tới API của Chromium. Điều khiển hành vi gõ bàn phím, click chuột, cuộn trang, theo dõi lưu lượng mạng (Network traffic) và giả lập thiết bị di động.",
    use: "Sử dụng cho các tác vụ viết bot cào dữ liệu (Web scraping) từ các trang web Single Page App (SPA) phức tạp, chụp ảnh màn hình giao diện để đối chiếu thiết kế, hoặc kiểm thử tự động các chức năng tương tác trên UI.",
    scenario: "### Yêu cầu:\n> \"Hãy chụp ảnh màn hình trang giỏ hàng sau khi click thêm sản phẩm.\"\n\n### Phản hồi:\n> \"Tôi sẽ viết kịch bản Puppeteer để click mua hàng và chụp ảnh màn hình:\":\"\n```javascript\nconst browser = await puppeteer.launch();\nconst page = await browser.newPage();\nawait page.goto('https://example.com/products');\nawait page.click('#add-to-cart-btn');\nawait page.waitForSelector('.cart-updated-toast');\nawait page.screenshot({ path: 'cart_screenshot.png' });\nawait browser.close();\n```",
    gotchas: "Cần xử lý khéo léo thời gian chờ đợi (waiting selectors) để tránh việc tương tác với các phần tử DOM chưa được tải xong, dẫn đến lỗi treo kịch bản (Timeout)."
  },
  "memory-leak-debugging": {
    title: "Gỡ lỗi rò rỉ bộ nhớ JS",
    why: "Giúp phát hiện, khoanh vùng và sửa chữa các lỗi rò rỉ bộ nhớ (Memory leaks) trong ứng dụng Node.js backend hoặc ứng dụng Web client-side. Giúp hệ thống hoạt động bền bỉ, ổn định liên tục nhiều ngày mà không bị crash do lỗi tràn bộ nhớ (Out of Memory).",
    how: "Sử dụng Chrome DevTools Memory tab, heapdump hoặc công cụ Memlab để chụp các Heap Snapshots tại các thời điểm khác nhau. So sánh số lượng đối tượng tăng trưởng phi thường (Delta) để tìm ra các tham chiếu chưa giải phóng.",
    use: "Sử dụng khi máy chủ Node.js có hiện tượng RAM tăng liên tục và chậm dần theo thời gian, hoặc ứng dụng web Single Page (SPA) bị giật lag sau khi người dùng chuyển trang nhiều lần.",
    scenario: "### Yêu cầu:\n> \"Server bị crash sau 1 ngày chạy liên tục do cạn RAM.\"\n\n### Phản hồi:\n> \"Tôi sẽ hướng dẫn bạn cách viết code tránh rò rỉ bộ nhớ do quên hủy event listener hoặc clearInterval:\":\"\n```javascript\n// LỖI: Quên hủy listener khiến đối tượng không thể giải phóng khỏi bộ nhớ\nwindow.addEventListener('resize', this.handleResize);\n\n// KHẮC PHỤC: Luôn hủy lắng nghe sự kiện khi destroy component\nwindow.removeEventListener('resize', this.handleResize);\n```",
    gotchas: "Các thư viện toàn cục (Global caches), các lắng nghe sự kiện trên đối tượng `window`/`document` chưa hủy, hoặc các setInterval chưa xóa là những nguyên nhân phổ biến nhất gây rò rỉ."
  },
  "a11y-debugging": {
    title: "Kiểm tra khả năng tiếp cận (Accessibility)",
    why: "Giúp kiểm tra, phát hiện và sửa các lỗi về khả năng tiếp cận (Accessibility) trên website theo tiêu chuẩn WCAG. Đảm bảo mọi người dùng bao gồm người khiếm thị sử dụng trình đọc màn hình (Screen readers) hoặc người chỉ dùng bàn phím đều tương tác được với trang web, nâng cao điểm SEO và tính pháp lý.",
    how: "Sử dụng các công cụ audit tự động như axe-core, Lighthouse a11y, kiểm tra thủ công luồng focus bàn phím (Tab key), cấu trúc thẻ ARIA hợp lệ và độ tương phản màu sắc của văn bản.",
    use: "Sử dụng trong suốt quá trình phát triển UI/UX, đặc biệt là khi thiết kế các form nhập liệu phức tạp, modal popups hoặc thanh điều hướng (Dropdown menus).",
    scenario: "### Yêu cầu:\n> \"Kiểm tra xem trang đăng ký của tôi đã chuẩn tiếp cận chưa.\"\n\n### Phản hồi:\n> \"Tôi sẽ quét trang và bổ sung thẻ label bị thiếu cho ô nhập mật khẩu để trình đọc màn hình nhận diện được:\":\"\n```html\n<!-- Sai ngữ cảnh: thiếu label liên kết -->\n<input type=\"password\" id=\"password\" />\n\n<!-- Sửa đúng chuẩn a11y -->\n<label for=\"password\">Mật khẩu</label>\n<input type=\"password\" id=\"password\" aria-required=\"true\" />\n```",
    gotchas: "Không nên lạm dụng `role=\"presentation\"` hoặc các thẻ ARIA sai ngữ cảnh vì có thể làm trầm trọng thêm trải nghiệm của người dùng sử dụng trình đọc màn hình."
  },
  "ucsc-conservation-and-tfbs": {
    title: "Tra cứu điểm bảo tồn sinh học UCSC",
    why: "Giúp nhà sinh học phân tích xem một vùng gen hoặc đột biến có nằm trong khu vực được bảo tồn cao qua tiến hóa hay không.",
    how: "Truy xuất điểm số phyloP/phastCons và vị trí nhân tố phiên mã liên kết (TFBS) trực tiếp từ UCSC Genome Browser.",
    use: "Sử dụng khi phân tích các đột biến vùng phi mã để dự đoán xem chúng có ảnh hưởng đến chức năng gen không.",
    scenario: "### Yêu cầu:\n> \"Đột biến tại chr1:1000000 có được bảo tồn cao không?\"\n\n### Phản hồi:\n> \"Tôi sẽ tải điểm số phyloP tại tọa độ này. Điểm số là 2.5 (rất cao), chứng tỏ vùng này được bảo tồn nghiêm ngặt và đột biến có thể gây bệnh.\"",
    gotchas: "Đảm bảo chọn đúng phiên bản bộ gen (Assembly) như hg19 hoặc hg38."
  },
  "string-database": {
    title: "Tra cứu tương tác Protein (STRING)",
    why: "Giúp phát hiện mạng lưới tương tác vật lý và chức năng giữa các protein để hiểu rõ các con đường truyền tín hiệu sinh học.",
    how: "Gửi danh sách protein tới hệ thống STRING DB, tải về danh sách tương tác kèm điểm số tin cậy (Confidence score).",
    use: "Sử dụng khi phân tích dữ liệu proteomic hoặc tìm kiếm các gene đồng biểu hiện.",
    scenario: "### Yêu cầu:\n> \"Protein TP53 tương tác trực tiếp với những protein nào khác?\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn STRING DB và liệt kê mạng lưới tương tác của TP53. Các đối tác hàng đầu gồm MDM2, EP300 và CDKN1A với độ tin cậy > 0.9.\"",
    gotchas: "Điểm tin cậy càng cao (>0.9 là rất cao) thì tương tác càng có bằng chứng thực nghiệm rõ ràng."
  },
  "protein-sequence-similarity-search": {
    title: "Tìm kiếm chuỗi Protein tương đồng",
    why: "Xác định các protein có cấu trúc hoặc chức năng tương tự dựa trên độ giống nhau của chuỗi axit amin.",
    how: "Chạy so sánh chuỗi axit amin bằng thuật toán MMseqs2 (nhanh) hoặc BLAST (chính xác) trên các cơ sở dữ liệu lớn.",
    use: "Sử dụng khi tìm kiếm nguồn gốc tiến hóa hoặc phỏng đoán chức năng của một chuỗi protein mới phát hiện.",
    scenario: "### Yêu cầu:\n> \"Tìm các protein tương đồng với chuỗi FASTA này.\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy MMseqs2 so khớp chuỗi của bạn và hiển thị danh sách các protein tương đồng hàng đầu.\"",
    gotchas: "Chuỗi nhập vào phải đúng định dạng chuẩn FASTA."
  },
  "unibind-database": {
    title: "Tra cứu vị trí liên kết TF (UniBind)",
    why: "Cung cấp các vị trí liên kết DNA của nhân tố phiên mã (TFBS) đã được chứng minh bằng thực nghiệm vững chắc.",
    how: "Truy vấn tọa độ liên kết phiên mã thực nghiệm của các dòng tế bào từ UniBind DB.",
    use: "Sử dụng khi muốn xác thực xem một vùng gen có thực sự gắn với nhân tố phiên mã cụ thể nào không.",
    scenario: "### Yêu cầu:\n> \"Tìm vị trí gắn của nhân tố CTCF trên dòng tế bào K562.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy xuất cơ sở dữ liệu UniBind và xuất ra danh sách các tọa độ genomic đã được kiểm chứng thực nghiệm CTCF gắn trên dòng tế bào này.\"",
    gotchas: "Dữ liệu thực nghiệm có thể khác nhau tùy thuộc vào dòng tế bào hoặc điều kiện môi trường nuôi cấy."
  },
  "uniprot-database": {
    title: "Tra cứu thông tin Protein (UniProt)",
    why: "Là cổng thông tin trung tâm giúp tra cứu mọi chức năng, sửa đổi sau dịch mã và cấu trúc của bất kỳ protein nào.",
    how: "Gửi yêu cầu tới UniProt API để lấy thông tin chú giải (annotation) chi tiết qua mã UniProt ID.",
    use: "Sử dụng ở bước đầu tiên của mọi nghiên cứu liên quan đến một protein cụ thể để thu thập thông tin cơ bản.",
    scenario: "### Yêu cầu:\n> \"Lấy thông tin chức năng của protein P04637.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn UniProt. Mã này tương ứng với protein TP53 ở người, có chức năng ức chế khối u bằng cách điều hòa chu kỳ tế bào và sửa lỗi DNA.\"",
    gotchas: "Luôn ưu tiên dùng UniProt ID (Accession ID) thay vị tìm theo tên protein thông thường."
  },
  "reactome-database": {
    title: "Phân tích con đường sinh học (Reactome)",
    why: "Giúp ánh xạ danh sách gen hoặc protein của người dùng vào các con đường chuyển hóa, truyền tín hiệu sinh học cụ thể.",
    how: "Thực hiện phân tích làm giàu (Enrichment analysis) danh sách gen đầu vào dựa trên cơ sở dữ liệu Reactome.",
    use: "Sử dụng khi phân tích dữ liệu giải trình tự gen (RNA-Seq) để tìm ra hệ thống sinh học nào đang hoạt động mạnh.",
    scenario: "### Yêu cầu:\n> \"Tôi có danh sách 50 gen đột biến này, chúng thuộc con đường sinh học nào?\"\n\n### Phản hồi:\n> \"Tôi sẽ gửi danh sách gen lên Reactome. Kết quả cho thấy các gen này làm giàu mạnh nhất ở con đường truyền tín hiệu Apoptosis và chu kỳ tế bào.\"",
    gotchas: "Đảm bảo định dạng đúng mã định danh gen (Gene Symbol hoặc Entrez ID)."
  },
  "quickgo-database": {
    title: "Tra cứu Gene Ontology (QuickGO)",
    why: "Chuẩn hóa việc mô tả chức năng phân tử, quy trình sinh học và vị trí tế bào của các sản phẩm gen.",
    how: "Truy vấn QuickGO API để tra cứu mối quan hệ phân cấp giữa các thuật ngữ GO và chú giải protein liên quan.",
    use: "Sử dụng khi cần phân loại chức năng của nhóm gen hoặc thực hiện chú giải chức năng cho gen mới.",
    scenario: "### Yêu cầu:\n> \"Thuật ngữ GO:0005634 có nghĩa là gì?\"\n\n### Phản hồi:\n> \"Thuật ngữ này biểu thị vùng nhân tế bào (Nucleus). Tôi sẽ truy xuất danh sách các protein của người định vị tại nhân tế bào.\"",
    gotchas: "Hệ thống phân cấp GO rất phức tạp, cần chú ý quan hệ cha-con giữa các lớp thuật ngữ."
  },
  "gtex-database": {
    title: "Biểu hiện gen mô người (GTEx)",
    why: "Cung cấp mức độ biểu hiện thực tế của từng gen trên các mô cơ thể người khỏe mạnh khác nhau.",
    how: "Truy xuất dữ liệu RNA-Seq định lượng và thông tin eQTL trực tiếp từ GTEx Portal.",
    use: "Sử dụng khi cần kiểm tra xem một gen cụ thể biểu hiện mạnh nhất ở mô nào (ví dụ: não, gan, cơ) để nghiên cứu đích tác dụng.",
    scenario: "### Yêu cầu:\n> \"Gen ACE2 biểu hiện nhiều nhất ở cơ quan nào?\"\n\n### Phản hồi:\n> \"Tôi sẽ kiểm tra GTEx Portal. Gen ACE2 biểu hiện mạnh nhất ở các mô ruột non, thận và tinh hoàn, biểu hiện vừa phải ở phổi.\"",
    gotchas: "Dữ liệu được thu thập từ người hiến tặng khỏe mạnh sau khi qua đời, nên có thể có sai số sinh học."
  },
  "pubmed-database": {
    title: "Tìm kiếm văn bản y sinh (PubMed)",
    why: "Giúp tìm kiếm nhanh các nghiên cứu, bài báo khoa học và thử nghiệm lâm sàng đã xuất bản trong ngành y sinh.",
    how: "Truy vấn NCBI Entrez API để lọc bài báo theo từ khóa, tác giả hoặc năm xuất bản và trích xuất tóm tắt (Abstract).",
    use: "Sử dụng khi cần kiểm chứng lý thuyết hoặc tìm kiếm bằng chứng y khoa đã công bố cho một kết luận.",
    scenario: "### Yêu cầu:\n> \"Tìm các bài báo mới nhất về thuốc điều trị ung thư phổi nhắm trúng đích EGFR.\"\n\n### Phản hồi:\n> \"Tôi sẽ tìm kiếm PubMed và liệt kê 3 bài báo nổi bật nhất năm nay kèm theo tóm tắt nội dung chính để bạn tham khảo.\"",
    gotchas: "Chỉ truy cập được tóm tắt (Abstract). Để đọc toàn văn, cần liên kết sang PubMed Central (PMC) hoặc trang của nhà xuất bản."
  },
  "chembl-database": {
    title: "Cơ sở dữ liệu dược chất (ChEMBL)",
    why: "Giúp tìm kiếm các phân tử hoạt tính sinh học, cấu trúc hóa học và các chỉ số hoạt tính dược lý (IC50, Ki) phục vụ thiết kế thuốc.",
    how: "Truy cập cơ sở dữ liệu ChEMBL để lấy thông tin hoạt tính của chất chống lại các protein đích.",
    use: "Sử dụng trong giai đoạn đầu của việc thiết kế thuốc và sàng lọc ảo các hợp chất tiềm năng.",
    scenario: "### Yêu cầu:\n> \"Tìm các chất ức chế protein EGFR có hoạt tính IC50 nhỏ hơn 10nM.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn ChEMBL và lọc ra danh sách các hợp chất thỏa mãn điều kiện, kèm theo cấu trúc hóa học SMILES của chúng.\"",
    gotchas: "Chỉ số hoạt tính sinh học có thể đo lường bằng nhiều phương pháp khác nhau, cần đối chiếu kỹ đơn vị đo."
  },
  "embl-ebi-ols": {
    title: "Tra cứu Ontology y sinh (OLS)",
    why: "Đảm bảo tính đồng nhất về thuật ngữ y sinh bằng cách tra cứu định nghĩa chuẩn trong hơn 250 cơ sở dữ liệu phân loại học.",
    how: "Gửi từ khóa tìm kiếm tới hệ thống Ontology Lookup Service của EMBL-EBI để lấy mã định danh chuẩn.",
    use: "Sử dụng khi cần làm sạch dữ liệu lâm sàng hoặc lập bản đồ phân loại bệnh tật/kiểu hình.",
    scenario: "### Yêu cầu:\n> \"Tìm mã chuẩn của hội chứng Down trong hệ thống phân loại bệnh.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn OLS. Mã chuẩn trong phân loại Human Phenotype Ontology là HP:0011446 (Down syndrome).\"",
    gotchas: "Hãy chọn đúng Ontology mục tiêu (ví dụ: HP cho kiểu hình người, DOID cho bệnh tật)."
  },
  "literature-search-arxiv": {
    title: "Tìm bài báo tiền ấn phẩm (arXiv)",
    why: "Tìm kiếm các nghiên cứu mới nhất, đặc biệt trong các lĩnh vực AI, toán học, vật lý và khoa học máy tính chưa kịp xuất bản.",
    how: "Gửi truy vấn từ khóa tới arXiv API và tải thông tin bài viết cùng liên kết tải file PDF toàn văn.",
    use: "Sử dụng khi nghiên cứu thuật toán mới hoặc các mô hình học máy vừa được công bố.",
    scenario: "### Yêu cầu:\n> \"Tìm các bài viết mới về tối ưu hóa LLM bằng kỹ thuật RAG.\"\n\n### Phản hồi:\n> \"Tôi sẽ tìm trên arXiv và trích xuất 3 bài viết nổi bật gần đây nhất kèm đường dẫn tải PDF trực tiếp.\"",
    gotchas: "Các tài liệu trên arXiv chưa qua quá trình bình duyệt (peer-review), cần cân nhắc kỹ độ tin cậy."
  },
  "opentargets-database": {
    title: "Nhận diện đích tác dụng thuốc (Open Targets)",
    why: "Giúp liên kết thông tin di truyền, biểu hiện gen và thuốc đã biết để đánh giá xem một protein có phải là đích điều trị bệnh tốt không.",
    how: "Truy vấn nền tảng Open Targets Platform để lấy điểm số liên kết đích tác dụng - bệnh tật (Association score).",
    use: "Sử dụng khi cần tìm kiếm các đích tác dụng sinh học tiềm năng cho một căn bệnh cụ thể.",
    scenario: "### Yêu cầu:\n> \"Protein nào liên quan mạnh nhất tới bệnh Alzheimer?\"\n\n### Phản hồi:\n> \"Tôi sẽ tra cứu Open Targets. Đích tác dụng có liên kết di truyền mạnh nhất là APOE, tiếp theo là TREM2 và BIN1.\"",
    gotchas: "Điểm liên kết được tổng hợp từ nhiều nguồn chứng cứ, cần xem phân rã điểm số để biết nguồn nào đóng góp nhiều nhất."
  },
  "ncbi-sequence-fetch": {
    title: "Tải trình tự gen NCBI",
    why: "Tải nhanh các trình tự nucleotide (DNA/RNA) hoặc axit amin (Protein) chuẩn phục vụ căn hàng gen hoặc thiết kế mồi.",
    how: "Sử dụng mã truy cập (Accession ID) để tải dữ liệu định dạng FASTA hoặc GenBank từ NCBI thông qua E-utilities.",
    use: "Sử dụng khi có mã NCBI ID cụ thể và cần lấy trình tự thô để phân tích bioinformatics.",
    scenario: "### Yêu cầu:\n> \"Tải trình tự protein của gen insulin người mã NP_000198.\"\n\n### Phản hồi:\n> \"Tôi sẽ tải trình tự FASTA của mã NP_000198 từ cơ sở dữ liệu protein NCBI và hiển thị chuỗi cho bạn.\"",
    gotchas: "Đảm bảo dùng đúng mã phiên bản (ví dụ: NP_000198.1), tránh dùng mã cũ đã bị thay thế."
  },
  "pymol": {
    title: "Trực quan hóa cấu trúc protein (PyMOL)",
    why: "Tạo các hình ảnh trực quan chất lượng cao của cấu trúc protein 3D, đo đạc khoảng cách liên kết và tô màu vùng tương tác.",
    how: "Khởi chạy công cụ PyMOL trong nền, chạy các đoạn mã script PyMOL để xoay, chọn vùng và xuất ảnh render.",
    use: "Sử dụng khi cần tạo hình ảnh minh họa cấu trúc protein cho bài báo hoặc nghiên cứu vị trí gắn kết của thuốc.",
    scenario: "### Yêu cầu:\n> \"Tô màu vùng liên kết ligand của cấu trúc 1A2B và chụp ảnh render.\"\n\n### Phản hồi:\n> \"Tôi sẽ tải cấu trúc 1A2B vào PyMOL, chọn các residue quanh ligand và xuất ảnh PNG cho bạn.\"",
    gotchas: "Cần đảm bảo cài đặt PyMOL trên hệ thống máy tính chạy Agent."
  },
  "gnomad-database": {
    title: "Tra cứu tần suất biến thể (gnomAD)",
    why: "Đánh giá tần suất xuất hiện của một biến thể gen trong quần thể người để xác định đột biến đó là lành tính hay có tiềm năng gây bệnh.",
    how: "Truy vấn cơ sở dữ liệu gnomAD qua GraphQL để lấy thông tin tần suất alen (Allele frequency) trên các nhóm sắc tộc.",
    use: "Sử dụng khi lọc các đột biến hiếm trong phân tích dữ liệu giải trình tự bộ gen bệnh nhân.",
    scenario: "### Yêu cầu:\n> \"Biến thể BRCA1:c.5266dupC có tần suất xuất hiện là bao nhiêu?\"\n\n### Phản hồi:\n> \"Tôi sẽ tra cứu gnomAD. Biến thể này có tần suất tổng thể là cực kỳ thấp (0.00015), chứng tỏ đây là đột biến rất hiếm.\"",
    gotchas: "Tần suất biến thể có thể khác biệt lớn giữa các nhóm dân cư."
  },
  "literature-search-europepmc": {
    title: "Tìm kiếm bài báo y khoa (Europe PMC)",
    why: "Cung cấp quyền truy cập toàn văn và tải tệp PDF các nghiên cứu y sinh học miễn phí thuộc hệ thống Europe PMC.",
    how: "Truy vấn API Europe PMC bằng từ khóa hoặc mã PMCID để lấy thông tin thư mục và bài viết đầy đủ.",
    use: "Sử dụng khi PubMed chỉ cung cấp tóm tắt và bạn cần đọc toàn bộ nội dung phương pháp nghiên cứu bên trong bài viết.",
    scenario: "### Yêu cầu:\n> \"Tôi cần đọc toàn văn bài báo PMC7123456.\"\n\n### Phản hồi:\n> \"Tôi sẽ kết nối tới Europe PMC và tải về toàn bộ nội dung văn bản của bài báo PMC7123456 để phân tích chi tiết cho bạn.\"",
    gotchas: "Một số bài viết vẫn bị giới hạn bản quyền tùy thuộc vào quy định của tạp chí xuất bản."
  },
  "alphafold-database-fetch-and-analyze": {
    title: "Phân tích cấu trúc AlphaFold",
    why: "Lấy và phân tích cấu trúc 3D dự đoán của các protein chưa được giải bằng thực nghiệm sinh học.",
    how: "Tải file mmCIF và ma trận lỗi PAE từ AlphaFold DB, phân tích chỉ số tin cậy pLDDT để tìm vùng cấu trúc ổn định hoặc lỏng lẻo.",
    use: "Sử dụng khi nghiên cứu các protein hiếm chưa có cấu trúc thực nghiệm trong ngân hàng PDB.",
    scenario: "### Yêu cầu:\n> \"Phân tích cấu trúc dự đoán của protein P04637.\"\n\n### Phản hồi:\n> \"Tôi sẽ tải cấu trúc AlphaFold của TP53 và phân tích chỉ số pLDDT để phân biệt vùng cấu trúc và vùng lỏng lẻo.\"",
    gotchas: "Điểm tin cậy pLDDT thấp (<50) đại diện cho vùng protein thực sự chuyển động tự do không cố định hình dạng trong tự nhiên."
  },
  "pdb-database": {
    title: "Tra cứu cấu trúc thực nghiệm PDB",
    why: "Cung cấp tọa độ nguyên tử 3D chính xác của các protein đã được xác định cấu trúc bằng phương pháp thực nghiệm vật lý.",
    how: "Truy vấn RCSB PDB để tải tệp tọa độ (.pdb/.cif) và các thông số thực nghiệm (độ phân giải giải tinh thể, phương pháp đo).",
    use: "Sử dụng làm dữ liệu chuẩn cho các nghiên cứu mô phỏng động lực học phân tử hoặc docking gắn kết thuốc.",
    scenario: "### Yêu cầu:\n> \"Tải cấu trúc thực nghiệm tinh thể có mã 6LU7.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy cập RCSB PDB, kiểm tra chất lượng tệp 6LU7 và tiến hành tải tệp tọa độ về máy cho bạn.\"",
    gotchas: "Hãy chú ý đến giá trị độ phân giải (Resolution) - số càng nhỏ (ví dụ: <2.0Å) thì cấu trúc càng chính xác."
  },
  "literature-search-openalex": {
    title: "Thống kê danh mục tài liệu (OpenAlex)",
    why: "Giúp thu thập, tổng hợp toàn bộ các công trình nghiên cứu của một tác giả, viện nghiên cứu hoặc phân tích xu hướng trích dẫn toàn cầu.",
    how: "Truy vấn cơ sở dữ liệu mở OpenAlex để lọc bài báo theo tác giả, cơ quan chủ quản, đếm số lượng trích dẫn và tính chỉ số h-index.",
    use: "Sử dụng khi viết báo cáo tổng quan khoa học hoặc đánh giá tầm ảnh hưởng của các công trình nghiên cứu.",
    scenario: "### Yêu cầu:\n> \"Tìm các bài viết của giáo sư X về mạng thần kinh.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn OpenAlex và liệt kê các công trình nghiên cứu hàng đầu của tác giả kèm theo số lượt trích dẫn cụ thể.\"",
    gotchas: "Dữ liệu OpenAlex cập nhật liên tục từ nhiều nguồn nên đôi khi có thể bị trùng lặp bản ghi."
  },
  "dbsnp-database": {
    title: "Tra cứu biến thể di truyền (dbSNP)",
    why: "Tra cứu các thông tin cơ bản của một biến thể di truyền ngắn (đột biến điểm, indel) dựa trên mã rsID chuẩn.",
    how: "Truy vấn dbSNP API để lấy vị trí trên bộ gen (GRCh37/GRCh38), các gen bị ảnh hưởng và thông tin lâm sàng liên quan.",
    use: "Sử dụng khi bạn có mã rsID (ví dụ: rs334) và muốn biết đột biến này gây ra thay đổi gì trên gen nào.",
    scenario: "### Yêu cầu:\n> \"rs334 là biến thể gì và nằm trên gen nào?\"\n\n### Phản hồi:\n> \"rs334 là đột biến điểm trên gen HBB gây ra thay đổi axit amin Glu6Val. Vị trí trên bộ gen GRCh38 là chr11:5227002.\"",
    gotchas: "Đột biến có thể có nhiều tên gọi khác nhau, tra cứu bằng rsID là cách định danh chính xác nhất."
  },
  "uv": {
    title: "Quản lý môi trường Python (uv)",
    why: "Giúp tạo lập môi trường ảo và cài đặt các thư viện Python nhanh gấp 10-100 lần so với công cụ pip hoặc conda thông thường.",
    how: "Sử dụng CLI của công cụ `uv` bằng Rust để giải quyết các phụ thuộc gói và đồng bộ hóa môi trường ảo tức thời.",
    use: "Sử dụng khi bắt đầu một dự án Python mới hoặc cần cài đặt nhanh các thư viện khoa học nặng.",
    scenario: "### Yêu cầu:\n> \"Tạo môi trường ảo mới và cài đặt numpy.\"\n\n### Phản hồi:\n> \"Tôi sẽ sử dụng công cụ `uv` để thực hiện yêu cầu này:\n```bash\nuv venv\nuv pip install numpy\n```\"",
    gotchas: "Đảm bảo rằng công cụ `uv` đã được thêm vào biến môi trường PATH của hệ thống."
  },
  "foldseek-structural-search": {
    title: "So sánh cấu trúc 3D Protein (Foldseek)",
    why: "Tìm kiếm các protein có hình dạng cấu trúc 3D tương tự nhau, giúp phát hiện mối quan hệ chức năng ngay cả khi chuỗi gen khác biệt hoàn toàn.",
    how: "Sử dụng thuật toán Foldseek để so sánh cấu hình không gian của tệp cấu trúc (PDB/CIF) đầu vào chống lại cơ sở dữ liệu PDB/AlphaFold.",
    use: "Sử dụng khi so sánh chuỗi axit amin không tìm thấy tương đồng nhưng bạn nghi ngờ protein có cùng kiểu gập cuộn chức năng.",
    scenario: "### Yêu cầu:\n> \"Tìm cấu trúc tương đồng trong PDB cho file model.pdb của tôi.\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy Foldseek đối chiếu cấu trúc của bạn và xuất ra các protein tương đồng không gian cao nhất.\"",
    gotchas: "Bắt buộc phải cung cấp tệp tọa độ cấu trúc 3D hợp lệ (.pdb hoặc .cif)."
  },
  "workflow-skill-creator": {
    title: "Đóng gói kỹ năng tự động",
    why: "Giúp người dùng lưu trữ lại các quy trình làm việc phức tạp (gồm nhiều bước chạy lệnh, gọi API liên tục) thành một kỹ năng Agent tái sử dụng.",
    how: "Phân tích nhật ký lịch sử lệnh đã chạy, chiết xuất các bước logic cốt lõi và đóng gói thành tệp cấu hình Skill chuẩn.",
    use: "Sử dụng khi bạn đã thực hiện thành công một quy trình thủ công phức tạp và muốn Agent tự động làm lại quy trình đó sau này.",
    scenario: "### Yêu cầu:\n> \"Lưu quy trình dọn dẹp thư mục và chạy test này lại thành một skill.\"\n\n### Phản hồi:\n> \"Tôi sẽ tổng hợp lại các bước lệnh đã chạy và tạo ra tệp SKILL.md mới để lưu trữ thành skill tái sử dụng cho bạn.\"",
    gotchas: "Rà soát và tham số hóa các giá trị cố định (như đường dẫn tệp cụ thể) trong quy trình để skill chạy linh hoạt hơn."
  },
  "literature-search-biorxiv": {
    title: "Tra cứu bài báo tiền ấn phẩm (bioRxiv)",
    why: "Tiếp cận các phát hiện sinh học và y khoa mới nhất trước khi chúng trải qua quá trình bình duyệt tạp chí kéo dài hàng tháng.",
    how: "Truy vấn API bioRxiv/medRxiv để lấy thông tin các bài báo tiền ấn phẩm theo khoảng thời gian và danh mục chuyên ngành.",
    use: "Sử dụng khi cần theo dõi các phát hiện khoa học đột phá vừa diễn ra trong tuần hoặc tháng gần nhất.",
    scenario: "### Yêu cầu:\n> \"Tìm các nghiên cứu tiền ấn phẩm mới nhất về ung thư phổi trên bioRxiv.\"\n\n### Phản hồi:\n> \"Tôi sẽ quét bioRxiv và trích xuất danh sách các bài báo mới nhất liên quan đến từ khóa này cho bạn.\"",
    gotchas: "Vì là bài báo tiền ấn phẩm, thông tin chưa được kiểm chứng độc lập hoàn toàn, cần đọc với thái độ cẩn trọng."
  },
  "alphagenome-single-variant-analysis": {
    title: "Đánh giá biến thể di truyền (AlphaGenome)",
    why: "Dự đoán ảnh hưởng chức năng của các đột biến điểm lên các đặc tính sinh học phân tử như biểu hiện gen và cấu trúc nhiễm sắc thể.",
    how: "Sử dụng mô hình học sâu AlphaGenome để tính toán tác động của biến thể lên chromatin, histone và liên kết nhân tố phiên mã.",
    use: "Sử dụng khi phân tích các đột biến nằm ngoài vùng mã hóa protein để tìm cơ chế gây bệnh sinh học.",
    scenario: "### Yêu cầu:\n> \"Đột biến này tại promoter gen X ảnh hưởng thế nào đến biểu hiện gen?\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy mô hình AlphaGenome. Kết quả dự đoán đột biến này làm giảm 40% khả năng liên kết của RNA Polymerase II, dẫn đến giảm biểu hiện gen.\"",
    gotchas: "Mô hình đưa ra kết quả dự đoán xác suất, cần đối chiếu thêm với các bằng chứng thực nghiệm nếu có."
  },
  "interpro-database": {
    title: "Nhận diện domain Protein (InterPro)",
    why: "Phát hiện các vùng chức năng (miền cấu trúc - Domain) và phân loại họ protein từ một chuỗi axit amin chưa rõ nguồn gốc.",
    how: "Quét chuỗi axit amin chống lại tập hợp cơ sở dữ liệu chữ ký protein (InterPro) bao gồm Pfam, PROSITE, CDD.",
    use: "Sử dụng khi phân tích cấu trúc của một protein mới để xác định xem nó có khả năng xúc tác phản ứng nào.",
    scenario: "### Yêu cầu:\n> \"Protein này có chứa miền kinase hay không?\"\n\n### Phản hồi:\n> \"Tôi sẽ quét chuỗi axit amin bằng InterPro. Kết quả phát hiện một miền protein Kinase hoạt tính cao nằm ở vị trí axit amin thứ 250 đến 480.\"",
    gotchas: "Các protein lớn có thể chứa nhiều miền cấu trúc xếp chồng lên nhau, cần chú ý tọa độ của từng miền."
  },
  "scienceskillscommon": {
    title: "Tiện ích lập trình khoa học",
    why: "Cung cấp các module lập trình chung, xử lý gọi mạng an toàn và cơ chế giới hạn tần suất gọi (rate limiting) cho các công cụ khoa học.",
    how: "Đóng gói các hàm kết nối HTTP Client dùng chung, tự động thử lại khi lỗi mạng (retry mechanism) và tuân thủ giới hạn API.",
    use: "Sử dụng làm thư viện bổ trợ khi viết các công cụ kết nối API sinh học để tránh bị khóa IP do gửi quá nhiều yêu cầu.",
    scenario: "### Yêu cầu:\n> \"Tôi muốn viết script tải hàng loạt dữ liệu từ NCBI mà không bị chặn IP.\"\n\n### Phản hồi:\n> \"Tôi sẽ tích hợp module HTTP Client từ scienceskillscommon để tự động quản lý tốc độ gửi yêu cầu và tự động thử lại khi gặp lỗi mạng.\"",
    gotchas: "Đây là thư viện nền tảng bổ trợ, không phải là một công cụ phân tích dữ liệu trực tiếp."
  },
  "jaspar-database": {
    title: "Tra cứu mô-típ liên kết TF (JASPAR)",
    why: "Cung cấp ma trận tần suất vị trí (PFM/PWM) mô tả đặc tính chuỗi DNA mà nhân tố phiên mã (TF) ưu tiên liên kết.",
    how: "Truy xuất cơ sở dữ liệu JASPAR để lấy ma trận liên kết của các nhân tố phiên mã trên các loài sinh vật.",
    use: "Sử dụng khi viết thuật toán quét bộ gen để tìm kiếm các vị trí điều hòa phiên mã tiềm năng.",
    scenario: "### Yêu cầu:\n> \"Lấy ma trận liên kết của nhân tố GATA1 ở người.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy cập JASPAR và tải về ma trận tần suất vị trí (PFM) của nhân tố GATA1 dưới dạng định dạng MEME cho bạn.\"",
    gotchas: "Mô-típ liên kết chỉ thể hiện ái lực lý thuyết, việc TF có thực sự liên kết trong tế bào hay không phụ thuộc vào trạng thái chromatin."
  },
  "encode-ccres-database": {
    title: "Tra cứu vùng điều hòa gen (ENCODE)",
    why: "Xác định các vùng DNA có chức năng điều hòa hoạt động của gen (như promoter, enhancer) trong bộ gen người.",
    how: "Truy vấn cơ sở dữ liệu cCREs của dự án ENCODE thông qua cổng thông tin SCREEN GraphQL API.",
    use: "Sử dụng khi nghiên cứu cơ chế biểu hiện gen hoặc đánh giá các biến thể không mã hóa liên quan đến bệnh tật.",
    scenario: "### Yêu cầu:\n> \"Tìm các enhancer tiềm năng nằm trong khoảng 50kb quanh gen MYC.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn dữ liệu ENCODE và liệt kê danh sách các vùng cCREs hoạt động trong khu vực này.\"",
    gotchas: "Trạng thái hoạt động của các vùng điều hòa (enhancer) thay đổi rất lớn tùy thuộc vào loại tế bào hoặc mô."
  },
  "protein-sequence-msa": {
    title: "Căn hàng đa trình tự Protein (MSA)",
    why: "So sánh nhiều chuỗi protein cùng lúc để tìm ra các axit amin được bảo tồn cao nhất, từ đó xác định vị trí hoạt động cốt lõi của protein.",
    how: "Sử dụng công cụ Clustal Omega của EMBL-EBI để xếp hàng các chuỗi axit amin đầu vào và tạo tệp căn chỉnh.",
    use: "Sử dụng khi xây dựng cây phát sinh loài hoặc phân tích đột biến trên các loài sinh vật khác nhau.",
    scenario: "### Yêu cầu:\n> \"Căn chỉnh chuỗi gen insulin của người, chuột và lợn.\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy Clustal Omega để căn chỉnh 3 chuỗi protein này và xuất ra báo cáo chỉ ra các axit amin được bảo tồn.\"",
    gotchas: "Giới hạn tối đa 4000 chuỗi trình tự cho một lượt chạy để tránh quá tải bộ nhớ."
  },
  "clinical-trials-database": {
    title: "Tra cứu thử nghiệm lâm sàng",
    why: "Tra cứu thông tin chi tiết về các nghiên cứu y khoa, thuốc đang thử nghiệm trên người bệnh và tiêu chuẩn tuyển chọn bệnh nhân.",
    how: "Kết nối API của trang ClinicalTrials.gov để lọc dữ liệu thử nghiệm theo tên bệnh, tên thuốc hoặc giai đoạn.",
    use: "Sử dụng khi cần tìm kiếm cơ hội điều trị thử nghiệm cho bệnh nhân hoặc nghiên cứu xu hướng phát triển thuốc mới.",
    scenario: "### Yêu cầu:\n> \"Tìm các thử nghiệm lâm sàng phase 3 đang tuyển bệnh nhân ung thư vú.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn ClinicalTrials.gov và xuất ra danh sách các thử nghiệm phase 3 thỏa mãn kèm thông tin liên hệ của trung tâm tuyển chọn.\"",
    gotchas: "Thông tin thử nghiệm lâm sàng cập nhật phụ thuộc vào nhà tài trợ, cần kiểm tra kỹ ngày cập nhật gần nhất."
  },
  "ensembl-database": {
    title: "Tra cứu thông tin bộ gen Ensembl",
    why: "Tra cứu cấu trúc chi tiết của gen (vị trí intron, exon, các transcript) và dự đoán nhanh ảnh hưởng sinh học của đột biến (VEP).",
    how: "Truy vấn hệ thống cơ sở dữ liệu Ensembl REST API để lấy trình tự gen hoặc chạy dự đoán Consequences của đột biến.",
    use: "Sử dụng làm công cụ dịch dịch học gen cơ bản và phân tích ảnh hưởng của biến thể di truyền lên các transcript.",
    scenario: "### Yêu cầu:\n> \"Gen BRCA2 có bao nhiêu transcript?\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn Ensembl. Gen BRCA2 ở người có 5 transcript chính, tôi sẽ liệt kê các mã transcript tương ứng cho bạn.\"",
    gotchas: "Lưu ý hệ tham chiếu tọa độ bộ gen (GRCh37/h19 hoặc GRCh38/h38) khi tra cứu tọa độ."
  },
  "clinvar-database": {
    title: "Ý nghĩa lâm sàng đột biến (ClinVar)",
    why: "Giúp xác định xem một đột biến gen cụ thể đã từng được báo cáo là gây bệnh (Pathogenic) hay lành tính (Benign) trong y văn lâm sàng.",
    how: "Truy vấn cơ sở dữ liệu ClinVar của NCBI bằng mã rsID hoặc tọa độ đột biến để lấy phân loại mức độ gây bệnh.",
    use: "Sử dụng làm bằng chứng lâm sàng cốt lõi khi chẩn đoán bệnh di truyền cho bệnh nhân.",
    scenario: "### Yêu cầu:\n> \"Biến thể rs80357906 có gây ung thư không?\"\n\n### Phản hồi:\n> \"Tôi sẽ tra cứu ClinVar. Biến thể rs80357906 được phân loại là Gây bệnh (Pathogenic), liên quan trực tiếp đến ung thư vú di truyền.\"",
    gotchas: "Nhiều biến thể có phân loại mâu thuẫn giữa các phòng thí nghiệm hoặc được xếp vào nhóm chưa rõ ý nghĩa (VUS)."
  },
  "pubchem-database": {
    title: "Tra cứu hợp chất hóa học (PubChem)",
    why: "Tra cứu công thức, tính chất vật lý, độc tính và các nghiên cứu liên quan đến bất kỳ phân tử hoặc hợp chất hóa học nào.",
    how: "Truy cập cơ sở dữ liệu PubChem thông qua PUG-REST API để tìm kiếm theo tên chất, mã CID hoặc cấu trúc SMILES.",
    use: "Sử dụng khi nghiên cứu độc tính của chất, chuẩn bị hóa chất thí nghiệm hoặc tìm kiếm công thức hóa học cơ bản.",
    scenario: "### Yêu cầu:\n> \"Lấy thông tin công thức hóa học của Aspirin.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy cập PubChem. Aspirin có mã CID là 2244, công thức hóa học C9H8O4, tôi sẽ xuất ra các thông số tính chất vật lý khác cho bạn.\"",
    gotchas: "Hợp chất có thể có rất nhiều tên thương mại khác nhau, hãy ưu tiên dùng mã CID hoặc cấu trúc SMILES để tìm kiếm chính xác."
  },
  "openfda-database": {
    title: "Tra cứu an toàn dược phẩm FDA",
    why: "Tra cứu các báo cáo tác dụng phụ thực tế, thông tin thu hồi thuốc bị lỗi và hướng dẫn sử dụng được phê duyệt bởi FDA Mỹ.",
    how: "Truy vấn công cụ tìm kiếm openFDA API để lọc các báo cáo biến cố có hại (Adverse events) và các quyết định thu hồi sản phẩm.",
    use: "Sử dụng khi đánh giá độ an toàn lâu dài của thuốc sau khi lưu hành trên thị trường.",
    scenario: "### Yêu cầu:\n> \"Thống kê tác dụng phụ phổ biến nhất của Metformin.\"\n\n### Phản hồi:\n> \"Tôi sẽ truy vấn dữ liệu openFDA. Các biến cố có hại được báo cáo nhiều nhất liên quan đến Metformin là tiêu chảy và buồn nôn.\"",
    gotchas: "Báo cáo tác dụng phụ y khoa mang tính tự nguyện nên không chứng minh mối quan hệ nhân quả trực tiếp 100%."
  },
  "human-protein-atlas-database": {
    title: "Bản đồ biểu hiện protein (HPA)",
    why: "Biết được vị trí chính xác của protein phân bố ở đâu trong tế bào và mức độ biểu hiện ở các mô cơ quan khỏe mạnh/ung thư.",
    how: "Truy cập Human Protein Atlas (HPA) API để tải dữ liệu biểu hiện protein thực nghiệm nhuộm hóa mô miễn dịch (IHC).",
    use: "Sử dụng khi cần xác thực xem đích protein mục tiêu có thực sự hiện diện trên bề mặt tế bào bệnh lý hay không.",
    scenario: "### Yêu cầu:\n> \"Protein HER2 có định vị ở đâu trong tế bào?\"\n\n### Phản hồi:\n> \"Tôi sẽ kiểm tra HPA. Protein HER2 định vị chủ yếu tại màng tế bào. Tôi sẽ hiển thị hình ảnh nhuộm hóa mô miễn dịch IHC của nó trên mô ung thư vú.\"",
    gotchas: "Ảnh chụp IHC là kết quả bán định lượng, cần đối chiếu thêm với dữ liệu định lượng RNA-Seq."
  },
  "android-cli": {
    title: "Android CLI",
    why: "Khởi tạo, cấu hình, quản lý SDK và thiết lập thiết bị ảo/thật chạy Android trực tiếp bằng các dòng lệnh CLI.",
    how: "Sử dụng các công cụ `sdkmanager`, `adb`, và `avdmanager` để điều khiển môi trường Android.",
    use: "Sử dụng khi viết kịch bản tự động hóa CI/CD cho dự án di động hoặc khi cần thao tác nhanh trên thiết bị qua terminal.",
    scenario: "### Yêu cầu:\n> \"Kiểm tra danh sách thiết bị Android đang kết nối và cài đặt file APK này.\"\n\n### Phản hồi:\n> \"Tôi sẽ liệt kê thiết bị và cài đặt APK bằng lệnh:\"\n```bash\nadb devices\nadb install app-debug.apk\n```",
    gotchas: "Yêu cầu cài đặt sẵn Android SDK và cấu hình đúng biến môi trường ANDROID_HOME."
  },
  "flutter-implement-json-serialization": {
    title: "Tự động hóa JSON Flutter",
    why: "Tránh viết code thủ công nhàm chán và dễ sai sót khi chuyển đổi dữ liệu qua lại giữa định dạng JSON và đối tượng Dart (Model Class).",
    how: "Cấu hình package json_serializable và chạy build_runner để tự động tạo ra file `.g.dart` chứa mã serialization.",
    use: "Sử dụng trong mọi dự án Flutter khi xây dựng lớp Model để giao tiếp dữ liệu với API Server.",
    scenario: "### Yêu cầu:\n> \"Tạo Model Class cho User có serialization JSON.\"\n\n### Phản hồi:\n> \"Tôi sẽ cấu hình class User với annotation `@JsonSerializable()` và chạy build_runner:\n```bash\ndart run build_runner build\n```\"",
    gotchas: "Mỗi lần thay đổi cấu trúc class Model, bắt buộc phải chạy lại lệnh build_runner để cập nhật file sinh mã."
  },
  "dart-use-pattern-matching": {
    title: "So khớp mẫu Dart hiện đại",
    why: "Viết mã nguồn ngắn gọn, tường minh và an toàn hơn khi xử lý rẽ nhánh logic phức tạp hoặc phân tách dữ liệu.",
    how: "Áp dụng cú pháp Pattern Matching, Record và Switch Expression giới thiệu từ phiên bản Dart 3.0.",
    use: "Sử dụng khi cấu trúc lại các đoạn mã switch lồng nhau phức tạp hoặc khi nhận dữ liệu từ các hàm trả về nhiều giá trị dạng Record.",
    scenario: "### Yêu cầu:\n> \"Viết switch expression ngắn gọn đổi state mạng thành widget.\"\n\n### Phản hồi:\n> \"Tôi sẽ sử dụng switch expression hiện đại của Dart để viết code ngắn gọn:\n```dart\nreturn switch (state) {\n  Loading() => CircularProgress(),\n  Success(data) => Text(data),\n  Error(err) => Text(err),\n};\n```\"",
    gotchas: "Cần đảm bảo dự án sử dụng Dart SDK phiên bản tối thiểu từ 3.0 trở lên."
  },
  "flutter-add-widget-test": {
    title: "Viết kiểm thử giao diện Flutter",
    why: "Đảm bảo các widget giao diện nhỏ hiển thị đúng thông tin và phản hồi chính xác khi người dùng vuốt chạm.",
    how: "Sử dụng công cụ `flutter_test` tích hợp sẵn để xây dựng môi trường giả lập dựng hình widget và mô phỏng tương tác người dùng.",
    use: "Sử dụng khi xây dựng các component UI dùng chung trong dự án lớn để tránh bị lỗi hiển thị sau này.",
    scenario: "### Yêu cầu:\n> \"Viết test kiểm tra xem nút Đăng nhập có bị vô hiệu hóa khi ô mật khẩu trống.\"\n\n### Phản hồi:\n> \"Tôi sẽ viết một bài Widget Test sử dụng `WidgetTester` để mô phỏng tương tác nhập liệu và kiểm tra nút:\n```dart\nawait tester.pumpWidget(MyLoginPage());\nawait tester.enterText(find.byType(TextField), 'email@test.com');\n```\"",
    gotchas: "Widget Test chạy trên môi trường giả lập không dựng hình thật, nên không thể kiểm thử các hành vi render pixel vật lý."
  },
  "flutter-use-http-package": {
    title: "Truy vấn API HTTP trong Flutter",
    why: "Giúp ứng dụng di động kết nối mạng, gửi nhận dữ liệu và giao tiếp trơn tru với các dịch vụ API bên ngoài.",
    how: "Sử dụng gói `http` của nhóm Dart để thực thi các yêu cầu mạng chuẩn HTTP/HTTPS và phân tích dữ liệu JSON trả về.",
    use: "Sử dụng ở lớp truyền tải dữ liệu (Data Provider) của ứng dụng để kết nối tới RESTful Backend API.",
    scenario: "### Yêu cầu:\n> \"Gửi yêu cầu POST đăng ký tài khoản mới lên server.\"\n\n### Phản hồi:\n> \"Tôi sẽ sử dụng `http.post` để gửi thông tin và trả về token:\n```dart\nfinal response = await http.post(Uri.parse('https://api.test/register'), body: {...});\n```\"",
    gotchas: "Luôn xử lý các trường hợp lỗi mạng hoặc timeout bằng khối try-catch để ứng dụng không bị crash đột ngột."
  },
  "flutter-build-responsive-layout": {
    title: "Thiết kế UI Responsive Flutter",
    why: "Đảm bảo giao diện ứng dụng hiển thị đẹp mắt, cân đối trên mọi kích thước màn hình từ điện thoại nhỏ đến máy tính bảng và màn hình desktop.",
    how: "Sử dụng các widget bố cục linh hoạt như LayoutBuilder, MediaQuery, AspectRatio, Expanded và Flexible để điều chỉnh kích thước động.",
    use: "Sử dụng khi phát hành ứng dụng chạy trên đa nền tảng (Android, iOS, Web, Desktop) từ một nguồn mã duy nhất.",
    scenario: "### Yêu cầu:\n> \"Làm bố cục 2 cột trên tablet và 1 cột trên mobile.\"\n\n### Phản hồi:\n> \"Tôi sẽ bọc bố cục bằng `LayoutBuilder` và kiểm tra constraints:\n```dart\nLayoutBuilder(builder: (context, constraints) {\n  if (constraints.maxWidth > 600) return Row(children: [...]);\n  return Column(children: [...]);\n})\n```\"",
    gotchas: "Hạn chế sử dụng kích thước pixel cứng, hãy ưu tiên các tỷ lệ phần trăm hoặc bố cục co giãn."
  },
  "flutter-apply-architecture-best-practices": {
    title: "Kiến trúc ứng dụng Flutter chuẩn",
    why: "Giúp mã nguồn dự án dễ đọc, dễ bảo trì, dễ viết test và có thể mở rộng quy mô đội ngũ phát triển mà không bị chồng chéo code.",
    how: "Tổ chức dự án theo mô hình phân lớp rõ ràng: Lớp giao diện (UI Layer), Lớp xử lý trạng thái (Business Logic) và Lớp dữ liệu (Data Layer).",
    use: "Áp dụng ngay từ bước khởi tạo dự án Flutter để tránh việc viết toàn bộ code vào một file chính duy nhất.",
    scenario: "### Yêu cầu:\n> \"Hãy tổ chức cấu trúc thư mục cho tính năng đăng nhập.\"\n\n### Phản hồi:\n> \"Tôi sẽ chia mã nguồn thành các thư mục: UI (`login_page.dart`), Business Logic (`login_cubit.dart`) và Data (`auth_repository.dart`).\"",
    gotchas: "Không để lớp giao diện (UI) truy cập hoặc gọi trực tiếp API mạng, mọi kết nối phải đi qua lớp Repository trung gian."
  },
  "dart-generate-test-mocks": {
    title: "Giả lập kiểm thử Dart (Mockito)",
    why: "Giúp cô lập mã nguồn cần kiểm thử bằng cách giả lập các hành vi của cơ sở dữ liệu hoặc API mạng bên ngoài, giúp test chạy nhanh và ổn định.",
    how: "Sử dụng package `mockito` kết hợp với annotation `@GenerateMocks` và chạy build_runner để tạo tự động các lớp Mock.",
    use: "Sử dụng khi viết Unit Test cho các class dịch vụ có phụ thuộc vào mạng internet hoặc bộ nhớ vật lý thiết bị.",
    scenario: "### Yêu cầu:\n> \"Tạo class giả lập cho HttpClient để viết test cho UserService.\"\n\n### Phản hồi:\n> \"Tôi sẽ khai báo annotation `@GenerateMocks([http.Client])` và chạy build_runner để tạo tự động file mock cho bạn:\n```bash\ndart run build_runner build\n```\"",
    gotchas: "Lớp giả lập được sinh ra tự động trong file `.mocks.dart`, cần import đúng file này để viết test."
  },
  "dart-use-ffigen": {
    title: "Liên kết mã nguồn Dart FFI",
    why: "Tự động hóa hoàn toàn việc viết mã cầu nối (bindings) giữa Dart và thư viện C/C++ gốc, loại bỏ việc viết code thủ công phức tạp dễ sai sót.",
    how: "Sử dụng công cụ `ffigen` để phân tích tệp tiêu đề C (`.h`) và tự động sinh ra mã liên kết Dart tương ứng.",
    use: "Sử dụng khi bạn muốn tích hợp thư viện C hiệu năng cao vào ứng dụng Flutter/Dart.",
    scenario: "### Yêu cầu:\n> \"Tự động sinh mã bindings Dart cho file tiêu đề header.h của C.\"\n\n### Phản hồi:\n> \"Tôi sẽ tạo file cấu hình `ffigen.yaml` và chạy lệnh ffigen để sinh mã Dart tự động:\n```bash\ndart run ffigen --config ffigen.yaml\n```\"",
    gotchas: "Đảm bảo cấu hình đúng đường dẫn Clang trên máy tính để công cụ ffigen có thể phân tích cú pháp tệp header C."
  },
  "flutter-add-widget-preview": {
    title: "Xem trước Widget Flutter",
    why: "Giúp nhà phát triển xem ngay giao diện hiển thị của các Widget nhỏ một cách trực quan mà không cần khởi động toàn bộ ứng dụng lớn.",
    how: "Tích hợp thư viện preview vào dự án, cấu hình các biến thể giao diện và dựng hình riêng biệt.",
    use: "Sử dụng khi xây dựng thư viện thành phần giao diện (Design System) và muốn duyệt nhanh các trạng thái UI.",
    scenario: "### Yêu cầu:\n> \"Tạo preview xem trước nút CustomButton ở cả theme sáng và tối.\"\n\n### Phản hồi:\n> \"Tôi sẽ thiết lập file cấu hình preview và chạy xem trước Widget CustomButton cho bạn.\"",
    gotchas: "Hãy đảm bảo Widget xem trước không thực hiện các tác vụ gọi mạng hoặc truy vấn DB thực tế."
  },
  "flutter-setup-declarative-routing": {
    title: "Định tuyến Declarative Flutter",
    why: "Giúp quản lý luồng điều hướng trang, xử lý lịch sử duyệt trang và deep-linking (URL) đồng bộ trên cả nền tảng Mobile và Web.",
    how: "Cấu hình Router của ứng dụng sử dụng gói `go_router` với các khai báo đường dẫn (Route) phân cấp rõ ràng.",
    use: "Sử dụng trong các ứng dụng Flutter Web hoặc ứng dụng lớn có nhiều trang lồng nhau phức tạp.",
    scenario: "### Yêu cầu:\n> \"Cấu hình GoRouter điều hướng đường dẫn chi tiết sản phẩm `/products/:id`.\"\n\n### Phản hồi:\n> \"Tôi sẽ khởi tạo `GoRouter` và cấu hình route chi tiết sản phẩm cho bạn:\n```dart\nGoRoute(path: '/products/:id', builder: (context, state) => ProductPage(id: state.pathParameters['id']!))\n```\"",
    gotchas: "Cần xử lý cẩn thận các trường hợp bảo mật (như chuyển hướng về trang login nếu người dùng chưa đăng nhập)."
  },
  "dart-resolve-package-conflicts": {
    title: "Gỡ lỗi xung đột thư viện Dart",
    why: "Giải quyết nhanh các lỗi xung đột phiên bản phụ thuộc (dependency conflict) khi chạy lệnh `pub get` khiến dự án không thể khởi động.",
    how: "Phân tích cây phụ thuộc, xác định thư viện gây xung đột phiên bản và áp dụng ghi đè hoặc nâng cấp gói phù hợp.",
    use: "Sử dụng ngay khi lệnh `pub get` trả về lỗi không thể tìm thấy phiên bản thư viện thỏa dụng chung.",
    scenario: "### Yêu cầu:\n> \"Giải quyết lỗi xung đột thư viện http trong file pubspec.yaml.\"\n\n### Phản hồi:\n> \"Tôi sẽ kiểm tra cây phụ thuộc và tạm thời dùng `dependency_overrides` trong file `pubspec.yaml` để giải quyết:\n```yaml\ndependency_overrides:\n  http: ^1.2.0\n```\"",
    gotchas: "Sử dụng `dependency_overrides` chỉ là giải pháp tạm thời, tốt nhất nên cập nhật các gói liên quan lên phiên bản mới nhất."
  },
  "dart-collect-coverage": {
    title: "Thu thập bao phủ code Dart",
    why: "Đo lường xem các bài test đã bao phủ được bao nhiêu phần trăm số dòng mã nguồn thực tế của dự án, tránh bỏ sót lỗi ẩn.",
    how: "Chạy các bài kiểm thử với cờ thu thập dữ liệu coverage, sau đó chuyển đổi kết quả thành định dạng báo cáo LCOV/HTML trực quan.",
    use: "Sử dụng trong quy trình CI/CD tự động trước khi merge code mới vào nhánh chính của dự án.",
    scenario: "### Yêu cầu:\n> \"Chạy test và xuất file báo cáo coverage LCOV.\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy test có bật cờ coverage và xuất file LCOV cho bạn:\n```bash\nflutter test --coverage\n```\"",
    gotchas: "Bao phủ mã nguồn 100% không đồng nghĩa với việc mã nguồn hoàn toàn không có lỗi logic, cần chú ý cả chất lượng của các test case."
  },
  "dart-setup-ffi-assets": {
    title: "Tích hợp thư viện C gốc",
    why: "Biên dịch và nhúng trực tiếp mã nguồn C/C++ vào ứng dụng Flutter một cách tự động, tận dụng tối đa hiệu năng phần cứng.",
    how: "Cấu hình hệ thống Native Assets của Dart (hook/build.dart) để tự động biên dịch mã nguồn C gốc khi build ứng dụng di động.",
    use: "Sử dụng khi viết các thư viện xử lý đồ họa, âm thanh hoặc thuật toán nặng cần chạy ở tốc độ bản xứ.",
    scenario: "### Yêu cầu:\n> \"Tự động biên dịch file C/C++ khi đóng gói app Flutter.\"\n\n### Phản hồi:\n> \"Tôi sẽ thiết lập file `hook/build.dart` để tự động hóa biên dịch mã C thành các thư viện động khi build app cho bạn.\"",
    gotchas: "Tính năng Native Assets yêu cầu Flutter SDK phiên bản mới và cần cấu hình đúng trình biên dịch GCC/Clang trên máy."
  },
  "flutter-fix-layout-issues": {
    title: "Sửa lỗi tràn giao diện Flutter",
    why: "Giải quyết nhanh các lỗi giao diện phổ biến như tràn màn hình, hoặc lỗi giao diện biến mất do chiều cao vô tận.",
    how: "Xác định phần tử gây lỗi bằng DevTools Inspector, bọc phần tử bằng các widget điều hướng luồng như Expanded, Flexible hoặc SingleChildScrollView.",
    use: "Sử dụng khi giao diện ứng dụng hiển thị lỗi sọc vàng đen trên thiết bị màn hình nhỏ.",
    scenario: "### Yêu cầu:\n> \"Sửa lỗi giao diện ListView bị tràn màn hình hiển thị sọc vàng đen.\"\n\n### Phản hồi:\n> \"Tôi sẽ bọc widget `ListView` bằng widget `Expanded` trong `Column` để khắc phục lỗi tràn giao diện:\n```dart\nColumn(children: [Expanded(child: ListView(...))])\n```\"",
    gotchas: "Luôn kiểm tra thuộc tính ràng buộc kích thước (Constraints) của các widget chứa phần tử con linh hoạt."
  },
  "dart-migrate-to-checks-package": {
    title: "Nâng cấp xác thực test (checks)",
    why: "Giúp các câu lệnh xác thực (assertions) trong mã kiểm thử dễ đọc, dễ viết và cung cấp thông báo lỗi chi tiết hơn khi test thất bại.",
    how: "Chuyển đổi cú pháp kiểm thử cũ dùng gói `package:matcher` sang gói kiểm tra hiện đại `package:checks`.",
    use: "Sử dụng khi nâng cấp thư viện test của dự án lên chuẩn Dart hiện đại giúp tăng năng suất viết test.",
    scenario: "### Yêu cầu:\n> \"Chuyển expect(value, equals(10)) sang package:checks.\"\n\n### Phản hồi:\n> \"Tôi sẽ nâng cấp câu lệnh kiểm thử sang checks:\n```dart\ncheck(value).equals(10);\n```\"",
    gotchas: "Hãy chắc chắn dự án đã thêm gói `checks` vào phần `dev_dependencies` trong file pubspec."
  },
  "dart-fix-runtime-errors": {
    title: "Sửa lỗi runtime Flutter tự động",
    why: "Tự động chẩn đoán và khắc phục nhanh các lỗi phát sinh khi ứng dụng đang chạy mà không cần dò tìm thủ công.",
    how: "Đọc stack trace lỗi runtime từ log hệ thống, định vị chính xác dòng mã nguồn gây lỗi và áp dụng sửa lỗi tức thì bằng hot reload.",
    use: "Sử dụng trong quá trình debug trực tiếp khi ứng dụng liên tục bị văng hoặc hiển thị màn hình đỏ.",
    scenario: "### Yêu cầu:\n> \"Sửa lỗi crash màn hình đỏ do gọi biến null.\"\n\n### Phản hồi:\n> \"Tôi sẽ phân tích stack trace, bổ sung toán tử kiểm tra an toàn `?` và chạy hot reload để khắc phục ngay:\n```dart\nfinal name = user?.name;\n```\"",
    gotchas: "Đảm bảo thiết bị ảo hoặc thật đang kết nối ổn định ở chế độ debug để thực thi hot reload."
  },
  "dart-add-unit-test": {
    title: "Viết Unit Test trong Dart",
    why: "Bảo vệ các hàm xử lý logic nghiệp vụ quan trọng không bị thay đổi hành vi ngoài ý muốn khi lập trình viên cập nhật code mới.",
    how: "Thiết lập cấu trúc thư mục test chuẩn, sử dụng `package:test` để viết các nhóm kiểm thử và chạy xác thực các giá trị đầu ra.",
    use: "Áp dụng cho mọi hàm tính toán toán học, lọc dữ liệu hoặc định dạng văn bản thuần túy không chứa giao diện.",
    scenario: "### Yêu cầu:\n> \"Viết unit test kiểm tra hàm định dạng tiền tệ formatCurrency.\"\n\n### Phản hồi:\n> \"Tôi sẽ tạo file `test/format_currency_test.dart` và viết các trường hợp kiểm thử:\n```dart\ntest('formatCurrency returns dot-separated values', () {\n  expect(formatCurrency(1000), '1.000');\n});\n```\"",
    gotchas: "Tệp kiểm thử phải nằm trong thư mục `test/` và tên file phải kết thúc bằng hậu tố `_test.dart`."
  },
  "flutter-add-integration-test": {
    title: "Viết kiểm thử tích hợp Flutter",
    why: "Kiểm tra toàn bộ luồng hoạt động của ứng dụng trên thiết bị thực tế để đảm bảo hệ thống chạy mượt mà.",
    how: "Sử dụng thư viện `integration_test` để viết kịch bản mô phỏng hành vi vuốt chạm, nhập liệu thật và kiểm tra các thay đổi trên màn hình.",
    use: "Sử dụng trước khi xuất bản ứng dụng lên App Store hoặc Google Play để đảm bảo không có lỗi hệ thống nghiêm trọng.",
    scenario: "### Yêu cầu:\n> \"Viết integration test mô phỏng mở app nhập email rồi click Đăng nhập.\"\n\n### Phản hồi:\n> \"Tôi sẽ viết kịch bản test tích hợp mô phỏng nhập thông tin và bấm nút đăng nhập thực tế:\n```dart\nawait tester.enterText(find.byKey(Key('email')), 'test@mail.com');\nawait tester.tap(find.byKey(Key('login_btn')));\n```\"",
    gotchas: "Integration test chạy thực tế trên thiết bị vật lý hoặc máy ảo nên thời gian thực thi sẽ lâu hơn đáng kể so với unit test thông thường."
  },
  "dart-run-static-analysis": {
    title: "Phân tích cú pháp tĩnh Dart",
    why: "Giúp tự động phát hiện sớm các lỗi cú pháp, cảnh báo code không tối ưu hoặc vi phạm quy tắc phong cách ngay khi gõ code.",
    how: "Chạy công cụ `dart analyze` để quét toàn bộ mã nguồn dự án và tự động áp dụng sửa lỗi nhanh bằng lệnh `dart fix --apply`.",
    use: "Chạy thường xuyên trong quá trình viết code và thiết lập làm bước bắt buộc trước khi commit mã nguồn vào hệ thống Git.",
    scenario: "### Yêu cầu:\n> \"Chạy phân tích cú pháp tĩnh và tự động sửa các lỗi gợi ý trong code.\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy kiểm tra tĩnh và áp dụng các sửa đổi tự động:\n```bash\ndart analyze\ndart fix --apply\n```\"",
    gotchas: "Các quy tắc phân tích tĩnh có thể được tùy biến chi tiết trong file cấu hình `analysis_options.yaml` của dự án."
  },
  "flutter-setup-localization": {
    title: "Cấu hình đa ngôn ngữ Flutter",
    why: "Giúp ứng dụng dễ dàng tiếp cận người dùng toàn cầu bằng cách tự động thay đổi ngôn ngữ hiển thị theo thiết lập máy.",
    how: "Khai báo gói `flutter_localizations` trong cấu hình, tạo các file bản dịch dạng ARB và tự động sinh ra mã bản dịch Dart.",
    use: "Sử dụng khi ứng dụng có định hướng phát hành trên nhiều quốc gia khác nhau.",
    scenario: "### Yêu cầu:\n> \"Tạo file cấu hình đa ngôn ngữ ARB cho tiếng Việt và tiếng Anh.\"\n\n### Phản hồi:\n> \"Tôi sẽ tạo file `l10n.yaml` và sinh ra mã tích hợp dịch thuật đa ngôn ngữ cho bạn.\"",
    gotchas: "Mỗi khi thêm mới nhãn dịch thuật trong file ARB, cần chạy lệnh biên dịch dự án để Flutter tự động cập nhật lớp ngôn ngữ trong Dart."
  },
  "dart-build-cli-app": {
    title: "Xây dựng ứng dụng CLI bằng Dart",
    why: "Xây dựng các công cụ tự động hóa hoặc tiện ích dòng lệnh chạy độc lập cực kỳ nhanh và nhẹ mà không cần đến môi trường máy ảo cồng kềnh.",
    how: "Sử dụng Dart SDK để lập trình ứng dụng dạng dòng lệnh, xử lý tham số đầu vào và biên dịch ra file thực thi chạy độc lập.",
    use: "Sử dụng khi viết các công cụ tự động hóa dự án, kịch bản dọn dẹp thư mục hoặc công cụ hỗ trợ phát triển nội bộ.",
    scenario: "### Yêu cầu:\n> \"Biên dịch ứng dụng Dart CLI này thành file thực thi chạy độc lập.\"\n\n### Phản hồi:\n> \"Tôi sẽ biên dịch ứng dụng Dart của bạn thành tệp thực thi chạy trên hệ điều hành cục bộ:\n```bash\ndart compile exe bin/main.dart\n```\"",
    gotchas: "Hãy chú ý xử lý đúng mã thoát (Exit Codes) của chương trình để các hệ thống CI/CD có thể nhận biết chương trình chạy lỗi hay thành công."
  },
  "firebase-basics": {
    title: "Khởi tạo dịch vụ Firebase",
    why: "Giúp ứng dụng nhanh chóng sở hữu các dịch vụ đám mây mạnh mẽ như Database, Storage, Auth mà không cần tự xây dựng Backend từ đầu.",
    how: "Sử dụng Firebase CLI để kết nối dự án, khởi tạo tệp cấu hình nền tảng và tải về tệp khóa bảo mật tương ứng.",
    use: "Kích hoạt ngay khi bắt đầu tích hợp các dịch vụ đám mây của Firebase vào ứng dụng Web hoặc Mobile.",
    scenario: "### Yêu cầu:\n> \"Khởi tạo dự án Firebase cho ứng dụng của tôi.\"\n\n### Phản hồi:\n> \"Tôi sẽ sử dụng Firebase CLI để kết nối và tạo file cấu hình cho bạn:\n```bash\nfirebase init\n```\"",
    gotchas: "Không được lưu công khai các tệp khóa bảo mật riêng tư lên các kho mã nguồn công cộng như GitHub."
  },
  "firebase-crashlytics": {
    title: "Theo dõi lỗi Crashlytics",
    why: "Tự động ghi nhận và gửi báo cáo chi tiết về các lỗi crash ứng dụng từ thiết bị người dùng về trang quản trị, giúp lập trình viên sửa lỗi từ xa.",
    how: "Tích hợp SDK Firebase Crashlytics vào ứng dụng di động, thiết lập thu thập log lỗi tự động và tải lên tệp ký hiệu.",
    use: "Sử dụng bắt buộc trước khi phát hành ứng dụng di động lên môi trường production cho người dùng thật.",
    scenario: "### Yêu cầu:\n> \"Cấu hình Crashlytics để thu thập lỗi văng ứng dụng trên thiết bị di động.\"\n\n### Phản hồi:\n> \"Tôi sẽ cài đặt thư viện Crashlytics và cấu hình khởi tạo thu thập lỗi tự động cho bạn.\"",
    gotchas: "Cần đảm bảo tải lên đúng tệp dSYM (đối với iOS) hoặc tệp Proguard mapping (đối với Android) để đọc được stack trace rõ ràng."
  },
  "xcode-project-setup": {
    title: "Cấu hình dự án Xcode iOS",
    why: "Giúp tự động cấu hình các cài đặt phức tạp của dự án iOS (Xcode) như thêm Swift Package, cấu hình quyền thiết bị từ dòng lệnh CLI.",
    how: "Sử dụng các công cụ script phân tích cấu trúc tệp `.pbxproj` của Xcode để thêm thư viện và chỉnh sửa tệp Info.plist an toàn.",
    use: "Sử dụng khi phát triển ứng dụng đa nền tảng Flutter/React Native và cần tự động hóa cấu hình iOS mà không cần mở máy Mac dùng giao diện Xcode.",
    scenario: "### Yêu cầu:\n> \"Tự động cấu hình file Xcode dự án .pbxproj để tích hợp Firebase.\"\n\n### Phản hồi:\n> \"Tôi sẽ chạy script tự động chèn thư viện SDK Firebase vào file cấu hình Xcode dự án iOS cho bạn.\"",
    gotchas: "Việc chỉnh sửa thủ công tệp cấu trúc dự án Xcode `.pbxproj` rất dễ gây lỗi hỏng tệp, luôn sao lưu trước khi thực hiện."
  },
  "firebase-data-connect": {
    title: "Cơ sở dữ liệu quan hệ Firebase",
    why: "Cung cấp hệ thống cơ sở dữ liệu quan hệ PostgreSQL đám mây cực kỳ mạnh mẽ, hỗ trợ truy vấn thời gian thực và tự động tạo mã SDK.",
    how: "Thiết kế lược đồ dữ liệu bằng GraphQL, định cấu hình dịch vụ cơ sở dữ liệu và triển khai lên hệ thống Firebase Data Connect.",
    use: "Sử dụng khi ứng dụng cần lưu trữ dữ liệu có cấu trúc quan hệ phức tạp trên đám mây.",
    scenario: "### Yêu cầu:\n> \"Thiết kế bảng User có quan hệ với bảng Post bằng GraphQL trên Firebase.\"\n\n### Phản hồi:\n> \"Tôi sẽ tạo file lược đồ GraphQL và sinh các phương thức truy vấn tự động cho bạn.\"",
    gotchas: "Dịch vụ này sử dụng PostgreSQL thật ở phía dưới, cần lưu ý tối ưu hóa các câu lệnh truy vấn và chỉ mục để tránh tốn tài nguyên."
  },
  "firebase-hosting-basics": {
    title: "Triển khai web tĩnh Firebase",
    why: "Giúp đưa trang web tĩnh của bạn lên mạng internet toàn cầu chỉ trong vòng vài giây với tốc độ tải cực nhanh và chứng chỉ SSL miễn phí.",
    how: "Cấu hình thư mục chứa mã nguồn trang web, chạy lệnh deploy của Firebase CLI để tải tài nguyên lên CDN đám mây của Firebase.",
    use: "Sử dụng khi cần đưa các trang giới thiệu sản phẩm, trang portfolio cá nhân hoặc ứng dụng SPA lên môi trường internet.",
    scenario: "### Yêu cầu:\n> \"Đưa thư mục web tĩnh public lên môi trường internet.\"\n\n### Phản hồi:\n> \"Tôi sẽ triển khai thư mục tĩnh của bạn lên Firebase Hosting:\n```bash\nfirebase deploy --only hosting\n```\"",
    gotchas: "Nếu trang web của bạn sử dụng Next.js hoặc có phần xử lý ở phía máy chủ (SSR), hãy sử dụng Firebase App Hosting thay thế."
  },
  "firebase-auth-basics": {
    title: "Xác thực người dùng Firebase Auth",
    why: "Cung cấp hệ thống quản lý tài khoản người dùng an toàn tuyệt đối, hỗ trợ đăng nhập đa phương thức mà không cần tự xây dựng cơ sở hạ tầng.",
    how: "Kích hoạt dịch vụ đăng nhập trên console, tích hợp Firebase Auth SDK vào mã nguồn và gọi các hàm đăng ký/đăng nhập chuẩn hóa.",
    use: "Sử dụng ở giai đoạn khởi tạo của bất kỳ ứng dụng nào yêu cầu tính năng đăng ký tài khoản, đăng nhập hoặc phân quyền người dùng.",
    scenario: "### Yêu cầu:\n> \"Viết mã đăng ký tài khoản mới bằng Email/Mật khẩu trên Firebase Auth.\"\n\n### Phản hồi:\n> \"Tôi sẽ sử dụng SDK Firebase Auth để đăng ký tài khoản người dùng:\n```javascript\nawait createUserWithEmailAndPassword(auth, email, password);\n```\"",
    gotchas: "Luôn kiểm tra định dạng email và độ mạnh của mật khẩu ở phía client trước khi gửi yêu cầu lên hệ thống Firebase Auth."
  },
  "firebase-remote-config-basics": {
    title: "Cấu hình từ xa Remote Config",
    why: "Cho phép thay đổi giao diện, bật/tắt tính năng mới hoặc điều chỉnh thông số trong game ngay lập tức từ xa mà không bắt người dùng cập nhật app.",
    how: "Định nghĩa các tham số trên bảng điều khiển Firebase, tích hợp SDK để ứng dụng tải và áp dụng các tham số mới khi khởi động.",
    use: "Sử dụng khi muốn thử nghiệm tính năng mới trên một nhóm nhỏ người dùng hoặc thay đổi thông báo khẩn cấp trong app.",
    scenario: "### Yêu cầu:\n> \"Cấu hình tham số bật tắt tính năng chat từ xa trên Firebase.\"\n\n### Phản hồi:\n> \"Tôi sẽ thiết lập tham số Remote Config và tích hợp mã đọc giá trị trong ứng dụng cho bạn.\"",
    gotchas: "Cơ chế lưu đệm của client có thể làm chậm thời gian cập nhật tham số mới, hãy cấu hình thời gian hết hạn cache phù hợp."
  },
  "firebase-app-hosting-basics": {
    title: "Triển khai Server-side Web (App Hosting)",
    why: "Tự động hóa hoàn toàn quy trình biên dịch, tối ưu và triển khai các ứng dụng web hiện đại (Next.js/Angular SSR) lên nền tảng đám mây.",
    how: "Kết nối kho mã nguồn GitHub của bạn với Firebase App Hosting để tự động kích hoạt quy trình biên dịch và triển khai khi có code mới.",
    use: "Sử dụng khi phát triển ứng dụng Web động cần tối ưu SEO, render dữ liệu từ máy chủ và kết nối cơ sở dữ liệu.",
    scenario: "### Yêu cầu:\n> \"Liên kết kho GitHub với dịch vụ Firebase App Hosting.\"\n\n### Phản hồi:\n> \"Tôi sẽ cấu hình pipeline CI/CD kết nối GitHub và tự động triển khai app Next.js cho bạn.\"",
    gotchas: "Đảm bảo khai báo đầy đủ các biến môi trường trên trang quản trị Firebase để ứng dụng server-side chạy đúng."
  },
  "firebase-firestore": {
    title: "Cơ sở dữ liệu NoSQL Firestore",
    why: "Lưu trữ dữ liệu ứng dụng dưới dạng tài liệu linh hoạt, hỗ trợ tự động đồng bộ hóa thời gian thực trên mọi thiết bị.",
    how: "Tổ chức dữ liệu theo mô hình Collection-Document, thiết lập truy vấn chỉ mục và kết nối SDK client-side trực tiếp.",
    use: "Sử dụng cho các ứng dụng cần cập nhật thông tin liên tục tức thì như ứng dụng chat, bảng tin mạng xã hội hoặc cộng tác nhóm.",
    scenario: "### Yêu cầu:\n> \"Lưu tài liệu vào collection users trong Firestore.\"\n\n### Phản hồi:\n> \"Tôi sẽ lưu dữ liệu người dùng mới vào Firestore:\n```javascript\nawait addDoc(collection(db, 'users'), { name: 'Alice', age: 25 });\n```\"",
    gotchas: "Tránh cấu hình các câu lệnh truy vấn phức tạp không có chỉ mục vì sẽ làm chậm thời gian phản hồi và tăng chi phí."
  },
  "firebase-ai-logic-basics": {
    title: "Tích hợp AI Gemini vào Web",
    why: "Giúp ứng dụng web dễ dàng sở hữu các tính năng trí tuệ nhân tạo bằng mô hình Gemini mạnh mẽ thông qua Firebase.",
    how: "Tích hợp dịch vụ Firebase AI Logic, thiết lập cổng kết nối bảo mật tới Gemini API và gọi các hàm thực thi mô hình đa phương thức.",
    use: "Sử dụng khi muốn tích hợp trợ lý AI thông minh, công cụ dịch thuật tự động hoặc phân tích hình ảnh vào sản phẩm web của bạn.",
    scenario: "### Yêu cầu:\n> \"Tích hợp API Gemini để tóm tắt văn bản trên web.\"\n\n### Phản hồi:\n> \"Tôi sẽ tích hợp SDK Firebase AI Logic kết nối với mô hình Gemini để xử lý yêu cầu tóm tắt văn bản của bạn.\"",
    gotchas: "Luôn cấu hình giới hạn ký tự đầu vào và thiết lập hạn mức chi phí để kiểm soát ngân sách sử dụng API."
  },
  "firebase-security-rules-auditor": {
    title: "Kiểm tra bảo mật Firebase Rules",
    why: "Đảm bảo dữ liệu nhạy cảm của ứng dụng lưu trên Firestore hoặc Storage không bị người lạ truy cập trái phép hoặc cố tình phá hoại.",
    how: "Quét và phân tích các quy tắc bảo mật hiện tại của bạn để phát hiện lỗ hổng cho phép đọc/ghi dữ liệu công cộng trái phép.",
    use: "Sử dụng bắt buộc trong quá trình cấu hình cơ sở dữ liệu để bảo vệ dữ liệu người dùng trước khi phát hành ứng dụng.",
    scenario: "### Yêu cầu:\n> \"Kiểm tra file firestore.rules để phát hiện lỗi bảo mật công cộng.\"\n\n### Phản hồi:\n> \"Tôi sẽ phân tích các rules và sửa các cấu hình rủi ro cho phép truy cập đọc ghi tự do của bạn.\"",
    gotchas: "Cấu hình rules mặc định khi phát triển thường mở quyền truy cập công cộng, tuyệt đối không giữ nguyên cấu hình này khi lên production."
  },
  "chrome-extensions": {
    title: "Phát triển Chrome Extension",
    why: "Xây dựng các tiện ích mở rộng mạnh mẽ chạy trên trình duyệt Chrome nhằm tùy biến giao diện trang web, chặn quảng cáo, tự động hóa thao tác hoặc tích hợp trực tiếp các công cụ tiện ích vào UI của trình duyệt theo tiêu chuẩn Manifest V3 mới nhất.",
    how: "Thiết lập cấu trúc Extension chuẩn Manifest V3. Viết `content_scripts` để can thiệp DOM trang web, `service_worker` chạy ngầm để xử lý sự kiện trình duyệt và `action` để tạo popup giao diện tương tác với người dùng.",
    use: "Sử dụng khi bạn muốn xây dựng các công cụ hỗ trợ năng suất cá nhân, tích hợp trợ lý AI trực tiếp vào bên cạnh trang web đang đọc, hoặc cào dữ liệu tự động ngay khi đang duyệt web.",
    scenario: "### Yêu cầu:\n> \"Khởi tạo file manifest.json chuẩn V3 cho Chrome Extension.\"\n\n### Phản hồi:\n> \"Tôi sẽ tạo file cấu hình Manifest V3 cơ bản cho extension:\":\"\n```json\n{\n  \"manifest_version\": 3,\n  \"name\": \"My AI Extension\",\n  \"version\": \"1.0\",\n  \"action\": {\n    \"default_popup\": \"popup.html\"\n  },\n  \"permissions\": [\"activeTab\", \"scripting\"]\n}\n```",
    gotchas: "Manifest V3 cấm hoàn toàn việc nạp mã từ bên ngoài (External code). Mọi logic xử lý phải được đóng gói sẵn trong Extension. Cần quản lý vòng đời ngắn của Service Worker (Service worker lifecycle) vì nó sẽ tự tắt sau một thời gian không hoạt động."
  },
  "modern-web-guidance": {
    title: "Lập trình giao diện Web hiện đại",
    why: "Tạo ra các trang web hiện đại, chuyển động mượt mà và giao diện kính mờ cao cấp (Premium). Sử dụng các chuẩn web và thuộc tính CSS mới nhất để tối ưu hiệu năng hiển thị, triệt tiêu code JS thừa và wow người dùng ngay từ cái nhìn đầu tiên.",
    how: "Áp dụng kỹ thuật Glassmorphism (hiệu ứng kính mờ qua backdrop-filter), Anchor Positioning để định vị popover, Container Queries để thiết kế responsive theo kích thước phần tử, CSS Grid/Flexbox nâng cao và thuộc tính `:has()` để chọn phần tử cha.",
    use: "Áp dụng cho tất cả các dự án phát triển front-end hiện đại để thay thế các thư viện JS nặng nề bằng các giải pháp CSS native mượt mà và chuẩn SEO.",
    scenario: "### Yêu cầu:\n> \"Tạo hiệu ứng làm mờ nền kính mờ bằng CSS backdrop-filter.\"\n\n### Phản hồi:\n> \"Tôi sẽ viết CSS áp dụng thuộc tính kính mờ cho phần tử:\":\"\n```css\n.glass-panel {\n  background: rgba(255, 255, 255, 0.15);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  border-radius: 16px;\n}\n```",
    gotchas: "Nên sử dụng cờ `@supports` hoặc cung cấp giải pháp fallback CSS hợp lý cho các trình duyệt cũ chưa hỗ trợ các tính năng CSS mới nhất."
  },
  "antigravity-guide": {
    title: "Hướng dẫn sử dụng Antigravity",
    why: "Giúp người dùng làm quen, làm chủ mọi phím tắt, slash commands và các tùy biến cấu hình để tối ưu hóa hiệu suất lập trình cùng Agent.",
    how: "Cung cấp bản đồ tra cứu nhanh các tính năng cốt lõi, phím tắt hệ thống, cách kích hoạt các kỹ năng chuyên biệt và quản lý subagents.",
    use: "Sử dụng khi bạn mới bắt đầu làm việc với Antigravity hoặc cần tối ưu hóa quy trình tương tác dòng lệnh của mình.",
    scenario: "### Yêu cầu:\n> \"Xem danh sách phím tắt hữu dụng của Antigravity CLI.\"\n\n### Phản hồi:\n> \"Tôi sẽ hiển thị danh mục tra cứu nhanh phím tắt và các slash commands hữu ích cho bạn.\"",
    gotchas: "Mỗi phiên bản Antigravity mới có thể cập nhật các phím tắt và commands mới, hãy tra cứu hướng dẫn thường xuyên để cập nhật thông tin."
  }
};

function refineSkills() {
  console.log("Starting skill content refinement...");

  // Load tags whitelist
  const tagsWhitelistPath = path.join(process.cwd(), "src", "lib", "tags-whitelist.json");
  let tagsWhitelist: string[] = [];
  try {
    tagsWhitelist = JSON.parse(fs.readFileSync(tagsWhitelistPath, "utf-8"));
  } catch (err) {
    console.error("Could not load tags whitelist", err);
    process.exit(1);
  }

  const files = fs.readdirSync(SKILLS_DIR).filter(
    (file) => file.endsWith(".md") && !file.endsWith(".en.md")
  );

  let updatedCount = 0;

  for (const file of files) {
    const slug = file.replace(/\.md$/, "");
    const updateInfo = skillUpdates[slug];

    if (!updateInfo) {
      console.warn(`[WARNING] No update dictionary for skill: ${slug}`);
      continue;
    }

    const filePath = path.join(SKILLS_DIR, file);
    if (!fs.existsSync(filePath)) {
      continue;
    }

    try {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const parsed = matter(fileContent);
      const data = parsed.data;

      // Filter tags against whitelist to ensure zero errors
      const tags = (data.tags || [])
        .map((t: string) => t.toLowerCase())
        .filter((t: string) => tagsWhitelist.includes(t));

      if (tags.length === 0) {
        tags.push("tools");
      }

      // Format description to be concise in Vietnamese
      const description = `Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến ${updateInfo.title.toLowerCase()}.`;
      const oneLiner = `Công cụ hỗ trợ ${updateInfo.title}.`;
      const seoTitle = `${updateInfo.title} - Kỹ năng Antigravity`;
      const seoDescription = `Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng ${updateInfo.title.toLowerCase()} trong công việc của bạn.`;

      // Construct new frontmatter
      const newFrontmatter = {
        slug: slug,
        title: updateInfo.title,
        command: `/${slug}`,
        category: data.category || "reasoning-planning",
        tags: tags,
        complexity: data.complexity || "intermediate",
        platforms: data.platforms || ["universal"],
        featured: data.featured || false,
        description: description,
        oneLiner: oneLiner,
        sourceUrl: data.sourceUrl || "",
        sourceAuthor: data.sourceAuthor || "antigravity",
        lastVerified: data.lastVerified || "2026-06-26",
        relatedSkills: data.relatedSkills || [],
        seoTitle: seoTitle,
        seoDescription: seoDescription,
        provider: "antigravity"
      };

      // Construct body content (Vietnamese)
      const newBody = `
## 📖 Tại Sao Cần Skill Này?

${updateInfo.why}

## ⚙️ Cách Hoạt Động

${updateInfo.how}

## 🚀 Cách Sử Dụng

${updateInfo.use}

## 💡 Kịch Bản Lập Trình Thực Tế

${updateInfo.scenario}

## ⚠️ Lưu Ý & Gotchas

- ${updateInfo.gotchas}
`;

      const newFileContent = matter.stringify(newBody, newFrontmatter);
      fs.writeFileSync(filePath, newFileContent, "utf-8");
      updatedCount++;

    } catch (err) {
      console.error(`Error refining skill file: ${file}`, err);
    }
  }

  console.log(`Successfully refined ${updatedCount} skills.`);
}

refineSkills();
