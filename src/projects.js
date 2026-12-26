const pair = (vi, en) => ({ vi, en })

// Add a project here with group "ai" or "robotics". Cards, counts and static pages use this catalog.
const projects = {
  'ai-egate': {
    group: 'ai', tone: 'ice', icon: 'door-open', color: 'red',
    title: pair('AI-Egate', 'AI-Egate'),
    subtitle: pair('Xác thực hành khách tại sân bay bằng sinh trắc học', 'Biometric passenger verification at airport gates'),
    github: 'https://github.com/nhatshine/AI-Egate',
    summary: pair('Với AI-Egate, tôi cùng nhóm xây dựng mô hình cổng thông quan tự động tại sân bay. Hệ thống kết hợp dữ liệu vé và giấy tờ với hai bước xác thực sinh trắc học để kiểm tra người đứng trước camera có đúng là chủ vé hay không.',
      'I worked with my team to build AI-Egate, a simulated airport border gate. It combines ticket and ID checks with two biometric checks to verify that the person at the kiosk is the ticket holder.'),
    image: '/ai-egate-kiosk.png',
    alt: pair('Màn hình chào của kiosk AI-Egate với bốn bước xác thực hành khách trên dữ liệu thử',
      'AI-Egate welcome screen showing four passenger verification steps in test mode'),
    flow: [pair('Quét mã QR', 'Scan QR codes'), pair('Kiểm tra chớp mắt', 'Detect a blink'), pair('So khớp 1:1', 'Match 1:1'), pair('Kết quả', 'Decision')],
    liveness: pair('MediaPipe xác định sáu điểm quanh mỗi mắt trên từng khung hình. Hệ thống dùng các điểm này để tính độ mở mắt (EAR) và theo dõi chuyển động mở, nhắm rồi mở lại. Một lần chớp mắt là tín hiệu giúp phân biệt người trước camera với ảnh tĩnh.',
      'MediaPipe tracks six landmarks around each eye in every frame. The system computes the eye aspect ratio (EAR) and looks for the eyes to close and reopen. A blink provides evidence that the camera is seeing a live person rather than a still photograph.'),
    matching: pair('ArcFace mã hóa khuôn mặt thành một vector 512 chiều. Từ thông tin định danh đã quét, hệ thống lấy đúng vector tham chiếu của hành khách và tính độ tương đồng cosine giữa hai vector. Điểm càng cao, hai khuôn mặt càng giống nhau.',
      'ArcFace encodes the face as a 512-dimensional vector. The scanned ID selects the passenger’s reference vector for a one-to-one comparison. A higher cosine similarity score indicates a closer match.'),
    architecture: pair('Tôi tích hợp camera trên kiosk React với API xác thực. FastAPI đối chiếu vé và thông tin định danh trong PostgreSQL. Bộ quy tắc ở backend kết hợp kết quả đối chiếu, tín hiệu chớp mắt và điểm so khớp để quyết định cho phép hay từ chối thông quan.',
      'I connected the React kiosk’s camera to the verification API. FastAPI checks the ticket and ID against PostgreSQL records. The backend combines those checks with the liveness result and face similarity score to decide whether to grant clearance.'),
    stack: ['ArcFace', 'DeepFace', 'MediaPipe', 'OpenCV', 'Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript'],
    assessmentTitle: pair('Đánh giá ngưỡng so khớp', 'Evaluating the matching threshold'),
    assessment: pair('Để chọn ngưỡng so khớp, dự án so sánh các cặp ảnh cùng người và khác người. Hai chỉ số cần cân bằng là tỷ lệ chấp nhận nhầm người khác (FAR) và tỷ lệ từ chối nhầm chủ vé (FRR).',
      'The evaluation compares same-person and different-person image pairs to select a matching threshold. It tracks two errors — accepting an impostor (FAR) and rejecting the legitimate ticket holder (FRR).')
  },
  'blind-ocr': {
    shortTitle: 'Blind-OCR',
    group: 'ai', tone: 'sand', icon: 'file-lines', color: 'blue',
    title: pair('OCR văn bản hỗ trợ người khiếm thị', 'OCR for people with visual impairments'),
    subtitle: pair('Đọc tài liệu tiếng Việt thành tiếng cho người khiếm thị', 'Vietnamese document reader for people with visual impairments'),
    github: 'https://github.com/nhatshine/Blind-OCR-System',
    summary: pair('Tôi phát triển Blind-OCR để người khiếm thị có thể nghe nội dung tài liệu in bằng tiếng Việt. Ứng dụng hướng dẫn người dùng căn chỉnh trang giấy bằng giọng nói và tự chụp khi hình ảnh đủ rõ.',
      'I developed Blind-OCR to help people with visual impairments listen to printed Vietnamese documents. Spoken instructions guide the user as they position the page, and the app captures it automatically when the image is clear.'),
    image: '/blind-ocr-reader.png',
    alt: pair('Blind-OCR hiển thị trang mẫu, văn bản tiếng Việt đã nhận dạng và trình phát giọng đọc.', 'Blind-OCR showing a sample page, recognized Vietnamese text and audio playback.'),
    caption: pair('Kết quả đọc tài liệu mẫu bằng camera mô phỏng.', 'A sample document captured with a simulated camera.'),
    solution: pair('Tôi dùng YOLO để định vị trang giấy và OpenCV để kiểm tra độ nét, vị trí và kích thước của trang. Sau hai lần kiểm tra liên tiếp đạt yêu cầu, ứng dụng tự chụp. PaddleOCR tìm từng dòng chữ, sau đó VietOCR chuyển ảnh của mỗi dòng thành văn bản theo thứ tự đọc.',
      'YOLO locates the page and OpenCV checks focus, position and coverage. Two consecutive successful checks trigger capture. PaddleOCR detects the text lines and VietOCR transcribes each crop in reading order.'),
    flow: [pair('Căn trang', 'Align page'), pair('Tự chụp', 'Capture'), pair('Nhận dạng chữ', 'Read text'), pair('Đọc thành tiếng', 'Speak')],
    architecture: pair('Giao diện React kết nối với FastAPI. Người dùng có thể quét bằng điện thoại và nghe trên máy tính. Gemini là tùy chọn hiệu chỉnh chính tả. Nếu dịch vụ giọng đọc gặp lỗi, ứng dụng vẫn hiển thị văn bản.',
      'The React interface connects to FastAPI. Users can scan on a phone and listen on a computer. Gemini correction is optional. If speech synthesis fails, the recognized text remains available.'),
    stack: ['YOLO', 'OpenCV', 'PaddleOCR', 'VietOCR', 'FastAPI', 'React', 'gTTS'],
    results: pair('Trên 12 ảnh tạo từ 6 đoạn tiếng Việt, tỷ lệ lỗi ký tự (CER) là 1,83% và tỷ lệ lỗi từ (WER) là 7,06%. CPU xử lý trung bình 1,10 giây/ảnh sau khi nạp mô hình. Phép đo chỉ tính OCR, chưa dùng Gemini hay tạo giọng nói. Mẫu thử gồm bản rõ và bản xoay nhẹ, làm mờ của từng đoạn.',
      'On 12 synthetic images of six Vietnamese passages, character error rate was 1.83% and word error rate was 7.06%. Warm CPU inference averaged 1.10 seconds per image, excluding Gemini and speech synthesis. Each passage had one clean and one rotated, blurred version.')
  },
  'text-sentiment': {
    group: 'ai', tone: 'mint', icon: 'comments', color: 'red',
    title: pair('Phân loại cảm xúc văn bản tiếng Việt', 'Vietnamese sentiment analysis'),
    subtitle: pair('Phân loại cảm xúc từng câu và tổng hợp cả đoạn văn', 'Sentence and paragraph sentiment classification'),
    github: 'https://github.com/nhatshine/vietnamese-sentiment-system',
    summary: pair('Tôi xây dựng ứng dụng phân tích cảm xúc tiếng Việt từ nhiều nguồn dữ liệu. Khi người dùng nhập một đoạn văn, ứng dụng phân loại từng câu thành tích cực, trung tính hoặc tiêu cực rồi tổng hợp kết quả cho cả đoạn.',
      'I built a Vietnamese sentiment analysis application using data from multiple sources. It classifies each sentence as positive, neutral or negative, then summarizes sentiment across the passage.'),
    image: '/sentiment-ui.png',
    alt: pair('Giao diện phân tích cảm xúc văn bản tiếng Việt', 'Vietnamese sentiment analysis interface'),
    solution: pair('Tôi chuẩn hóa văn bản và trích xuất đặc trưng TF-IDF ở cả cấp từ và ký tự để huấn luyện SVM tuyến tính. Song song với SVM, tôi xây dựng một Transformer Encoder bằng PyTorch và huấn luyện từ đầu để học cách các từ thay đổi ý nghĩa theo ngữ cảnh.',
      'I normalized the text and extracted word and character TF-IDF features to train a linear SVM. In parallel, I built a Transformer encoder in PyTorch and trained it from scratch to capture how context shapes meaning.'),
    flow: [pair('Tách câu', 'Split sentences'), pair('SVM + Transformer', 'SVM + Transformer'), pair('Kết hợp dự đoán', 'Blend predictions'), pair('Tổng hợp', 'Summarize')],
    assessmentTitle: pair('Chọn trọng số cho hai mô hình', 'Choosing the ensemble weights'),
    assessment: pair('Tôi thử nhiều cách kết hợp dự đoán và chọn trọng số 70% cho SVM, 30% cho Transformer dựa trên Macro-F1 của tập xác thực. Chỉ số này tính trung bình F1 của ba nhãn, nên mỗi nhãn có vai trò ngang nhau dù số mẫu khác nhau. Tôi giữ riêng tập kiểm thử để đánh giá cuối cùng.',
      'I compared ways to combine the predictions and selected a blend of 70% SVM and 30% Transformer using validation Macro-F1. This metric gives each of the three classes equal weight regardless of its frequency. I reserved the test set for the final evaluation.'),
    architecture: pair('Tôi triển khai hai mô hình qua FastAPI và xây dựng giao diện React. Người dùng có thể xem cảm xúc của từng câu, sau đó so sánh dự đoán của từng mô hình với kết quả kết hợp trên cùng đoạn văn.',
      'I served both models through FastAPI and built the interface in React. Users can inspect sentence-level predictions and compare each model’s output with the ensemble on the same passage.'),
    stack: ['Python', 'PyTorch', 'Transformer', 'TF-IDF', 'SVM', 'FastAPI', 'React'],
    results: pair('Trên 8.238 mẫu kiểm thử, mô hình kết hợp đạt độ chính xác 82,45% và Macro-F1 0,8253. Kết quả Macro-F1 cao hơn cả SVM (0,8186) và Transformer (0,8049) khi chạy riêng.',
      'On 8,238 test samples, the ensemble achieved 82.45% accuracy and a Macro-F1 of 0.8253, outperforming both the standalone SVM (0.8186) and Transformer (0.8049) on Macro-F1.')
  },
  'bottle-inspection': {
    shortTitle: 'BottleCheck',
    group: 'ai', tone: 'lilac', icon: 'bottle-water', color: 'blue',
    title: pair('BottleCheck – Phát hiện và phân loại lỗi chai nước', 'BottleCheck – Water bottle inspection'),
    subtitle: pair('Phát hiện lỗi bao bì và kiểm tra mực nước trong chai', 'Packaging defect detection and fill-level inspection'),
    github: 'https://github.com/nhatshine/BottleCheck',
    summary: pair('Tôi xây dựng BottleCheck để kiểm tra nhiều chai nước trong cùng một khung hình từ webcam, video hoặc ảnh. Người dùng có thể kiểm tra bao bì, mực nước hoặc cả hai và xem kết quả riêng cho từng chai.',
      'I built BottleCheck to inspect multiple water bottles in a single webcam frame, video or photo. Users can check packaging, fill level or both and see a separate result for each bottle.'),
    image: '/bottlecheck.png',
    alt: pair('Giao diện BottleCheck khoanh xanh hai chai nước đạt yêu cầu kiểm tra bao bì qua webcam.',
      'BottleCheck webcam view with green boxes around two bottles that passed the packaging check.'),
    caption: pair('Demo kiểm tra bao bì. Cả hai chai đều đạt. Các số 92% và 90% là độ tin cậy của YOLO khi phát hiện từng chai.',
      'Packaging demo. Both bottles passed. The 92% and 90% scores show YOLO’s confidence in each bottle detection.'),
    solution: pair('Tôi dùng YOLOv8n để định vị và cắt ảnh từng chai, sau đó đưa từng ảnh vào mạng CNN V3-B do tôi xây dựng bằng PyTorch. Mô hình chấm điểm riêng cho ba lỗi thiếu nắp, thiếu nhãn và hư hỏng thân chai. Mỗi lỗi có ngưỡng riêng nên một chai có thể được gắn nhiều nhãn cùng lúc.',
      'I used YOLOv8n to locate and crop each bottle, then passed each crop to a custom V3-B CNN built in PyTorch. It scores missing caps, missing labels and bottle damage independently. Separate thresholds let the model flag multiple defects on one bottle.'),
    flow: [pair('Khung hình', 'Frame'), pair('Định vị chai', 'Locate bottles'), pair('Kiểm tra', 'Inspect'), pair('Kết quả từng chai', 'Per-bottle results')],
    assessmentTitle: pair('Ước lượng mực nước bằng OpenCV', 'Estimating fill level with OpenCV'),
    assessment: pair('Tôi dùng bộ lọc Sobel để tìm các đường biên trong ảnh chai. Mô hình xếp hạng từng hàng ảnh để tìm mặt nước, sau đó so sánh vị trí này với ngưỡng riêng của Dasani hoặc Vivant. Nếu có nhiều đường biên khó phân biệt, ứng dụng trả về “Chưa rõ” để người dùng kiểm tra lại.',
      'I used Sobel filters to detect edges in each bottle crop. A model ranks image rows to locate the waterline and compares its height with thresholds calibrated for Dasani or Vivant. When competing edges make the waterline ambiguous, the app flags the bottle for review.'),
    stack: ['Python', 'YOLOv8n', 'PyTorch', 'OpenCV', 'Tkinter'],
    results: pair('Với 133 ảnh xác thực, CNN V3-B đạt Macro-F1 0,893 ở ngưỡng 0,5 cho cả ba loại lỗi. Trong thử nghiệm mực nước trên 40 ảnh của cùng một chai Dasani, hệ thống phân loại đúng 26 ảnh và trả về “Chưa rõ” ở 14 ảnh còn lại.',
      'On 133 validation images, the V3-B CNN achieved a Macro-F1 of 0.893 with a 0.5 threshold for all three defects. In a separate fill-level test on 40 photos of one Dasani bottle, the system correctly classified 26 and flagged 14 as uncertain.')
  }
}

