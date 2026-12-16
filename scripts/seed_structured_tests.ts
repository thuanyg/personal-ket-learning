/**
 * Rebuilds Exam / ExamPart / Question records by TEST (KET 2 - Test 1, KET 2 - Test 2)
 * with clean, individually structured quiz questions, options, verified answers,
 * Vietnamese explanations, and exact references to original PDF pages (page_XXX.webp).
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface StructuredQuestion {
  qNum: string;
  pageNumber: number;
  questionType:
    | "MULTIPLE_CHOICE"
    | "TRUE_FALSE"
    | "FILL_IN_THE_BLANK"
    | "SHORT_ANSWER"
    | "READING_COMPREHENSION"
    | "WRITING";
  gradingMethod: "AUTO" | "HYBRID" | "AI_EVAL";
  promptEn: string;
  promptViHint?: string;
  options?: Array<{ label: string; contentEn: string }>;
  answer?: string;
  acceptedVariants?: string[];
  explanationVi: string;
  conceptSlugs: string[];
}

interface StructuredPart {
  partNumber: number;
  skill: "READING" | "WRITING";
  title: string;
  instructionsEn: string;
  instructionsVi: string;
  passageText?: string;
  pageStart: number;
  pageEnd: number;
  questions: StructuredQuestion[];
}

interface StructuredTest {
  title: string;
  description: string;
  timeLimitMinutes: number;
  orderIndex: number;
  parts: StructuredPart[];
}

const TEST1_PART1_NOTICES = `NOTICES (A–H):
A. SUMMER SALE — LOW PRICES IN ALL DEPARTMENTS
B. FIRE DOOR — KEEP CLOSED
C. LIFT NOT WORKING (Example 0: This is broken.)
D. TOY SHOP NOW OPEN
E. BUY NOW — PAY NEXT YEAR!
F. Keep this nightdress away from fire!
G. We do not take cheques or credit cards.
H. Under 12s — HALF PRICE`;

const TEST1_PART4_PASSAGE = `CANADA GEESE

Canada Geese are large blue and white birds. When autumn arrives, they have to fly south where the weather is warmer. The winters are so cold in Canada that the birds die if they stay there.

Last spring, Bill Lishman found sixteen young Canada Geese on his farm. They had lost their parents. Bill thought, 'These young birds won't know what to do in the autumn.'

Bill had a small plane and he decided to teach the birds to follow him. All through the summer, he went on short trips in his plane and the young geese flew after him.

When the cold weather arrived in autumn, Bill flew to Virginia in the United States, 600 miles south of his home in Canada. The geese followed him all the way. Bill left the geese in Virginia and he returned home.

This spring, Bill was waiting for the birds to come back. They didn't arrive, so Bill flew to Virginia to get them. He looked for them for two weeks but he couldn't find them. When he arrived back home, Bill found the geese waiting for him. They had found their way home without him!`;

const TEST1_PART5_PASSAGE = `BICYCLES

The bicycle is (0: a) cheap and clean way to travel. The first bicycle (28) _____ made about one hundred and fifty years ago.

At first, bicycles were expensive. Only rich people (29) _____ buy one. These early bicycles looked very different from the ones we have today. Later, (30) _____ bicycles became cheaper, many people (31) _____ one. People started riding bicycles to work and in (32) _____ free time.

Today, people use cars more than bicycles; cars are much (33) _____ and you don't get wet when it rains! But some people (34) _____ prefer to cycle to work. They say that (35) _____ are too many cars in town centres and you can't find anywhere to park!`;

const TEST1_PART7_PASSAGE = `Dear Lynne and Tony,

I'm writing (Example: to) say thank you (41) _____ the two nights I stayed in (42) _____ lovely home. It (43) _____ good to see you again.

Here (44) _____ the photographs (45) _____ your children that you asked for.

I (48) _____ going to visit my sister in New York next week. I (49) _____ take a lot of photos there, too. I haven't seen my sister for a long (50) _____.

Thanks again.
Love,
Roy`;

const TEST1_PART8_PASSAGE = `BUSINESS CARD — OXFORD WORLD COMPUTERS
Toshi Ando — Engineer
Date and place of birth: 12.03.76, Tokyo, Japan
Married, no children

LETTER — Grange Hotel, Leeds — Sunday 14 April
Dear Joe,
We like Oxford and I love my job there. We're renting a nice house at 23 Mount Road. We arrived in Leeds yesterday and will go back to Oxford tomorrow. I am here for a meeting and my wife, Keiko, has come too. She has a job as a teacher in Oxford. We will return to Japan next year.
Yours, Toshi`;

const TEST2_PART1_NOTICES = `NOTICES (A–H):
A. SWIMMING POOL — ADULTS ONLY 6–8 p.m.
B. TELEPHONE — for customers' use only
C. DANGER! No Traffic Lights Ahead
D. PARKING FOR POLICE CARS ONLY
E. LEEDS CASTLE — FREE ADMISSION FOR CHILDREN
F. Film matinee 2 p.m. £3.00
G. Bookshop – Closed afternoons (Example 0: We are only open in the morning.)
H. TELEPHONES ON SECOND FLOOR`;

const TEST2_PART4_PASSAGE = `ESTHER'S STORY

When Esther left school at the age of sixteen, her aunt Flory gave her £500 for her birthday. Most of Esther's friends decided to go to college, but Esther used her aunt's money to start her own business. She bought fruit, sugar and some glass jars and began making her own jam. She sold the jam for £1 a jar to her friends and she soon doubled her aunt's £500.

At first, her parents didn't want Esther to spend her time making jam and they thought that she should study instead. They hoped that one day she would be a teacher or a doctor. But Esther didn't listen to them. She just kept on making jam. After a few months, she started selling it to the local market. Then she started making orange juice. She sold this to a school where one of her friends worked.

After two years, her business was very large and her parents were very pleased with her. She made all kinds of food which she sold to shops and supermarkets. She was so busy that she had to get some people to work for her.`;

const TEST2_PART5_PASSAGE = `A HISTORY OF AIR TRAVEL

In 1783, two French brothers built (0: the) first balloon to take people into the air. One hundred and twenty years later, in 1903, the Wright brothers built the first plane with an engine and (28) _____ in it. This was (29) _____ the United States. Then, in 1918, the US Post Office began the first airmail service.

Aeroplanes changed a (30) _____ in the next thirty years. Then, in the 1950s, aeroplanes became much (31) _____ because they had jet engines.

In 1976, Concorde was built in the UK and France. It is the fastest passenger plane in the world and it (32) _____ fly at 2500 kilometres an hour, so the journey (33) _____ London to New York is only four hours.

Today, millions of people travel (34) _____ aeroplane, and it is difficult to think of a world without (35) _____.`;

const TEST2_PART8_PASSAGE = `TRAVEL INFORMATION FOR KEVIN BROWN
14 May: Leave Boston 21.45 → Arrive Paris 22.05
21 May: Leave Paris 14.15 → Arrive Boston 18.25
Luggage: not more than 20 kilos

LETTER — 22 May, Air America, Boston Airport
Dear Sir,
Yesterday I returned from Paris. When I got my suitcase back at the airport it was broken and there is black oil on my clothes. I should like some money for a new suitcase and some new clothes.
Kevin Brown`;

const NOTICE_OPTIONS_T1 = [
  { label: "A", contentEn: "SUMMER SALE — LOW PRICES IN ALL DEPARTMENTS" },
  { label: "B", contentEn: "FIRE DOOR — KEEP CLOSED" },
  { label: "C", contentEn: "LIFT NOT WORKING" },
  { label: "D", contentEn: "TOY SHOP NOW OPEN" },
  { label: "E", contentEn: "BUY NOW — PAY NEXT YEAR!" },
  { label: "F", contentEn: "Keep this nightdress away from fire!" },
  { label: "G", contentEn: "We do not take cheques or credit cards." },
  { label: "H", contentEn: "Under 12s — HALF PRICE" },
];

const NOTICE_OPTIONS_T2 = [
  { label: "A", contentEn: "SWIMMING POOL — ADULTS ONLY 6–8 p.m." },
  { label: "B", contentEn: "TELEPHONE — for customers' use only" },
  { label: "C", contentEn: "DANGER! No Traffic Lights Ahead" },
  { label: "D", contentEn: "PARKING FOR POLICE CARS ONLY" },
  { label: "E", contentEn: "LEEDS CASTLE — FREE ADMISSION FOR CHILDREN" },
  { label: "F", contentEn: "Film matinee 2 p.m. £3.00" },
  { label: "G", contentEn: "Bookshop – Closed afternoons" },
  { label: "H", contentEn: "TELEPHONES ON SECOND FLOOR" },
];

const STRUCTURED_TESTS: StructuredTest[] = [
  {
    title: "KET 2 — Test 1 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 2 Test 1 được chuẩn hóa từ KET-đầy đủ.pdf: 47 câu hỏi độc lập từ Q1–Q56 kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 1,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) có ý nghĩa tương ứng với mỗi câu mô tả (1–5).",
        passageText: TEST1_PART1_NOTICES,
        pageStart: 1,
        pageEnd: 1,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 1,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. Children pay less than adults here.",
            promptViHint: "Tìm biển báo nói về giảm giá cho trẻ em (under 12s / half price).",
            options: NOTICE_OPTIONS_T1,
            answer: "H",
            explanationVi:
              "Biển H ghi 'Under 12s — HALF PRICE' (Trẻ dưới 12 tuổi giảm một nửa giá), đồng nghĩa với 'Children pay less than adults here'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 1,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. Be careful because this will burn.",
            promptViHint: "Chú ý từ 'burn' (cháy) liên quan đến 'fire' (lửa) trên quần áo.",
            options: NOTICE_OPTIONS_T1,
            answer: "F",
            explanationVi:
              "Biển F ghi 'Keep this nightdress away from fire!' (Giữ áo ngủ này tránh xa lửa vì dễ cháy). Không chọn B vì B là cửa chống cháy (Fire door).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 1,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. We don't want any money yet.",
            promptViHint: "Tìm biển báo cho phép mua trước, trả tiền sau.",
            options: NOTICE_OPTIONS_T1,
            answer: "E",
            explanationVi:
              "Biển E ghi 'BUY NOW — PAY NEXT YEAR!' (Mua ngay, sang năm mới phải trả tiền), tương đương 'chưa cần trả tiền ngay bây giờ'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 1,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. Things are cheaper here.",
            promptViHint: "Tìm biển báo giảm giá chung cho mọi mặt hàng.",
            options: NOTICE_OPTIONS_T1,
            answer: "A",
            explanationVi:
              "Biển A ghi 'SUMMER SALE — LOW PRICES IN ALL DEPARTMENTS' (Giảm giá mùa hè — giá thấp ở mọi gian hàng) ↔ 'Things are cheaper here'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 1,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You must pay with cash.",
            promptViHint: "Không nhận thẻ tín dụng hay séc nghĩa là phải trả bằng tiền mặt.",
            options: NOTICE_OPTIONS_T1,
            answer: "G",
            explanationVi:
              "Biển G ghi 'We do not take cheques or credit cards' (Không nhận séc hoặc thẻ tín dụng) → bắt buộc thanh toán bằng tiền mặt (cash).",
            conceptSlugs: ["notices-signs-vocab", "modal-verbs-a2"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Going to the Zoo (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about going to the zoo. Choose the best word (A, B or C) for each space.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) để hoàn thành câu chuyện Tim đi sở thú.",
        pageStart: 21,
        pageEnd: 21,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 21,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. He put some biscuits and an apple in a bag for his _____.",
            options: [
              { label: "A", contentEn: "lunch" },
              { label: "B", contentEn: "meat" },
              { label: "C", contentEn: "dish" },
            ],
            answer: "A",
            explanationVi:
              "Bánh quy (biscuits) và táo (apple) mang theo để ăn bữa trưa → 'for his lunch'. 'meat' (thịt) và 'dish' (món ăn/đĩa) không hợp nghĩa.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 21,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. He took a bus to the zoo and got off outside the _____ entrance.",
            options: [
              { label: "A", contentEn: "high" },
              { label: "B", contentEn: "important" },
              { label: "C", contentEn: "main" },
            ],
            answer: "C",
            explanationVi:
              "Cụm từ cố định (collocation): 'the main entrance' (cổng chính). Không nói 'high entrance' hay 'important entrance'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 21,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. He _____ at the monkeys eating some bananas.",
            options: [
              { label: "A", contentEn: "enjoyed" },
              { label: "B", contentEn: "watched" },
              { label: "C", contentEn: "laughed" },
            ],
            answer: "C",
            explanationVi:
              "Sau chỗ trống có giới từ 'at' → chỉ có 'laugh at' (cười trước cảnh gì đó) đi với giới từ 'at'. 'enjoy' và 'watch' đi trực tiếp với tân ngữ (không có 'at').",
            conceptSlugs: ["everyday-vocab-collocations", "prepositions-conjunctions"],
          },
          {
            qNum: "Q9",
            pageNumber: 21,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. The lions were sleeping under a tree because it was very _____.",
            options: [
              { label: "A", contentEn: "hot" },
              { label: "B", contentEn: "tired" },
              { label: "C", contentEn: "full" },
            ],
            answer: "A",
            explanationVi:
              "Chủ ngữ giả 'it' chỉ thời tiết ('it was very hot' = trời rất nóng) nên sư tử nằm ngủ dưới bóng cây. 'tired' và 'full' chỉ dùng cho người/động vật.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 21,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Tim _____ some photos of the elephants.",
            options: [
              { label: "A", contentEn: "had" },
              { label: "B", contentEn: "took" },
              { label: "C", contentEn: "made" },
            ],
            answer: "B",
            explanationVi:
              "Collocation chuẩn: 'take photos' (chụp ảnh) → quá khứ là 'took some photos'. Không dùng 'have photos' hay 'make photos'.",
            conceptSlugs: ["everyday-vocab-collocations", "present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu hồi đáp tự nhiên nhất (A, B hoặc C) cho 5 đoạn hội thoại ngắn.",
        pageStart: 41,
        pageEnd: 41,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 41,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. John's broken this plate.",
            options: [
              { label: "A", contentEn: "That's very good." },
              { label: "B", contentEn: "Here you are." },
              { label: "C", contentEn: "It doesn't matter." },
            ],
            answer: "C",
            explanationVi:
              "Khi ai đó báo làm vỡ đĩa, câu đáp tự nhiên để trấn an là 'It doesn't matter.' (Không sao đâu).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 41,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Is this your watch?",
            options: [
              { label: "A", contentEn: "It's three o'clock." },
              { label: "B", contentEn: "I think it's Dave's." },
              { label: "C", contentEn: "I'm sorry I'm late." },
            ],
            answer: "B",
            explanationVi:
              "Câu hỏi về quyền sở hữu ('Đây có phải đồng hồ của bạn không?') → đáp 'I think it's Dave's.' (Tôi nghĩ nó là của Dave). A là bẫy từ 'watch' ↔ giờ.",
            conceptSlugs: ["everyday-conversations", "functional-responses"],
          },
          {
            qNum: "Q13",
            pageNumber: 41,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Can I have a sandwich?",
            options: [
              { label: "A", contentEn: "Yes, of course." },
              { label: "B", contentEn: "Yes, it is." },
              { label: "C", contentEn: "Yes, that's right." },
            ],
            answer: "A",
            explanationVi:
              "Đáp lại lời yêu cầu lịch sự 'Can I have...?' dùng 'Yes, of course.' (Vâng, tất nhiên rồi).",
            conceptSlugs: ["everyday-conversations", "modal-verbs-a2"],
          },
          {
            qNum: "Q14",
            pageNumber: 41,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. How many people were in the café?",
            options: [
              { label: "A", contentEn: "Not much." },
              { label: "B", contentEn: "A few." },
              { label: "C", contentEn: "A little." },
            ],
            answer: "B",
            explanationVi:
              "'People' là danh từ đếm được số nhiều → phải dùng 'A few' (Một vài người). 'Not much' và 'A little' chỉ dùng cho danh từ không đếm được.",
            conceptSlugs: ["pronouns-determiners", "functional-responses"],
          },
          {
            qNum: "Q15",
            pageNumber: 41,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. We're from London.",
            options: [
              { label: "A", contentEn: "Not at all." },
              { label: "B", contentEn: "Yes, please." },
              { label: "C", contentEn: "How interesting." },
            ],
            answer: "C",
            explanationVi:
              "Đáp lại một thông tin giới thiệu ('Chúng tôi đến từ London') một cách lịch sự → 'How interesting.' (Thật thú vị!).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Canada Geese (Questions 21–27)",
        instructionsEn: "Read the article about Canada Geese. Are sentences 21–27 'Right' (A), 'Wrong' (B) or 'Doesn't say' (C)?",
        instructionsVi: "Đọc bài báo về loài ngỗng Canada và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: TEST1_PART4_PASSAGE,
        pageStart: 61,
        pageEnd: 62,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Bill Lishman is a farmer.",
            answer: "A",
            explanationVi:
              "Đúng (A — Right): Bài đọc ghi 'Bill Lishman found sixteen young Canada Geese on his farm' (trên trang trại của ông ấy).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Bill lives with his parents.",
            answer: "C",
            explanationVi:
              "Không đề cập (C — Doesn't say): Bài chỉ nói đàn ngỗng mất bố mẹ ('They had lost their parents'), hoàn toàn không nhắc đến bố mẹ của Bill.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Bill carried the geese in his plane.",
            answer: "B",
            explanationVi:
              "Sai (B — Wrong): Bill không chở ngỗng bên trong máy bay mà dạy chúng bay theo sau ('the young geese flew after him / followed him all the way').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. This was Bill's first visit to Virginia.",
            answer: "C",
            explanationVi:
              "Không đề cập (C — Doesn't say): Bài chỉ nói Bill bay tới Virginia vào mùa thu, không nói đây có phải lần đầu tiên hay không.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Bill wanted the geese to stay at his home for the winter.",
            answer: "B",
            explanationVi:
              "Sai (B — Wrong): Mùa đông ở Canada rất lạnh khiến ngỗng sẽ chết nếu ở lại, nên Bill đã dẫn chúng bay xuống phía nam (Virginia) tránh rét.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Bill stayed in Virginia all winter.",
            answer: "B",
            explanationVi:
              "Sai (B — Wrong): Bài ghi rõ 'Bill left the geese in Virginia and he returned home' (ông để ngỗng ở lại Virginia rồi quay về nhà).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 62,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. The geese returned to Canada in the spring.",
            answer: "A",
            explanationVi:
              "Đúng (A — Right): Đoạn cuối ghi vào mùa xuân, khi Bill quay về nhà ở Canada, ông thấy đàn ngỗng đã tự tìm đường về đợi sẵn ở nhà.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Bicycles (Questions 28–35)",
        instructionsEn: "Read the article about bicycles. Choose the best word (A, B or C) for each space (28–35).",
        instructionsVi: "Đọc đoạn văn về xe đạp và chọn từ ngữ pháp đúng nhất (A, B hoặc C).",
        passageText: TEST1_PART5_PASSAGE,
        pageStart: 101,
        pageEnd: 101,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. The first bicycle (28) _____ made about one hundred and fifty years ago.",
            options: [
              { label: "A", contentEn: "was" },
              { label: "B", contentEn: "is" },
              { label: "C", contentEn: "were" },
            ],
            answer: "A",
            explanationVi:
              "Câu bị động ở Quá khứ đơn ('150 years ago') với chủ ngữ số ít 'The first bicycle' → dùng 'was'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q29",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. At first, bicycles were expensive. Only rich people (29) _____ buy one.",
            options: [
              { label: "A", contentEn: "must" },
              { label: "B", contentEn: "could" },
              { label: "C", contentEn: "may" },
            ],
            answer: "B",
            explanationVi:
              "Chỉ khả năng trong quá khứ ('chỉ người giàu mới có thể mua nổi') → dùng 'could' (quá khứ của 'can').",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q30",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. Later, (30) _____ bicycles became cheaper, many people bought one.",
            options: [
              { label: "A", contentEn: "when" },
              { label: "B", contentEn: "if" },
              { label: "C", contentEn: "that" },
            ],
            answer: "A",
            explanationVi:
              "Diễn tả mốc thời gian trong quá khứ ('Sau đó, khi xe đạp trở nên rẻ hơn...') → dùng liên từ 'when'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Later, when bicycles became cheaper, many people (31) _____ one.",
            options: [
              { label: "A", contentEn: "buy" },
              { label: "B", contentEn: "buys" },
              { label: "C", contentEn: "bought" },
            ],
            answer: "C",
            explanationVi:
              "Mệnh đề trước chia Quá khứ đơn ('became'), sự việc đã xảy ra trong quá khứ → chia Quá khứ đơn 'bought'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q32",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. People started riding bicycles to work and in (32) _____ free time.",
            options: [
              { label: "A", contentEn: "their" },
              { label: "B", contentEn: "his" },
              { label: "C", contentEn: "its" },
            ],
            answer: "A",
            explanationVi:
              "Chủ ngữ là 'People' (số nhiều) → tính từ sở hữu tương ứng là 'their' ('in their free time' = trong thời gian rảnh của họ).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. Today, people use cars more than bicycles; cars are much (33) _____ and you don't get wet when it rains!",
            options: [
              { label: "A", contentEn: "fast" },
              { label: "B", contentEn: "faster" },
              { label: "C", contentEn: "fastest" },
            ],
            answer: "B",
            explanationVi:
              "So sánh giữa ô tô và xe đạp, có từ nhấn mạnh 'much' đứng trước → dùng so sánh hơn 'faster'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q34",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. But some people (34) _____ prefer to cycle to work.",
            options: [
              { label: "A", contentEn: "still" },
              { label: "B", contentEn: "already" },
              { label: "C", contentEn: "yet" },
            ],
            answer: "A",
            explanationVi:
              "'still' (vẫn còn) đứng trước động từ thường trong câu khẳng định để chỉ sự tiếp diễn ('nhưng một số người vẫn thích đạp xe đi làm').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q35",
            pageNumber: 101,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. They say that (35) _____ are too many cars in town centres and you can't find anywhere to park!",
            options: [
              { label: "A", contentEn: "they" },
              { label: "B", contentEn: "there" },
              { label: "C", contentEn: "here" },
            ],
            answer: "B",
            explanationVi:
              "Cấu trúc 'there are + danh từ số nhiều' (có quá nhiều ô tô ở trung tâm thành phố).",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Things You Can Read (Questions 36–40)",
        instructionsEn: "Read the descriptions of some things you can read. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa tiếng Anh và viết đúng chính tả từ vựng bắt đầu bằng chữ cái cho sẵn.",
        pageStart: 141,
        pageEnd: 141,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 141,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. If you don't understand a word, you can look in this.\nGợi ý: d _ _ _ _ _ _ _ _ _ (10 chữ cái)",
            answer: "dictionary",
            explanationVi: "'dictionary' (từ điển) — cuốn sách dùng để tra nghĩa từ khi không hiểu.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 141,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. You can buy this every week and read about many interesting subjects in it.\nGợi ý: m _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "magazine",
            explanationVi: "'magazine' (tạp chí) — xuất bản hàng tuần/tháng với nhiều chủ đề thú vị.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 141,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. If you write about your daily life in this, you may not want anyone to read it.\nGợi ý: d _ _ _ _ (5 chữ cái)",
            answer: "diary",
            explanationVi: "'diary' (nhật ký) — nơi ghi lại cuộc sống hàng ngày mang tính riêng tư.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 141,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. You write this for your mother when you answer the phone for her.\nGợi ý: m _ _ _ _ _ _ (7 chữ cái)",
            answer: "message",
            explanationVi: "'message' (lời nhắn) — ghi lại lời nhắn khi nghe điện thoại hộ người khác.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 141,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. People buy this every morning to read about what has happened in the world.\nGợi ý: n _ _ _ _ _ _ _ _ (9 chữ cái)",
            answer: "newspaper",
            explanationVi: "'newspaper' (tờ báo) — mua mỗi sáng để đọc tin tức thế giới.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Letter (Questions 41–50)",
        instructionsEn: "Complete this letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: TEST1_PART7_PASSAGE,
        pageStart: 157,
        pageEnd: 157,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I'm writing to say thank you (41) _____ the two nights I stayed in your lovely home.",
            answer: "for",
            explanationVi: "Cấu trúc cố định: 'thank you for + danh từ' (cảm ơn vì điều gì).",
            conceptSlugs: ["open-cloze-grammar", "prepositions-conjunctions"],
          },
          {
            qNum: "Q42",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. ...the two nights I stayed in (42) _____ lovely home.",
            answer: "your",
            explanationVi: "Gửi thư cho Lynne và Tony → 'ngôi nhà đáng yêu của hai bạn' = 'your lovely home'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q43",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. It (43) _____ good to see you again.",
            answer: "was",
            explanationVi: "Kể lại chuyến thăm đã kết thúc → thì Quá khứ đơn 'It was good to see you again'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q44",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. Here (44) _____ the photographs of your children that you asked for.",
            answer: "are",
            explanationVi: "'the photographs' là danh từ số nhiều → dùng 'Here are...'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q45",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. Here are the photographs (45) _____ your children that you asked for.",
            answer: "of",
            explanationVi: "Cụm danh từ chuẩn: 'photographs of someone' (ảnh chụp ai đó).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q48",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. I (48) _____ going to visit my sister in New York next week.",
            answer: "am",
            explanationVi: "Cấu trúc tương lai gần 'be going to' với chủ ngữ 'I' → 'I am going to...'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q49",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. I (49) _____ take a lot of photos there, too.",
            answer: "will",
            acceptedVariants: ["'ll"],
            explanationVi: "Nói về dự định/hứa hẹn trong tương lai ('next week') trước động từ nguyên mẫu 'take' → dùng 'will'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q50",
            pageNumber: 157,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. I haven't seen my sister for a long (50) _____.",
            answer: "time",
            explanationVi: "Cụm từ cố định: 'for a long time' (trong một thời gian dài).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Hotel Registration Form (Questions 51–55)",
        instructionsEn: "Read the letter and the business card about Mr Ando. Fill in the Hotel Registration Form.",
        instructionsVi: "Đọc danh thiếp và bức thư của ông Toshi Ando để điền thông tin chính xác vào biểu mẫu khách sạn.",
        passageText: TEST1_PART8_PASSAGE,
        pageStart: 175,
        pageEnd: 175,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 175,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. HOTEL REGISTRATION FORM — UK address:",
            answer: "23 Mount Road, Oxford",
            acceptedVariants: ["23 Mount Road"],
            explanationVi: "Trong thư Toshi viết: 'We're renting a nice house at 23 Mount Road' ở Oxford.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 175,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. HOTEL REGISTRATION FORM — Nationality:",
            answer: "Japanese",
            explanationVi: "Nơi sinh 'Tokyo, Japan' và thư nói 'return to Japan' → quốc tịch (Nationality) là 'Japanese'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 175,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. HOTEL REGISTRATION FORM — Occupation:",
            answer: "Engineer",
            explanationVi: "Trên danh thiếp ngay dưới tên Toshi Ando ghi rõ nghề nghiệp 'Engineer' (Kỹ sư).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 175,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. HOTEL REGISTRATION FORM — Name of wife/husband:",
            answer: "Keiko",
            acceptedVariants: ["Keiko Ando"],
            explanationVi: "Trong thư ghi rõ: 'my wife, Keiko, has come too'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 175,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. HOTEL REGISTRATION FORM — Leaving date:",
            answer: "15 April",
            acceptedVariants: ["15th April", "April 15", "Monday 15 April"],
            explanationVi: "Thư viết ngày 'Sunday 14 April' và nói 'will go back to Oxford tomorrow' → ngày rời khách sạn là 15 April.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Guided Writing Postcard (Question 56)",
        instructionsEn: "Read this postcard from your friend, Paul. Write Paul a postcard (25–35 words). Answer his questions.",
        instructionsVi: "Viết bưu thiếp dài 25–35 từ trả lời đủ 3 câu hỏi của Paul.",
        pageStart: 197,
        pageEnd: 197,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 197,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this postcard from your friend, Paul:\n\n\"I'm very pleased you're going to visit me on Saturday. How will you get here? What time will you arrive? What shall we do? See you soon. Yours, Paul\"\n\nWrite Paul a postcard. Answer his questions. Write 25–35 words.",
            promptViHint: "Nhớ trả lời đủ 3 ý: (1) đi bằng phương tiện gì, (2) mấy giờ đến, (3) đề xuất sẽ làm gì cùng nhau.",
            explanationVi:
              "Bài mẫu tham khảo: 'Dear Paul, I will come by train on Saturday and arrive at 10 a.m. Let's visit the museum and have lunch together! See you soon, Minh.' (28 từ — đủ 3 ý).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 2 — Test 2 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 2 Test 2 được chuẩn hóa từ KET-đầy đủ.pdf: 41 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 2,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) có ý nghĩa tương ứng với mỗi câu mô tả (1–5).",
        passageText: TEST2_PART1_NOTICES,
        pageStart: 2,
        pageEnd: 2,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 2,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. Not all drivers can stop here.",
            options: NOTICE_OPTIONS_T2,
            answer: "D",
            explanationVi:
              "Biển D ghi 'PARKING FOR POLICE CARS ONLY' (Chỉ dành cho xe cảnh sát đỗ), nghĩa là không phải tài xế nào cũng được dừng/đỗ ở đây.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 2,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. Children cannot come here in the evening.",
            options: NOTICE_OPTIONS_T2,
            answer: "A",
            explanationVi:
              "Biển A ghi 'SWIMMING POOL — ADULTS ONLY 6–8 p.m.' (Chỉ dành cho người lớn từ 6–8 giờ tối) → trẻ em không được vào buổi tối.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 2,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Drivers must be careful.",
            options: NOTICE_OPTIONS_T2,
            answer: "C",
            explanationVi:
              "Biển C ghi 'DANGER! No Traffic Lights Ahead' (Nguy hiểm! Phía trước không có đèn giao thông) → nhắc tài xế phải cẩn thận.",
            conceptSlugs: ["notices-signs-vocab", "modal-verbs-a2"],
          },
          {
            qNum: "Q4",
            pageNumber: 2,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. Not everyone can make a call from here.",
            options: NOTICE_OPTIONS_T2,
            answer: "B",
            explanationVi:
              "Biển B ghi 'TELEPHONE — for customers' use only' (Chỉ dành cho khách hàng sử dụng) → không phải ai cũng gọi điện ở đây được.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 2,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. Only adults have to pay here.",
            options: NOTICE_OPTIONS_T2,
            answer: "E",
            explanationVi:
              "Biển E ghi 'LEEDS CASTLE — FREE ADMISSION FOR CHILDREN' (Miễn phí vé vào cửa cho trẻ em) → chỉ người lớn phải trả tiền.",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — A Swimming Pool (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about a swimming pool. Choose the best word (A, B or C).",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về bể bơi mới.",
        pageStart: 22,
        pageEnd: 22,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 22,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Everyone must _____ a shower before they go in the water.",
            options: [
              { label: "A", contentEn: "do" },
              { label: "B", contentEn: "make" },
              { label: "C", contentEn: "take" },
            ],
            answer: "C",
            explanationVi: "Collocation chuẩn: 'take a shower' (hoặc 'have a shower') = tắm vòi sen.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 22,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. There are special changing rooms for _____ with young children.",
            options: [
              { label: "A", contentEn: "brothers" },
              { label: "B", contentEn: "parents" },
              { label: "C", contentEn: "cousins" },
            ],
            answer: "B",
            explanationVi: "Phòng thay đồ riêng dành cho phụ huynh đi cùng trẻ nhỏ → 'parents with young children'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 22,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Please _____ to take a towel with you to the pool.",
            options: [
              { label: "A", contentEn: "know" },
              { label: "B", contentEn: "understand" },
              { label: "C", contentEn: "remember" },
            ],
            answer: "C",
            explanationVi: "Cấu trúc 'remember to V' (nhớ làm gì đó: 'Xin hãy nhớ mang theo khăn tắm').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 22,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. If you are _____, you can get a drink in the snack bar upstairs.",
            options: [
              { label: "A", contentEn: "dirty" },
              { label: "B", contentEn: "thirsty" },
              { label: "C", contentEn: "wet" },
            ],
            answer: "B",
            explanationVi: "Có cụm 'get a drink' (mua đồ uống) → chỉ khi khát nước ('thirsty').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 22,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. In the afternoons, there are swimming classes for children of all _____.",
            options: [
              { label: "A", contentEn: "ages" },
              { label: "B", contentEn: "lessons" },
              { label: "C", contentEn: "pupils" },
            ],
            answer: "A",
            explanationVi: "Cụm từ cố định: 'children of all ages' (trẻ em ở mọi lứa tuổi).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu đáp tự nhiên nhất (A, B hoặc C) cho 5 đoạn hội thoại.",
        pageStart: 42,
        pageEnd: 42,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 42,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. John's going to London.",
            options: [
              { label: "A", contentEn: "Often?" },
              { label: "B", contentEn: "Yesterday?" },
              { label: "C", contentEn: "By train?" },
            ],
            answer: "C",
            explanationVi:
              "John sắp đi London (tương lai gần) → hỏi tiếp phương tiện 'By train?' (Đi bằng tàu hỏa à?). 'Yesterday?' sai thì quá khứ.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 42,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. When do you study?",
            options: [
              { label: "A", contentEn: "At school." },
              { label: "B", contentEn: "In the evenings." },
              { label: "C", contentEn: "In the library." },
            ],
            answer: "B",
            explanationVi: "Từ để hỏi 'When' hỏi thời gian → đáp 'In the evenings.' (Vào các buổi tối). A và C là nơi chốn (Where).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q13",
            pageNumber: 42,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Do you like my new shoes?",
            options: [
              { label: "A", contentEn: "Where did you buy them?" },
              { label: "B", contentEn: "How long are they?" },
              { label: "C", contentEn: "Would you like them?" },
            ],
            answer: "A",
            explanationVi: "Hỏi ý kiến về đôi giày mới → đáp tự nhiên nhất là hỏi chỗ mua 'Where did you buy them?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 42,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Be careful.",
            options: [
              { label: "A", contentEn: "Thank you." },
              { label: "B", contentEn: "I will." },
              { label: "C", contentEn: "What a pity!" },
            ],
            answer: "B",
            explanationVi: "Đáp lại lời dặn 'Be careful.' (Hãy cẩn thận nhé) → 'I will.' (Mình sẽ cẩn thận).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 42,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. I hate basketball.",
            options: [
              { label: "A", contentEn: "You are, too." },
              { label: "B", contentEn: "It can, too." },
              { label: "C", contentEn: "I do, too." },
            ],
            answer: "C",
            explanationVi: "Đồng tình với động từ thường 'hate' ở Hiện tại đơn → dùng trợ động từ 'do': 'I do, too.' (Mình cũng vậy).",
            conceptSlugs: ["everyday-conversations", "present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Esther's Story (Questions 21–27)",
        instructionsEn: "Read the article about Esther and answer the questions (A, B or C).",
        instructionsVi: "Đọc câu chuyện về Esther và chọn đáp án đúng nhất A, B hoặc C.",
        passageText: TEST2_PART4_PASSAGE,
        pageStart: 63,
        pageEnd: 64,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Why did Aunt Flory give Esther some money?",
            options: [
              { label: "A", contentEn: "Esther asked for it." },
              { label: "B", contentEn: "Esther's friends needed it." },
              { label: "C", contentEn: "It was a present." },
            ],
            answer: "C",
            explanationVi: "Bài ghi 'her aunt Flory gave her £500 for her birthday' → đó là quà sinh nhật (a present).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. After she left school, Esther",
            options: [
              { label: "A", contentEn: "went to college." },
              { label: "B", contentEn: "started her own business." },
              { label: "C", contentEn: "worked for her aunt." },
            ],
            answer: "B",
            explanationVi: "Bài ghi 'Esther used her aunt's money to start her own business'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Why did Esther make jam?",
            options: [
              { label: "A", contentEn: "She liked to eat it." },
              { label: "B", contentEn: "She had a lot of fruit." },
              { label: "C", contentEn: "She wanted to make money." },
            ],
            answer: "C",
            explanationVi: "Esther khởi nghiệp kinh doanh bằng cách bán mứt kiếm tiền ('start her own business... doubled her aunt's £500').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. When Esther left school, her parents wanted her to",
            options: [
              { label: "A", contentEn: "go to college." },
              { label: "B", contentEn: "be a businesswoman." },
              { label: "C", contentEn: "work in a market." },
            ],
            answer: "A",
            explanationVi: "Bố mẹ muốn Esther tiếp tục học ('thought that she should study instead') để làm giáo viên hoặc bác sĩ.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Esther sold orange juice to",
            options: [
              { label: "A", contentEn: "the local market." },
              { label: "B", contentEn: "a school." },
              { label: "C", contentEn: "her friends." },
            ],
            answer: "B",
            explanationVi: "Bài ghi rõ: 'Then she started making orange juice. She sold this to a school where one of her friends worked.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Esther's parents were happy because Esther",
            options: [
              { label: "A", contentEn: "cooked for them." },
              { label: "B", contentEn: "was busy." },
              { label: "C", contentEn: "had a good business." },
            ],
            answer: "C",
            explanationVi: "Bài ghi: 'After two years, her business was very large and her parents were very pleased with her.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 64,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. After two years, Esther",
            options: [
              { label: "A", contentEn: "paid people to help her." },
              { label: "B", contentEn: "worked in a supermarket." },
              { label: "C", contentEn: "opened a shop." },
            ],
            answer: "A",
            explanationVi: "Câu cuối ghi: 'She was so busy that she had to get some people to work for her' (= thuê người giúp việc).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — A History of Air Travel (Questions 28–35)",
        instructionsEn: "Read the article about air travel. Choose the best word (A, B or C) for each space (28–35).",
        instructionsVi: "Đọc bài về lịch sử hàng không và chọn đáp án ngữ pháp đúng (A, B hoặc C).",
        passageText: TEST2_PART5_PASSAGE,
        pageStart: 102,
        pageEnd: 102,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. ...the Wright brothers built the first plane with an engine and (28) _____ in it.",
            options: [
              { label: "A", contentEn: "fly" },
              { label: "B", contentEn: "flown" },
              { label: "C", contentEn: "flew" },
            ],
            answer: "C",
            explanationVi: "Song song với động từ Quá khứ đơn 'built' (năm 1903) → dùng 'flew' (quá khứ của 'fly').",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q29",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. This was (29) _____ the United States.",
            options: [
              { label: "A", contentEn: "at" },
              { label: "B", contentEn: "in" },
              { label: "C", contentEn: "through" },
            ],
            answer: "B",
            explanationVi: "Trước tên quốc gia ('the United States') luôn dùng giới từ 'in'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. Aeroplanes changed a (30) _____ in the next thirty years.",
            options: [
              { label: "A", contentEn: "lot" },
              { label: "B", contentEn: "many" },
              { label: "C", contentEn: "few" },
            ],
            answer: "A",
            explanationVi: "Cụm trạng ngữ chỉ mức độ: 'changed a lot' (thay đổi rất nhiều).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Then, in the 1950s, aeroplanes became much (31) _____ because they had jet engines.",
            options: [
              { label: "A", contentEn: "fast" },
              { label: "B", contentEn: "faster" },
              { label: "C", contentEn: "fastest" },
            ],
            answer: "B",
            explanationVi: "Sau 'much' phải dùng tính từ so sánh hơn → 'much faster' (nhanh hơn nhiều).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q32",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. It is the fastest passenger plane in the world and it (32) _____ fly at 2500 kilometres an hour.",
            options: [
              { label: "A", contentEn: "must" },
              { label: "B", contentEn: "can" },
              { label: "C", contentEn: "should" },
            ],
            answer: "B",
            explanationVi: "Chỉ khả năng tốc độ của máy bay Concorde → dùng 'can' (có thể bay ở tốc độ 2500 km/h).",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q33",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...so the journey (33) _____ London to New York is only four hours.",
            options: [
              { label: "A", contentEn: "between" },
              { label: "B", contentEn: "from" },
              { label: "C", contentEn: "of" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc cố định: 'from A to B' (từ London tới New York). Nếu dùng 'between' thì phải đi với 'and'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q34",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Today, millions of people travel (34) _____ aeroplane...",
            options: [
              { label: "A", contentEn: "with" },
              { label: "B", contentEn: "on" },
              { label: "C", contentEn: "by" },
            ],
            answer: "C",
            explanationVi: "Cụm phương tiện giao thông: 'travel by aeroplane / by car / by train'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q35",
            pageNumber: 102,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...and it is difficult to think of a world without (35) _____.",
            options: [
              { label: "A", contentEn: "them" },
              { label: "B", contentEn: "their" },
              { label: "C", contentEn: "they" },
            ],
            answer: "A",
            explanationVi: "Sau giới từ 'without' cần đại từ tân ngữ số nhiều → 'them' (thay cho aeroplanes).",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Feelings (Questions 36–40)",
        instructionsEn: "Read the descriptions of some feelings. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa cảm xúc và điền đúng chính tả từ bắt đầu bằng chữ cái cho sẵn.",
        pageStart: 142,
        pageEnd: 142,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 142,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. People feel like this when they get good news.\nGợi ý: h _ _ _ _ (5 chữ cái)",
            answer: "happy",
            explanationVi: "'happy' (vui vẻ, hạnh phúc) khi nhận được tin tốt.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 142,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. If you have worked hard all day, you feel like this.\nGợi ý: t _ _ _ _ (5 chữ cái)",
            answer: "tired",
            explanationVi: "'tired' (mệt mỏi) sau khi làm việc vất vả cả ngày.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 142,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. When you have finished playing football, you want a shower because you feel like this.\nGợi ý: d _ _ _ _ (5 chữ cái)",
            answer: "dirty",
            explanationVi: "'dirty' (bẩn, lấm lem) sau khi đá bóng nên muốn đi tắm.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 142,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. If people go without a meal all day, they begin to feel like this.\nGợi ý: h _ _ _ _ _ (6 chữ cái)",
            answer: "hungry",
            explanationVi: "'hungry' (đói bụng) khi nhịn ăn cả ngày.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 142,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. You feel like this if it is hot and there is nothing to drink.\nGợi ý: t _ _ _ _ _ _ (7 chữ cái)",
            answer: "thirsty",
            explanationVi: "'thirsty' (khát nước) khi trời nóng và không có gì để uống.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Luggage Report Form (Questions 51–55)",
        instructionsEn: "Read the travel information and the letter from Kevin Brown. Fill in the Luggage Report Form.",
        instructionsVi: "Đọc lịch bay và thư khiếu nại của Kevin Brown để điền biểu mẫu hành lý.",
        passageText: TEST2_PART8_PASSAGE,
        pageStart: 176,
        pageEnd: 176,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 176,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. LUGGAGE REPORT FORM — Date of journey:",
            answer: "21 May",
            acceptedVariants: ["21st May", "May 21"],
            explanationVi: "Thư viết ngày 22 May nói 'Yesterday I returned from Paris' → ngày bay về bị hỏng vali là 21 May.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 176,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. LUGGAGE REPORT FORM — Flying from:",
            answer: "Paris",
            explanationVi: "Chuyến bay về ngày 21 May khởi hành từ Paris ('Leave Paris 14.15').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 176,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. LUGGAGE REPORT FORM — Time flight arrived:",
            answer: "18.25",
            acceptedVariants: ["18:25", "6.25 p.m.", "6:25 pm"],
            explanationVi: "Chú ý bẫy! 14.15 là giờ cất cánh từ Paris; giờ hạ cánh tại Boston ('Arrive Boston') là 18.25.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 176,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. LUGGAGE REPORT FORM — How much luggage did you have?",
            answer: "one suitcase",
            acceptedVariants: ["1 suitcase", "a suitcase"],
            explanationVi: "Trong thư Kevin chỉ nhắc tới 1 chiếc vali ('my suitcase').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 176,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. LUGGAGE REPORT FORM — What was in it?",
            answer: "clothes",
            acceptedVariants: ["his clothes", "my clothes"],
            explanationVi: "Trong thư ghi 'there is black oil on my clothes' → bên trong vali đựng quần áo (clothes).",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Note to Chris (Question 56)",
        instructionsEn: "Read this note from your friend, Chris. Write a note to Chris (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của Chris.",
        pageStart: 198,
        pageEnd: 198,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 198,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this note from your friend, Chris:\n\n\"Why didn't you come to the party last night? Can you meet me on Saturday? What do you want to do?\nChris\"\n\nWrite a note to Chris. Answer the questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) Lý do tối qua không đi tiệc, (2) Thứ Bảy có gặp được không, (3) Muốn làm gì cùng nhau.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Chris, I'm sorry I missed your party last night because I had a bad cold. Yes, I can meet you on Saturday afternoon! Let's go to the cinema together. Best, Minh.' (33 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
];

async function main() {
  const sourceDoc = await prisma.sourceDocument.findFirst({
    where: { isSampleData: false },
  });
  if (!sourceDoc) {
    throw new Error("Chưa có SourceDocument KET-đầy đủ.pdf. Hãy chạy import_ocr_to_db.ts trước.");
  }

  const [pages, concepts] = await Promise.all([
    prisma.pdfPage.findMany({ where: { documentId: sourceDoc.id } }),
    prisma.learningConcept.findMany(),
  ]);

  const pageIdByNum = new Map(pages.map((p) => [p.pageNumber, p.id]));
  const conceptIdBySlug = new Map(concepts.map((c) => [c.slug, c.id]));

  // Remove old Part-grouped raw OCR dump exams/questions (keep Lessons, Concepts, PdfPages, Settings!)
  await prisma.quizAttempt.deleteMany();
  await prisma.writingSubmission.deleteMany();
  await prisma.mistakeRecord.deleteMany();
  await prisma.question.deleteMany();
  await prisma.examPart.deleteMany();
  await prisma.exam.deleteMany();

  let totalExams = 0;
  let totalParts = 0;
  let totalQuestions = 0;

  for (const testSpec of STRUCTURED_TESTS) {
    const exam = await prisma.exam.create({
      data: {
        sourceDocumentId: sourceDoc.id,
        title: testSpec.title,
        description: testSpec.description,
        level: "A2_KET",
        timeLimitMinutes: testSpec.timeLimitMinutes,
        orderIndex: testSpec.orderIndex,
        isSampleData: false,
      },
    });
    totalExams++;

    for (let pIdx = 0; pIdx < testSpec.parts.length; pIdx++) {
      const partSpec = testSpec.parts[pIdx];
      const examPart = await prisma.examPart.create({
        data: {
          examId: exam.id,
          partNumber: partSpec.partNumber,
          skill: partSpec.skill,
          title: partSpec.title,
          instructionsEn: partSpec.instructionsEn,
          instructionsVi: partSpec.instructionsVi,
          passageText: partSpec.passageText ?? null,
          pageStart: partSpec.pageStart,
          pageEnd: partSpec.pageEnd,
          orderIndex: pIdx + 1,
        },
      });
      totalParts++;

      for (let qIdx = 0; qIdx < partSpec.questions.length; qIdx++) {
        const qSpec = partSpec.questions[qIdx];
        const pageStr = String(qSpec.pageNumber).padStart(3, "0");

        const question = await prisma.question.create({
          data: {
            examPartId: examPart.id,
            sourceDocumentId: sourceDoc.id,
            pdfPageId: pageIdByNum.get(qSpec.pageNumber) ?? null,
            sourcePageNumber: qSpec.pageNumber,
            questionNumber: qSpec.qNum,
            questionType: qSpec.questionType,
            promptEn: qSpec.promptEn,
            promptViHint: qSpec.promptViHint ?? partSpec.instructionsVi,
            mediaPath: `storage/pages/page_${pageStr}.webp`,
            gradingMethod: qSpec.gradingMethod,
            explanationVi: qSpec.explanationVi,
            confidenceScore: 1.0,
            reviewStatus: "APPROVED",
            isOfficialAnswer: Boolean(qSpec.answer),
            contentOrigin: "VERIFIED_CONTENT",
            isSampleData: false,
            orderIndex: qIdx + 1,
          },
        });
        totalQuestions++;

        if (qSpec.options && qSpec.options.length > 0) {
          await prisma.answerOption.createMany({
            data: qSpec.options.map((opt, oi) => ({
              questionId: question.id,
              label: opt.label,
              contentEn: opt.contentEn,
              orderIndex: oi,
            })),
          });
        }

        if (qSpec.answer) {
          await prisma.correctAnswer.create({
            data: {
              questionId: question.id,
              answerText: qSpec.answer,
              acceptedVariantsJson: qSpec.acceptedVariants
                ? JSON.stringify(qSpec.acceptedVariants)
                : null,
              isOfficial: true,
              sourceNote: `Cambridge ${testSpec.title} — ${qSpec.qNum}`,
            },
          });
        }

        const cIds = qSpec.conceptSlugs
          .map((slug) => conceptIdBySlug.get(slug))
          .filter((id): id is string => Boolean(id));

        if (cIds.length > 0) {
          await prisma.questionConcept.createMany({
            data: cIds.map((conceptId) => ({
              questionId: question.id,
              conceptId,
            })),
          });
        }
      }
    }
  }

  console.log(
    `HOÀN TẤT CHUẨN HÓA THEO TEST! Exams=${totalExams} | ExamParts=${totalParts} | StructuredQuestions=${totalQuestions}`
  );
}

main()
  .catch((err) => {
    console.error("Seed structured tests error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
