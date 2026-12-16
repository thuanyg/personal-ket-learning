/**
 * Idempotent script: seeds structured A2 KET LearningModules, Lessons,
 * LessonContents (Theory, Examples, Tips, Common Mistakes), GuidedPractices,
 * and LessonConcept M-N links attached to the real LearningUnits imported in Phase 2.
 *
 * Strictly marks supplemental explanations as AI_SUPPLEMENT so they are never
 * confused with raw SOURCE_CONTENT from KET-đầy đủ.pdf.
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface SeedLessonSpec {
  unitOrder: number; // matches LearningUnit.orderIndex (1..12)
  moduleTitleVi: string;
  moduleDesc: string;
  lessonTitleVi: string;
  summaryVi: string;
  estimatedMinutes: number;
  conceptSlugs: string[];
  contents: Array<{
    sectionType: "THEORY" | "EXAMPLE" | "TIP" | "COMMON_MISTAKE";
    titleVi: string;
    bodyMarkdown: string;
    englishExample?: string;
    vietnameseExplanation?: string;
  }>;
  guidedPractices: Array<{
    promptEn: string;
    hintVi: string;
    answerKey: string;
    explanationVi: string;
  }>;
}

const LESSON_SPECS: SeedLessonSpec[] = [
  {
    unitOrder: 1,
    moduleTitleVi: "Nền tảng Đọc hiểu Biển báo & Động từ khuyết thiếu",
    moduleDesc: "Cách đọc hiểu nhanh biển báo công cộng và nhận diện cách diễn đạt đồng nghĩa trong KET Part 1.",
    lessonTitleVi: "Bài 1: Đọc hiểu Biển báo (Notices) & Động từ khuyết thiếu (must / can't / have to)",
    summaryVi: "Nắm vững các mẫu câu diễn đạt sự cho phép, cấm đoán, giảm giá và thời gian mở cửa thường gặp nhất trong 20 đề Reading Part 1.",
    estimatedMinutes: 15,
    conceptSlugs: ["notices-signs-vocab", "modal-verbs-a2"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Quy tắc vàng trong KET Reading Part 1 (Paraphrasing)",
        bodyMarkdown:
          "Trong Part 1, câu mô tả (1–5) **hiếm khi lặp lại nguyên văn** từ trên biển báo (A–H). Thay vào đó, đề dùng **từ đồng nghĩa** hoặc **cấu trúc tương đương**:\n\n" +
          "- `not allowed / no ... / must not` ↔ **Cấm làm gì**\n" +
          "- `half price / 50% off / cheaper / reduced` ↔ **Giảm giá / rẻ hơn**\n" +
          "- `under 12s / children` ↔ **Trẻ em**\n" +
          "- `out of order / not working` ↔ **Bị hỏng (broken)**\n" +
          "- `cash only / no cards or cheques` ↔ **Chỉ trả bằng tiền mặt**",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ thực tế chuẩn đề KET Part 1",
        bodyMarkdown: "So sánh cách biển báo viết ngắn gọn và cách câu hỏi diễn đạt lại:",
        englishExample:
          "Notice: \"LIFT NOT WORKING\"  →  Sentence: \"This is broken.\"\nNotice: \"Under 12s HALF PRICE\"  →  Sentence: \"Children pay less than adults here.\"",
        vietnameseExplanation:
          "\"Not working\" đồng nghĩa với \"broken\" (bị hỏng). \"Under 12s\" chỉ trẻ em dưới 12 tuổi và \"half price\" nghĩa là trả ít tiền hơn người lớn.",
      },
      {
        sectionType: "COMMON_MISTAKE",
        titleVi: "3. Lỗi hay gặp: Bẫy trùng từ khóa (Word-matching trap)",
        bodyMarkdown:
          "Nhiều bạn thấy cùng một từ (ví dụ `swimming` hay `children`) xuất hiện ở cả câu hỏi và biển báo nên chọn ngay mà không đọc nghĩa phủ định (`cannot`, `only`, `closed`).\n\n" +
          "- ❌ Sai: Thấy chữ `children` ở biển `ADULTS ONLY` rồi chọn cho câu *\"Children can swim here\"*.\n" +
          "- ✅ Đúng: Đọc kỹ từ giới hạn (`only`, `except`, `before`, `after`, `until`).",
      },
    ],
    guidedPractices: [
      {
        promptEn: "Notice: 'DO NOT LEAVE BAGS HERE'. Complete the meaning: You _____ leave your bags here. (must / mustn't)",
        hintVi: "'DO NOT' là câu mệnh lệnh cấm đoán → chọn động từ khuyết thiếu mang nghĩa cấm.",
        answerKey: "mustn't",
        explanationVi: "'DO NOT ...' tương đương với 'You mustn't ...' (Bạn không được phép...).",
      },
      {
        promptEn: "Notice: 'BOOKSHOP - CLOSED AFTERNOONS'. Is the bookshop open in the morning? (Yes / No)",
        hintVi: "Đóng cửa vào các buổi chiều (closed afternoons) → buổi sáng vẫn mở.",
        answerKey: "Yes",
        explanationVi: "Biển báo chỉ nói đóng cửa buổi chiều, tức là buổi sáng vẫn mở cửa ('We are only open in the morning').",
      },
      {
        promptEn: "Notice: 'WE DO NOT TAKE CHEQUES OR CREDIT CARDS'. How must you pay? (cash / card)",
        hintVi: "Không nhận séc và thẻ tín dụng → chỉ còn tiền mặt.",
        answerKey: "cash",
        explanationVi: "Không nhận thẻ/séc đồng nghĩa với 'You must pay with cash'.",
      },
    ],
  },
  {
    unitOrder: 2,
    moduleTitleVi: "Từ vựng Đời sống & Cụm từ cố định (Collocations)",
    moduleDesc: "Cách chọn từ chính xác theo ngữ cảnh và cụm từ đi kèm trong KET Part 2.",
    lessonTitleVi: "Bài 2: Chọn từ theo Ngữ cảnh & Collocations phổ biến trình độ A2",
    summaryVi: "Phân biệt các động từ dễ nhầm lẫn (wake up / get up, look / watch / see, make / do, spend / take) trong 20 đề Reading Part 2.",
    estimatedMinutes: 15,
    conceptSlugs: ["everyday-vocab-collocations", "present-past-tenses"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Các nhóm từ dễ nhầm nhất trong KET Part 2",
        bodyMarkdown:
          "Part 2 kiểm tra **từ vựng đi theo cụm cố định (collocations)** hơn là ngữ pháp phức tạp:\n\n" +
          "- **Thức dậy**: `wake up` (tỉnh giấc) / `get up` (ra khỏi giường) — không dùng `stand up` để nói thức dậy buổi sáng.\n" +
          "- **Làm bài / việc nhà**: `do homework / do the shopping / do sport` ≠ `make a cake / make friends / make a mistake`.\n" +
          "- **Thời gian & Tiền bạc**: `spend time/money ON sth` ≠ `It takes (someone) + thời gian + to V`.\n" +
          "- **Nhìn / Xem**: `watch TV / a film` (chuyển động) · `look AT` (hướng mắt vào) · `see` (thấy tự nhiên).",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ chuẩn KET Part 2",
        bodyMarkdown: "Luôn nhìn từ đứng ngay trước và sau chỗ trống (đặc biệt là giới từ `up`, `at`, `to`, `for`):",
        englishExample:
          "On Sunday, Tim _____ up early because he was going to the zoo.\nA. stood   B. woke   C. went  →  Đáp án: B (woke up)",
        vietnameseExplanation:
          "Sau chỗ trống có từ 'up' và ngữ cảnh buổi sáng sớm → cụm cố định là 'wake up' (quá khứ: woke up).",
      },
      {
        sectionType: "TIP",
        titleVi: "3. Mẹo làm nhanh Part 2",
        bodyMarkdown:
          "5 câu trong Part 2 **luôn kể một câu chuyện liền mạch** theo cùng chủ đề (ví dụ: đi sở thú, đi cắm trại). Hãy đọc câu tiêu đề trước để nắm ngữ cảnh và thì (thường là Quá khứ đơn).",
      },
    ],
    guidedPractices: [
      {
        promptEn: "She _____ her homework before dinner. (did / made)",
        hintVi: "Đi với 'homework' ta luôn dùng động từ nào?",
        answerKey: "did",
        explanationVi: "Collocation cố định: 'do homework' (quá khứ: did homework).",
      },
      {
        promptEn: "We _____ a really good time at the beach yesterday. (had / did)",
        hintVi: "Cụm từ 'có khoảng thời gian vui vẻ' dùng động từ 'have'.",
        answerKey: "had",
        explanationVi: "Collocation: 'have a good/great time' → quá khứ là 'had'.",
      },
    ],
  },
  {
    unitOrder: 3,
    moduleTitleVi: "Giao tiếp Hàng ngày & Kỹ năng Phản hồi Hội thoại",
    moduleDesc: "Nắm các chức năng giao tiếp cơ bản để xử lý mượt KET Part 3.",
    lessonTitleVi: "Bài 3: Hoàn thành Hội thoại ngắn (Functional English A2)",
    summaryVi: "Nhận diện nhanh câu mời, câu xin lỗi, câu hỏi thăm, lời đề nghị và cách đáp lại tự nhiên trong KET Part 3.",
    estimatedMinutes: 12,
    conceptSlugs: ["everyday-conversations", "functional-responses"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Các mẫu câu giao tiếp trọng tâm A2",
        bodyMarkdown:
          "- **Hỏi thăm / Chào hỏi**: `How are you?` → `I'm fine, thanks.` (KHÔNG trả lời `I'm 18` hay `I'm Peter`).\n" +
          "- **Đưa ra lời mời / đề nghị**: `Would you like...? / Shall we...? / Let's...` → `Yes, please / That's a great idea / I'd love to / Sorry, I can't.`\n" +
          "- **Xin lỗi / Sự cố**: `John's broken this plate.` → `It doesn't matter / Never mind / That's a pity.`\n" +
          "- **Cảm ơn**: `Thank you very much.` → `You're welcome / That's all right.`",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ đối chiếu đúng & sai",
        bodyMarkdown: "Kiểm tra sự phù hợp về **ý nghĩa và thì** giữa câu nói và câu đáp:",
        englishExample:
          "A: \"John's broken this plate.\"\n❌ \"That's very good.\" (sai sắc thái)\n✅ \"It doesn't matter.\" (không sao đâu — tự nhiên)",
        vietnameseExplanation:
          "Khi ai đó làm vỡ đồ (tin không vui), ta đáp an ủi ('It doesn't matter' / 'Never mind'), không khen 'very good'.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "A: 'Would you like a cup of tea?' — Choose the best reply: 'Yes, please.' or 'Yes, I like.'",
        hintVi: "Với câu mời 'Would you like...?', cách đáp lịch sự ngắn gọn nhất là gì?",
        answerKey: "Yes, please.",
        explanationVi: "Đáp lại lời mời 'Would you like...?' luôn dùng 'Yes, please.' hoặc 'No, thank you.' (không dùng 'Yes, I like').",
      },
      {
        promptEn: "A: 'I'm sorry I'm late!' — Best reply: 'That's all right.' or 'You're welcome.'",
        hintVi: "'You're welcome' dùng cho lời cảm ơn, còn lời xin lỗi dùng gì?",
        answerKey: "That's all right.",
        explanationVi: "Đáp lại lời xin lỗi dùng 'That's all right.' / 'No problem.' / 'Never mind.'",
      },
    ],
  },
  {
    unitOrder: 4,
    moduleTitleVi: "Kỹ năng Đọc hiểu Chi tiết (Reading Part 4)",
    moduleDesc: "Phân biệt rõ Đúng (Right), Sai (Wrong) và Không đề cập (Doesn't say).",
    lessonTitleVi: "Bài 4: Chiến thuật Đọc hiểu Right / Wrong / Doesn't say",
    summaryVi: "Cách tìm từ khóa trong bài đọc dài và tránh nhầm lẫn giữa 'Wrong' (B) và 'Doesn't say' (C).",
    estimatedMinutes: 15,
    conceptSlugs: ["reading-for-detail", "present-past-tenses"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Phân biệt 3 lựa chọn A / B / C",
        bodyMarkdown:
          "- **A — Right (Đúng)**: Thông tin trong bài đọc khẳng định cùng ý với câu hỏi (thường diễn đạt bằng từ đồng nghĩa).\n" +
          "- **B — Wrong (Sai)**: Thông tin trong bài đọc **mâu thuẫn trực tiếp** với câu hỏi (ví dụ: bài nói *16 con ngỗng*, câu hỏi nói *60 con*).\n" +
          "- **C — Doesn't say (Không đề cập)**: Bài đọc **không cung cấp đủ thông tin** để kết luận đúng hay sai — tuyệt đối không dùng kiến thức ngoài đời để suy đoán!",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ minh họa từ bài đọc Canada Geese",
        bodyMarkdown: "Trích tình huống kinh điển trong KET Part 4:",
        englishExample:
          "Text: \"Last spring, Bill Lishman found sixteen young Canada Geese on his farm.\"\nQ: \"Bill Lishman is a farmer.\" → A (Right)\nQ: \"Bill lives with his parents.\" → C (Doesn't say — bài không nhắc đến bố mẹ Bill)",
        vietnameseExplanation:
          "Bài nhắc 'on his farm' nên ta biết Bill có trang trại (Right). Nhưng bài không hề đề cập Bill sống với ai → chọn Doesn't say (C), không chọn Wrong.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "Text: 'Esther opened a small flower shop in London.' — Statement: 'Esther's shop was very big.' (Right / Wrong / Doesn't say)",
        hintVi: "Bài nói 'small' (nhỏ), câu hỏi nói 'very big' (rất lớn) → mâu thuẫn trực tiếp.",
        answerKey: "Wrong",
        explanationVi: "Có thông tin trái ngược rõ ràng ('small' ≠ 'very big') → chọn Wrong (B).",
      },
      {
        promptEn: "Text: 'Esther opened a small flower shop in London.' — Statement: 'Esther's favourite flower is roses.' (Right / Wrong / Doesn't say)",
        hintVi: "Đoạn văn có nhắc đến loại hoa yêu thích của Esther không?",
        answerKey: "Doesn't say",
        explanationVi: "Không có bất kỳ thông tin nào về hoa hồng hay sở thích của Esther → chọn Doesn't say (C).",
      },
    ],
  },
  {
    unitOrder: 5,
    moduleTitleVi: "Ngữ pháp Đọc điền từ (Reading Part 5)",
    moduleDesc: "Giới từ, đại từ, liên từ, thì động từ và so sánh trong KET Part 5.",
    lessonTitleVi: "Bài 5: Giới từ, Đại từ & Thì động từ trong bài Cloze (Part 5)",
    summaryVi: "Hệ thống hóa 5 điểm ngữ pháp xuất hiện với tần suất cao nhất trong 20 bài đọc điền từ Part 5.",
    estimatedMinutes: 18,
    conceptSlugs: ["prepositions-conjunctions", "pronouns-determiners", "present-past-tenses"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. 5 chủ điểm ngữ pháp cốt lõi của Part 5",
        bodyMarkdown:
          "1. **Thì quá khứ & Bị động đơn giản**: `was / were + V3` (ví dụ: *The first bicycle **was** made 150 years ago*).\n" +
          "2. **So sánh hơn & nhất**: `much + adj-er` (*cars are much **faster***), `the + adj-est` (*the **fastest** plane*).\n" +
          "3. **Giới từ thời gian & phương tiện**: `in 1903`, `on Sunday`, `at 5 p.m.`, `by aeroplane / by car`, `from London to New York`.\n" +
          "4. **Đại từ & Sở hữu**: `they / them / their`, `it / its`, `there is / there are`.\n" +
          "5. **Liên từ**: `because` (lý do), `so` (kết quả), `but` (tương phản), `when` (khi).",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ chuẩn KET Part 5",
        bodyMarkdown: "Quan sát dấu hiệu ngữ pháp xung quanh chỗ trống:",
        englishExample:
          "\"Today, people use cars more than bicycles; cars are much _____.\"\nA. fast   B. faster   C. fastest  →  Đáp án: B (faster)",
        vietnameseExplanation:
          "Có từ nhấn mạnh 'much' đi kèm so sánh giữa ô tô và xe đạp → bắt buộc dùng so sánh hơn 'faster'.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "The first bicycle _____ made about 150 years ago. (is / was / were)",
        hintVi: "'150 years ago' là quá khứ, chủ ngữ 'The first bicycle' là số ít.",
        answerKey: "was",
        explanationVi: "Câu bị động ở Quá khứ đơn với chủ ngữ số ít → dùng 'was'.",
      },
      {
        promptEn: "Today, millions of people travel _____ aeroplane. (by / on / with)",
        hintVi: "Đi trước phương tiện giao thông không có mạo từ (aeroplane, train, bus) dùng giới từ nào?",
        answerKey: "by",
        explanationVi: "Cấu trúc cố định: 'by + phương tiện' (by aeroplane, by car, by train).",
      },
    ],
  },
  {
    unitOrder: 6,
    moduleTitleVi: "Từ vựng & Chính tả theo Định nghĩa (Writing Part 6)",
    moduleDesc: "Mẹo đọc định nghĩa và viết đúng chính tả 100% số chữ cái.",
    lessonTitleVi: "Bài 6: Chiến thuật đoán từ & Chính tả A2 (Part 6)",
    summaryVi: "Cách tận dụng chủ đề chung, chữ cái đầu tiên và số lượng gạch ngang để không sai chính tả trong Part 6.",
    estimatedMinutes: 12,
    conceptSlugs: ["spelling-everyday-nouns", "everyday-vocab-collocations"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Cách làm bài Part 6 đạt điểm tối đa",
        bodyMarkdown:
          "- **Đếm chính xác số chữ cái**: Mỗi dấu gạch ngang `_` ứng với đúng 1 chữ cái.\n" +
          "- **Xác định từ loại**: Nếu định nghĩa có `a / an / this / one of these` → danh từ số ít; có `these / people` → chú ý số nhiều (`-s / -es`).\n" +
          "- **Kiểm tra chính tả các từ hay viết sai**: `camera`, `guitar`, `magazine`, `bicycle`, `restaurant`, `museum`, `library`.",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ chuẩn Part 6",
        bodyMarkdown: "Đọc định nghĩa kết hợp đếm ký tự:",
        englishExample:
          "\"If you enjoy camping, you'll need this to sleep in.\" → t _ _ _  (4 chữ cái) → tent",
        vietnameseExplanation:
          "Đi cắm trại (camping) cần vật để ngủ bên trong, bắt đầu bằng 't' và có 4 chữ cái → 'tent' (cái lều).",
      },
    ],
    guidedPractices: [
      {
        promptEn: "People learn to play music on this: g _ _ _ _ _ (6 letters)",
        hintVi: "Nhạc cụ dây phổ biến, bắt đầu bằng 'g', gồm 6 chữ cái.",
        answerKey: "guitar",
        explanationVi: "'guitar' (đàn ghi-ta) gồm 6 chữ cái: g-u-i-t-a-r.",
      },
      {
        promptEn: "If you enjoy taking pictures, you'll need one of these: c _ _ _ _ _ (6 letters)",
        hintVi: "Thiết bị chụp ảnh, bắt đầu bằng 'c', 6 chữ cái.",
        answerKey: "camera",
        explanationVi: "'camera' (máy ảnh) gồm 6 chữ cái: c-a-m-e-r-a.",
      },
    ],
  },
  {
    unitOrder: 7,
    moduleTitleVi: "Ngữ pháp Điền 1 từ (Open Cloze — Writing Part 7)",
    moduleDesc: "Các loại từ chức năng thường cần điền nhất trong bức thư/email Part 7.",
    lessonTitleVi: "Bài 7: Chinh phục Open Cloze — Điền duy nhất 1 từ (Part 7)",
    summaryVi: "Nhận diện trợ động từ, giới từ, mạo từ và đại từ trong các bức thư thân mật KET Part 7.",
    estimatedMinutes: 15,
    conceptSlugs: ["open-cloze-grammar", "prepositions-conjunctions", "pronouns-determiners"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. 90% đáp án Part 7 thuộc nhóm từ chức năng (Grammar Words)",
        bodyMarkdown:
          "Part 7 chỉ cho phép điền **MỘT từ duy nhất** (không viết 2 từ). Hãy kiểm tra theo thứ tự ưu tiên:\n" +
          "1. **Trợ động từ / To be**: `am, is, are, was, were, have, has, did, will, can, would`.\n" +
          "2. **Mạo từ & Lượng từ**: `a, an, the, some, any, much, many, a lot (of)`.\n" +
          "3. **Giới từ**: `in, on, at, to, for, with, of, about, from`.\n" +
          "4. **Đại từ**: `I, me, my, you, your, it, they, them, there`.",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ chuẩn Part 7",
        bodyMarkdown: "Phân tích cấu trúc câu hỏi và so sánh nhất trong thư:",
        englishExample:
          "\"_____ you feeling better now?\" → Are\n\"It was _____ nicest party I have ever been to.\" → the",
        vietnameseExplanation:
          "Câu 1 là thì Hiện tại tiếp diễn dạng câu hỏi với chủ ngữ 'you' → 'Are'. Câu 2 có tính từ so sánh nhất 'nicest' → bắt buộc đứng sau 'the'.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "Thank you very much _____ your letter. (Write ONE word)",
        hintVi: "Cấu trúc 'cảm ơn ai vì điều gì': Thank you ... something.",
        answerKey: "for",
        explanationVi: "Cụm cố định: 'Thank you for + danh từ / V-ing'.",
      },
      {
        promptEn: "_____ you feeling better now? (Write ONE word)",
        hintVi: "Câu hỏi Hiện tại tiếp diễn với chủ ngữ 'you'.",
        answerKey: "Are",
        explanationVi: "Chủ ngữ 'you' + V-ing ('feeling') → trợ động từ 'Are'.",
      },
    ],
  },
  {
    unitOrder: 8,
    moduleTitleVi: "Trích xuất Thông tin vào Biểu mẫu (Writing Part 8)",
    moduleDesc: "Kỹ năng đọc quét nhanh ngày tháng, giờ giấc, tên riêng và giá tiền.",
    lessonTitleVi: "Bài 8: Điền biểu mẫu chuẩn xác (Information Transfer — Part 8)",
    summaryVi: "Cách đối chiếu 2 văn bản nguồn (thư + tờ rơi/vé) và ghi đúng định dạng ngày, giờ, giá tiền không bị mất điểm.",
    estimatedMinutes: 12,
    conceptSlugs: ["information-transfer"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Quy tắc làm Part 8 không sai chi tiết",
        bodyMarkdown:
          "- **Đọc tiêu đề các dòng trống trong Form trước** (Name, Date, Time, Price, Place, Job...) để biết chính xác loại thông tin cần tìm.\n" +
          "- **Cẩn thận bẫy 2 mốc thời gian / 2 mức giá**: Văn bản thường đưa 2 ngày hoặc 2 mức giá (ví dụ giá người lớn và giá sinh viên) — phải xem nhân vật trong thư thuộc đối tượng nào.\n" +
          "- **Viết ngắn gọn, đúng chính tả tên riêng** theo đúng văn bản gốc.",
      },
      {
        sectionType: "TIP",
        titleVi: "2. Kiểm tra đơn vị đi kèm",
        bodyMarkdown: "Với giá tiền nên giữ ký hiệu `£ / $` nếu Form chưa in sẵn; với thời gian ghi rõ `a.m. / p.m.` hoặc định dạng `24h` theo đề.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "Card says: 'Toshi Ando — Engineer — Born: 12.03.76, Tokyo, Japan'. Fill in Form: Occupation (Job): _____",
        hintVi: "'Occupation' đồng nghĩa với nghề nghiệp (Job).",
        answerKey: "Engineer",
        explanationVi: "Thông tin nghề nghiệp ngay dưới tên trên danh thiếp là 'Engineer'.",
      },
    ],
  },
  {
    unitOrder: 9,
    moduleTitleVi: "Kỹ năng Viết Email / Bưu thiếp ngắn (Writing Part 9)",
    moduleDesc: "Khung viết chuẩn 25–35 từ đạt điểm tối đa 3 yêu cầu đề bài.",
    lessonTitleVi: "Bài 9: Viết Email & Bưu thiếp ngắn 25–35 từ chuẩn KET Part 9",
    summaryVi: "Công thức 4 bước viết nhanh, đủ cả 3 ý hỏi, đúng độ dài 25–35 từ và tránh lỗi ngữ pháp cơ bản.",
    estimatedMinutes: 15,
    conceptSlugs: ["writing-short-messages", "present-past-tenses"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Cấu trúc chuẩn một bài viết Part 9 (25–35 từ)",
        bodyMarkdown:
          "Giám khảo KET chấm điểm quan trọng nhất ở **việc trả lời đủ cả 3 ý trong đề** (Task Completion):\n\n" +
          "1. **Lời chào ngắn**: `Dear Paul,` hoặc `Hi Paul,`\n" +
          "2. **Trả lời câu hỏi 1** (1 câu ngắn rõ ràng)\n" +
          "3. **Trả lời câu hỏi 2** (1 câu ngắn rõ ràng)\n" +
          "4. **Trả lời câu hỏi 3** (1 câu ngắn rõ ràng)\n" +
          "5. **Kết thư**: `See you soon, [Tên của bạn]`",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Bài mẫu tham khảo (32 từ)",
        bodyMarkdown: "Đề bài: Paul hỏi (1) How will you get here? (2) What time will you arrive? (3) What shall we do?",
        englishExample:
          "Dear Paul,\nI'm very excited to visit you on Saturday! I will travel by train and arrive at 10 a.m. Let's go to the cinema and have lunch together.\nSee you soon,\nMinh",
        vietnameseExplanation:
          "Bài mẫu dài 34 từ, trả lời đủ cả 3 ý: đi bằng tàu (by train), đến lúc 10h sáng (at 10 a.m.), và đề xuất đi xem phim + ăn trưa.",
      },
      {
        sectionType: "COMMON_MISTAKE",
        titleVi: "3. Lỗi mất điểm nặng nhất ở Part 9",
        bodyMarkdown:
          "- Quên trả lời 1 trong 3 câu hỏi của đề.\n" +
          "- Viết quá ngắn (dưới 25 từ) hoặc lan man quá dài dẫn đến nhiều lỗi ngữ pháp.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "In KET Writing Part 9, what is the target word count range? (e.g., 25-35)",
        hintVi: "Đề bài Part 9 luôn yêu cầu độ dài trong khoảng bao nhiêu từ?",
        answerKey: "25-35",
        explanationVi: "KET Part 9 yêu cầu viết trong khoảng 25–35 từ (không nên ngắn hơn 25 từ).",
      },
    ],
  },
  {
    unitOrder: 10,
    moduleTitleVi: "Kỹ năng Nghe hiểu KET (Listening Parts 1–3)",
    moduleDesc: "Cách nghe từ khóa, tránh bẫy sửa thông tin (distractors) trong hội thoại KET.",
    lessonTitleVi: "Bài 10: Chiến thuật Nghe hiểu & Né bẫy Gây nhiễu (Distractors)",
    summaryVi: "Nắm cách đọc trước câu hỏi/tranh minh họa và nhận diện các tín hiệu đổi ý (`actually`, `but`, `sorry`) trong bài nghe KET.",
    estimatedMinutes: 15,
    conceptSlugs: ["listening-specific-info"],
    contents: [
      {
        sectionType: "THEORY",
        titleVi: "1. Quy luật 'Bẫy gây nhiễu' (Distractors) trong Listening KET",
        bodyMarkdown:
          "Trong bài nghe KET, người nói thường **nhắc tới cả 3 đáp án A, B, C**, nhưng chỉ có 1 đáp án đúng cuối cùng:\n\n" +
          "- Chú ý các từ đảo chiều: `but`, `however`, `actually`, `sorry, I meant...`, `used to`, `instead`.\n" +
          "- **Nghe lần 1**: Chọn phương án chắc chắn nhất.\n" +
          "- **Nghe lần 2**: Kiểm tra lại và nghe kỹ chi tiết bị sửa lại ở cuối câu.",
      },
      {
        sectionType: "EXAMPLE",
        titleVi: "2. Ví dụ bẫy số đếm & địa điểm",
        bodyMarkdown: "Cách hội thoại gài bẫy giữa 3 phương án:",
        englishExample:
          "\"I thought I left my bag on the bus, or maybe at home, but the café in town just called — they found it!\"\n→ Đáp án đúng: A (in town), KHÔNG phải bus hay home.",
        vietnameseExplanation:
          "Cả 'bus' và 'home' đều được nhắc đến để gây nhiễu, nhưng thông tin xác nhận cuối cùng sau từ 'but' là 'in town'.",
      },
    ],
    guidedPractices: [
      {
        promptEn: "Speaker says: 'Let's meet at 7. Oh wait, the film starts at 7, so let's meet at 6:30.' What time will they meet?",
        hintVi: "Chú ý từ đảo chiều 'Oh wait... so...' để lấy giờ chốt cuối cùng.",
        answerKey: "6:30",
        explanationVi: "7 giờ là giờ phim bắt đầu (bẫy), giờ hẹn gặp chốt cuối cùng là 6:30.",
      },
    ],
  },
];

async function main() {
  const course = await prisma.course.findFirst({
    where: { isSampleData: false },
    include: {
      units: { orderBy: { orderIndex: "asc" } },
    },
  });

  if (!course || course.units.length === 0) {
    throw new Error("Chưa tìm thấy Course / LearningUnits. Hãy chạy scripts/import_ocr_to_db.ts trước.");
  }

  const existingLessons = await prisma.lesson.count();
  if (existingLessons > 0) {
    console.log(`Đã có ${existingLessons} bài học trong SQLite. Bỏ qua để không tạo trùng.`);
    return;
  }

  const concepts = await prisma.learningConcept.findMany();
  const conceptIdBySlug = new Map(concepts.map((c) => [c.slug, c.id]));
  const unitByOrder = new Map(course.units.map((u) => [u.orderIndex, u]));

  let modulesCreated = 0;
  let lessonsCreated = 0;
  let contentsCreated = 0;
  let guidedCreated = 0;

  for (const spec of LESSON_SPECS) {
    const unit = unitByOrder.get(spec.unitOrder);
    if (!unit) continue;

    const mod = await prisma.learningModule.create({
      data: {
        unitId: unit.id,
        titleVi: spec.moduleTitleVi,
        description: spec.moduleDesc,
        orderIndex: 1,
      },
    });
    modulesCreated++;

    const lesson = await prisma.lesson.create({
      data: {
        moduleId: mod.id,
        titleVi: spec.lessonTitleVi,
        summaryVi: spec.summaryVi,
        level: "A2_KET",
        estimatedMinutes: spec.estimatedMinutes,
        orderIndex: 1,
        contentOrigin: "AI_SUPPLEMENT",
      },
    });
    lessonsCreated++;

    for (let i = 0; i < spec.contents.length; i++) {
      const c = spec.contents[i];
      await prisma.lessonContent.create({
        data: {
          lessonId: lesson.id,
          sectionType: c.sectionType,
          titleVi: c.titleVi,
          bodyMarkdown: c.bodyMarkdown,
          englishExample: c.englishExample ?? null,
          vietnameseExplanation: c.vietnameseExplanation ?? null,
          contentOrigin: "AI_SUPPLEMENT",
          orderIndex: i + 1,
        },
      });
      contentsCreated++;
    }

    for (let i = 0; i < spec.guidedPractices.length; i++) {
      const g = spec.guidedPractices[i];
      await prisma.guidedPractice.create({
        data: {
          lessonId: lesson.id,
          promptEn: g.promptEn,
          hintVi: g.hintVi,
          answerKey: g.answerKey,
          explanationVi: g.explanationVi,
          orderIndex: i + 1,
        },
      });
      guidedCreated++;
    }

    const conceptIds = spec.conceptSlugs
      .map((slug) => conceptIdBySlug.get(slug))
      .filter((id): id is string => Boolean(id));

    if (conceptIds.length > 0) {
      await prisma.lessonConcept.createMany({
        data: conceptIds.map((conceptId) => ({
          lessonId: lesson.id,
          conceptId,
        })),
      });
    }
  }

  console.log(
    `HOÀN TẤT SEED PHASE 3! Modules=${modulesCreated} | Lessons=${lessonsCreated} | Contents=${contentsCreated} | GuidedPractices=${guidedCreated}`
  );
}

main()
  .catch((err) => {
    console.error("Seed lessons error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