export const projectSlugs = Object.keys(projects)

export function initProjects() {
  const list = document.querySelector('#projects .work-list')
  const empty = document.querySelector('#projects .project-empty')
  const filters = document.querySelectorAll('#projects [data-filter]')
  let selected = 'all'
  let language

  function matches(slug, filter) {
    return filter === 'all' || projects[slug].group === filter
  }

  function render(lang) {
    language = lang
    const visible = projectSlugs.filter(slug => matches(slug, selected))
    filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === selected))
    empty.hidden = visible.length > 0
    list.innerHTML = visible.map(slug => {
      const project = projects[slug]
      return `<a class="work-item" href="/projects/${slug}">
        <div class="work-cover ${project.tone || ''}">
          ${project.image ? `<img src="${project.image}" alt="" loading="lazy">` : '<i class="fas fa-robot" aria-hidden="true"></i>'}
        </div>
        <div class="work-details">
          <h3>${project.shortTitle || project.title[lang]}<span aria-hidden="true">↗</span></h3>
          <p>${project.subtitle[lang]}</p>
          <ul>${project.stack.slice(0, 3).map(tech => `<li>${tech}</li>`).join('')}</ul>
        </div>
      </a>`
    }).join('')
  }

  for (const button of filters) {
    const filter = button.dataset.filter
    button.querySelector('small').textContent = projectSlugs.filter(slug => matches(slug, filter)).length
    button.addEventListener('click', () => {
      selected = filter
      render(language)
    })
  }
  empty.querySelector('button').addEventListener('click', () => {
    filters[0].click()
    filters[0].focus()
  })
  return render
}

