const pair = (vi, en) => ({ vi, en })

// Add a project here with group "ai" or "robotics". Cards, counts and static pages use this catalog.
const projects = {
  'safesite-ai': {
    group: 'ai', tone: 'sand', icon: 'helmet-safety', color: 'red',
    title: pair('SafeSite AI – Giám sát an toàn công trường', 'SafeSite AI – Construction Site Safety Monitoring'),
    shortTitle: 'SafeSite AI',
    subtitle: pair('Phát hiện vi phạm bảo hộ và nguy cơ mất an toàn qua nhiều camera', 'Multi-camera detection of missing protective gear and site hazards'),
    github: 'https://github.com/nhatshine/VisionCON',
    upstream: 'https://github.com/chaulecle16/VisionCON',
    image: '/safesite-demo.jpg',
    alt: pair('Bảng giám sát SafeSite AI với bốn luồng video và danh sách cảnh báo', 'SafeSite AI dashboard with four video feeds and an alert log'),
    caption: pair('Bốn ô camera phát hai video mẫu ở các thời điểm khác nhau. Cảnh báo trong ảnh do YOLO tạo, chưa qua xác minh VLM.', 'Four camera slots replay two sample videos at different offsets. The alerts shown are YOLO detections without VLM verification.'),
    summary: pair('Tôi chạy thử dự án mã nguồn công khai VisionCON trên CPU để kiểm tra cách hệ thống theo dõi trang bị bảo hộ của công nhân và ghi nhận cảnh báo từ nhiều luồng video.', 'I ran the public VisionCON project on CPU to test how it tracks protective equipment and logs alerts across multiple video streams.'),
    solution: pair('SafeSite AI kết hợp các mô hình YOLO với bộ theo dõi riêng cho từng camera. Hệ thống đối chiếu các phát hiện qua nhiều khung hình trước khi ghi nhận vi phạm. Có thể cấu hình thêm mô hình thị giác–ngôn ngữ (VLM) để kiểm tra lại cảnh báo.', 'SafeSite AI combines YOLO models with a separate tracker for each camera. It checks detections across frames before recording violations. An optional vision-language model (VLM) can review alerts.'),
    flow: [
      pair('Đọc video và xác định vùng giám sát của từng camera.', 'Read each video stream and apply its monitoring zones.'),
      pair('Phát hiện người, mũ và áo bảo hộ, đồng thời kiểm tra dấu hiệu té ngã, lửa và khói.', 'Detect people, helmets and safety vests while checking for falls, fire and smoke.'),
      pair('Lưu sự kiện vào SQLite và cập nhật bảng cảnh báo qua WebSocket.', 'Store events in SQLite and update the alert dashboard over WebSocket.')
    ],
    results: pair('29 bài kiểm thử tự động đều đạt. Lần chạy thử dùng video mẫu trên CPU, chưa đánh giá độ chính xác tại công trường thực tế.', 'All 29 automated tests passed. The CPU demo used sample footage. Detection accuracy on a live construction site was not evaluated.'),
    stack: ['YOLO', 'OpenCV', 'FastAPI', 'PyTorch', 'WebSocket', 'SQLite', 'Ollama (VLM)']
  },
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
  },
  'ursim-dual-station': {
    github: 'https://github.com/nhatshine/URSim-Dual-Station',
    group: 'robotics', tone: 'ice', icon: 'robot', color: 'blue',
    shortTitle: 'URSim · Dual Station',
    video: 'https://youtu.be/tA51STbRsU8',
    title: pair('URSim – Điều phối hai trạm cấp phôi', 'URSim – Dual-station pick and place'),
    subtitle: pair('Giám sát hai trạm bằng luồng song song và điều phối robot gắp đặt phôi', 'Parallel monitoring and pick-and-place scheduling for two feeders'),
    image: '/ursim.webp',
    alt: pair('Chương trình hai trạm và cánh tay robot trong PolyScope', 'Two-station program and simulated robot arm in PolyScope'),
    caption: pair('Mô phỏng chu trình gắp đặt trong URSim.', 'Pick-and-place simulation in URSim.'),
    summary: pair('Tôi lập trình robot trong URSim để gắp tám phôi từ hai trạm A và B. Mỗi trạm cấp bốn phôi. Khi cả hai cùng yêu cầu, robot ưu tiên trạm chưa được phục vụ ở lượt trước.', 'I programmed a simulated robot in URSim to pick eight parts, four from each feeder. When both stations request service, the robot gives priority to the one it skipped on the previous cycle.'),
    solution: pair('Hai luồng giám sát độc lập gửi yêu cầu cho từng trạm. Chương trình chính điều khiển chuyển động và xác nhận sau mỗi lần đặt phôi. Nếu yêu cầu vẫn còn sau ba giây kể từ lúc xác nhận, robot bật tín hiệu lỗi và dừng chương trình.', 'Two monitoring threads issue independent station requests. The main program controls motion and acknowledges each placement. If a request remains active three seconds after acknowledgement, the program signals a fault and halts.'),
    flow: [
      pair('Kiểm tra số phôi đã gắp tại từng trạm và gửi yêu cầu nếu chưa đủ bốn phôi.', 'Check each station’s count and request service while fewer than four parts have been picked.'),
      pair('Chọn trạm, dùng MoveJ để tiếp cận và MoveL để hạ đầu gắp, sau đó đặt phôi vào vị trí tiếp theo.', 'Select a feeder, approach with MoveJ, lower the gripper with MoveL and place the part in the next slot.'),
      pair('Đối chiếu bộ đếm của hai trạm trước khi về vị trí gốc và báo hoàn tất.', 'Verify both station counts before returning home and signalling completion.')
    ],
    stack: ['URSim', 'PolyScope', 'URScript', 'Digital I/O']
  },
  'abb-sorting': {
    github: 'https://github.com/nhatshine/ABB-Vision-Sorting',
    group: 'robotics', tone: 'mint', icon: 'robot', color: 'red',
    shortTitle: 'ABB IRB 1600',
    video: 'https://youtu.be/PpZblN27hkM',
    title: pair('ABB IRB 1600 – Phân loại và xếp chồng hộp', 'ABB IRB 1600 – Box sorting and stacking'),
    subtitle: pair('Nhận diện màu bằng YOLO, phân loại theo chiều cao và xếp chồng hộp', 'YOLO color detection, height-based sorting and box stacking'),
    image: '/abb.webp',
    alt: pair('Robot ABB gắp hộp đỏ bên cạnh chồng hộp xanh và băng tải', 'ABB robot handling a red box beside blue boxes and a conveyor'),
    caption: pair('Trạm phân loại và xếp chồng trong ABB RobotStudio.', 'Sorting and stacking cell in ABB RobotStudio.'),
    summary: pair('Tôi mô phỏng robot ABB IRB 1600 gắp hộp từ băng tải và xếp thành bốn nhóm theo màu (đỏ, xanh dương) và chiều cao (80 mm, 160 mm). Mỗi nhóm có vị trí đặt và bộ đếm tầng riêng.', 'I simulated an ABB IRB 1600 picking boxes from a conveyor and sorting them into four groups by color (red or blue) and height (80 or 160 mm). Each group has a dedicated stacking position and layer counter.'),
    solution: pair('Ứng dụng Python dùng YOLO để nhận diện hộp đỏ và xanh dương, kết hợp ByteTrack để theo dõi hộp qua các khung hình. Robot Web Services truyền tín hiệu màu đến bộ điều khiển ảo. Chương trình RAPID kết hợp màu với tín hiệu cảm biến chiều cao để chọn vị trí đặt.', 'A Python application uses YOLO to detect red and blue boxes and ByteTrack to track them across frames. Robot Web Services passes color signals to the virtual controller. RAPID combines these signals with the height sensor reading to select a destination.'),
    flow: [
      pair('Chốt màu hộp trên băng tải trước khi hộp tới cảm biến, sau đó đọc chiều cao tại vị trí gắp.', 'Confirm the box color upstream, then read the height sensor at the pick position.'),
      pair('Kiểm tra tín hiệu màu và chiều cao trước khi kích hoạt đầu hút chân không.', 'Validate the color and height signals before activating the vacuum gripper.'),
      pair('Điều chỉnh tọa độ đặt theo tầng, xác nhận nhả hộp và cập nhật bộ đếm của nhóm tương ứng.', 'Offset the placement height by layer, confirm release and update the matching stack counter.')
    ],
    stack: ['RobotStudio', 'RAPID', 'YOLO', 'Python', 'OpenCV', 'ByteTrack', 'Robot Web Services']
  },
  'robot-dog': {
    github: 'https://github.com/nhatshine/Robot-Dog-12DOF',
    group: 'robotics', tone: 'lilac', icon: 'dog', color: 'blue',
    shortTitle: 'Robot Dog · 12 DOF',
    title: pair('Robot chó 12 bậc tự do', '12-DOF Robot Dog'),
    subtitle: pair('Mô phỏng dáng đi và điều khiển 12 khớp bằng ESP32-S3', 'Gait simulation and 12-joint control with an ESP32-S3'),
    image: '/robot-dog.png',
    alt: pair('Nguyên mẫu robot chó bốn chân với các khớp servo', 'Four-legged robot dog prototype with servo joints'),
    clip: '/robot-dog.mp4',
    summary: pair('Nhóm 07 phát triển robot bốn chân với ba khớp trên mỗi chân. Người điều khiển dùng joystick trên trình duyệt để gửi lệnh di chuyển. ESP32-S3 tính góc cho từng khớp để phối hợp chuyển động của cả bốn chân.', 'Team 07 developed a quadruped with three joints per leg. A browser-based joystick sends motion commands to an ESP32-S3, which computes joint angles to coordinate all four legs.'),
    solution: pair('Nhóm dùng động học nghịch để chuyển vị trí bàn chân thành góc khớp, sau đó dùng động học thuận để kiểm tra lại vị trí trong mô phỏng. Khi chạy nước kiệu, hai chân chéo nhau nhấc lên cùng lúc trong khi cặp còn lại chống đỡ thân robot.', 'The team used inverse kinematics to convert foot positions into joint angles and forward kinematics to verify those positions in simulation. During a trot, diagonal legs swing together while the opposite pair supports the body.'),
    flow: [
      pair('Nhận lệnh từ joystick qua WebSocket và tính quỹ đạo cho từng bàn chân.', 'Receive joystick commands over WebSocket and generate a trajectory for each foot.'),
      pair('Giải động học nghịch cho bốn chân và kiểm tra giới hạn góc, tốc độ khớp trước khi cập nhật servo.', 'Solve inverse kinematics for all four legs and check joint angles and speeds before updating the servos.'),
      pair('Đặt lệnh vận tốc về 0 nếu không nhận được gói điều khiển mới trong 250 ms.', 'Reset the velocity command to zero if no new motion packet arrives for 250 ms.')
    ],
    assessmentTitle: pair('Kết quả mô phỏng động học', 'Kinematic simulation results'),
    assessment: pair('Mô hình Python chạy ba kịch bản trong 8 giây mỗi kịch bản, gồm đi bộ thẳng, chạy nước kiệu thẳng và chạy nước kiệu theo cung tròn. Khi rẽ, sai lệch vị trí thân lớn nhất so với quỹ đạo đặt là 0,11 mm. Đây là kết quả mô phỏng lý tưởng, chưa xét lực tiếp xúc hay trượt chân.', 'The Python model ran three 8-second scenarios covering a straight walk, a straight trot and a curved trot. Peak body position error on the curved path was 0.11 mm in the ideal kinematic model, which excludes contact forces and foot slip.'),
    stack: ['ESP32-S3', 'C++', 'Python', 'Simulink', 'WebSocket', 'Arduino']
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
        <div class="work-cover ${project.tone || ''} ${project.group}">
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
    ${project.upstream ? `<p class="demo-caption">${label('Bản fork từ dự án gốc', 'Forked from')} <a href="${project.upstream}" target="_blank" rel="noopener noreferrer">chaulecle16/VisionCON ↗</a></p>` : ''}
    ${section(label('Tiêu chí đánh giá đề xuất', 'Suggested evaluation criteria'), project.evaluation)}
    ${project.clip ? `<section><h2>${label('Thử nghiệm trên nguyên mẫu', 'Prototype test')}</h2>
      <video controls playsinline preload="metadata" src="${project.clip}" aria-label="${label('Thử chuyển động chân robot', 'Robot leg motion test')}"></video></section>` : ''}
    ${project.github ? `<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="${project.github}"><i class="fab fa-github"></i> GitHub</a>` : ''}
    ${project.video ? `<a class="btn btn-primary" target="_blank" rel="noopener noreferrer" href="${project.video}"><i class="fab fa-youtube" aria-hidden="true"></i> ${label('Xem video trên YouTube', 'Watch on YouTube')}</a>` : ''}
  `
}

export function currentProject() {
  const slug = location.pathname.match(/^\/projects\/([a-z0-9-]+)\/?$/)?.[1]
  return Object.hasOwn(projects, slug) ? slug : null
}