export function renderProject(slug, lang) {
  const project = projects[slug]
  const detail = document.querySelector('#project-detail')
  const label = (vi, en) => lang === 'vi' ? vi : en
  const title = project.title[lang]
  const section = (heading, body) => body ? `<section><h2>${heading}</h2><p>${body[lang]}</p></section>` : ''
  document.title = title + ' · XuanNhat'
  detail.innerHTML = `
    <a class="project-back" href="/#projects"><i class="fas fa-arrow-left"></i> ${label('Quay lại dự án', 'Back to projects')}</a>
    <header>
      <div class="work-icon bg-${project.color || 'blue'}"><i class="fas fa-${project.icon || 'robot'}"></i></div>
      <div><p>${project.subtitle[lang]}</p><h1 tabindex="-1">${title}</h1></div>
    </header>
    <p>${project.summary[lang]}</p>
    ${project.image ? `<img src="${project.image}" alt="${project.alt[lang]}">` : ''}
    ${project.caption ? `<p class="demo-caption">${project.caption[lang]} <a href="${project.image}" target="_blank" rel="noopener">${label('Xem ảnh lớn', 'View full image')} ↗</a></p>` : ''}
    ${section(label('Giải pháp', 'Approach'), project.solution)}
    <section>
      <h2>${label('Luồng xử lý', 'Workflow')}</h2>
      <ol>${project.flow.map(step => `<li>${step[lang]}</li>`).join('')}</ol>
    </section>
    ${section(label('Kiểm tra người thật qua chuyển động mắt', 'Blink-based liveness detection'), project.liveness)}
    ${section(label('Xác minh khuôn mặt 1:1 với ArcFace', 'One-to-one face verification with ArcFace'), project.matching)}
    ${section(project.assessmentTitle?.[lang], project.assessment)}
    ${section(label('Kiến trúc hệ thống', 'System architecture'), project.architecture)}
    ${project.stack ? `<section><h2>${label('Công nghệ', 'Tech stack')}</h2>
      <ul>${project.stack.map(tool => `<li>${tool}</li>`).join('')}</ul></section>` : ''}
    ${section(label('Kết quả kiểm thử', 'Test results'), project.results)}
    ${section(label('Tiêu chí đánh giá đề xuất', 'Suggested evaluation criteria'), project.evaluation)}
    ${project.github ? `<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="${project.github}"><i class="fab fa-github"></i> GitHub</a>` : ''}
  `
}

export function currentProject() {
  const slug = location.pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/)?.[1]
  return Object.hasOwn(projects, slug) ? slug : null
}
