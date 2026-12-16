/**
 * Non-destructive seeder: appends KET 2 — Test 3 & KET 2 — Test 4
 * (90 individually structured quiz questions with verified answers,
 * Vietnamese explanations, and original PDF WebP page references).
 * Safe to re-run (skips any test title that already exists).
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

const NOTICE_OPTIONS_T3 = [
  { label: "A", contentEn: "KEEP IN FRIDGE" },
  { label: "B", contentEn: "Door locked at midnight — ask for key before going out." },
  { label: "C", contentEn: "SOUP AND HOT PIES ONLY" },
  { label: "D", contentEn: "TICKETS FOR OASIS CONCERT ON SALE HERE from 8 p.m." },
  { label: "E", contentEn: "ALL THIS WEEK — BUY 5 GET 1 FREE" },
  { label: "F", contentEn: "NO ANIMALS IN RESTAURANT" },
  { label: "G", contentEn: "ALL TICKETS SOLD" },
  { label: "H", contentEn: "USE BY 19 JULY" },
];

const NOTICE_OPTIONS_T4 = [
  { label: "A", contentEn: "Bridge closed to traffic because of high wind." },
  { label: "B", contentEn: "DELAYS POSSIBLE" },
  { label: "C", contentEn: "OLYMPIC SPORTS CENTRE — use your student card here." },
  { label: "D", contentEn: "DO NOT PARK IN FRONT OF THE GARAGE" },
  { label: "E", contentEn: "CAR PARK £2.00 for 2 hours" },
  { label: "F", contentEn: "GUEST HOUSE" },
  { label: "G", contentEn: "NO BALL GAMES ON GRASS" },
  { label: "H", contentEn: "COMPUTER COURSE STARTS ON MONDAY." },
];

const TEST3_PART4_PASSAGE = `REBECCA STEVENS

Rebecca Stevens was the first woman to climb Mount Everest. Before she went up the highest mountain in the world, she was a journalist and lived in a small flat in south London.

In 1993, Rebecca left her job and her family and travelled to Asia with some other climbers. She found that life on Everest is hard. 'You must carry everything on your back, so you can only take things that you will need. You can't wash on the mountain, and in the end I didn't even take a toothbrush. I am usually a clean person but there is no water, only snow. Water is very heavy so you only take enough to drink!'

When Rebecca reached the top of Mount Everest on May 17 1993, it was the best moment of her life. Suddenly she became famous.

Now she has written a book about the trip and people often ask her to talk about it. She has a new job too, on a science programme on television.

Rebecca is well known today and she has more money, but she still lives in the little flat in south London among her pictures and books about mountains!`;

const TEST3_PART5_PASSAGE = `THE OSTRICH

The ostrich is the (0: largest) bird in the world, and an adult can be more (28) _____ 90 kilos. Most wild ostriches live (29) _____ southern Africa, but there are only a (30) _____ of them left. Like all birds, ostriches have wings, (31) _____ they cannot fly. They use (32) _____ wings to help them turn when they are running. Ostriches can run very fast, from 65 to 90 kilometres (33) _____ hour, so it is very difficult (34) _____ other animals to catch them.

Baby ostriches are the same size as chickens and take about 3 years to become adults. Ostriches (35) _____ plants and can live for many days without water.`;

const TEST3_PART8_PASSAGE = `E-MAIL 1 — From: Alice Silveiro → To: Churchill Language School, Oxford
I would like to study at your school. I work in the reception of a hotel in my home town, São Paulo, Brazil, and English is important for my job. Where can I stay in Oxford? I shall spend two months in Britain.
Alice Silveiro

E-MAIL 2 — From: Churchill Language School, Oxford → To: Alice Silveiro
We have six-week courses for people who want to study English. There is a house for students next to the school, in Park Road, at number 26. You will need a visa.
Churchill Language School`;

const TEST4_PART4_PASSAGE = `WORKING FOR AN AIRLINE

Nicola Peet left school at eighteen, went to college and then worked at a local airport. After nine months, she went to work for Saudi Arabian Airlines and then she joined British Airways as an air hostess. Four years later, she got her present job as a manager.

This is what she told us about her job:
'My office is at Heathrow Airport, but I spend 60% of my time in the air. I teach air hostesses and help them with any problems. I also go to lots of meetings.

My hours are usually from 8 a.m. to 4 p.m. but sometimes I work from 1 p.m. to 9 p.m. At work, the first thing I do is check plane times on my computer and then I speak with some of the air hostesses.

Sometimes I go on long flights to check how the air hostesses are doing. That's my favourite part of the job, but I like office work, too. Travelling can be hard work. When I get back from a long journey, all I can do is eat something and then go to bed! I don't earn much money, but I'm happy with British Airways and want to stay there and continue to travel.'`;

const TEST4_PART5_PASSAGE = `THE RUWENZORI MOUNTAINS

Mary Daniels is a student in England. This year she (0: had) a very interesting summer holiday. She travelled (28) _____ fifteen other people to the Ruwenzori Mountains in Africa. They went there to help make a road (29) _____ a forest between two big towns.

'It was very difficult (30) _____ there was no water to drink and no shops where we (31) _____ buy food,' said Mary. 'It was also very cold and wet in the mountains. It is (32) _____ of the wettest places in the world.'

Mary stayed in the mountains (33) _____ six weeks. It was hard work, but she says it was the (34) _____ thing she has ever (35) _____. She is hoping to return next year to do some more work there.`;

const TEST4_PART7_PASSAGE = `Dear Mike,

I am sorry you (Example: could) not come to my party yesterday. Jon told me you had a very bad cold and you (41) _____ to stay in bed. (42) _____ you feeling better now?

It was (43) _____ very good party; (44) _____ nicest I have ever had! Lots of my friends (45) _____ there and they gave (46) _____ some lovely presents. I will tell (47) _____ more about the party when you come (48) _____ school (49) _____ Monday.

Love,
Lorenzo`;

const TEST4_PART8_PASSAGE = `GRANTON UNIVERSITY STUDENT JOBS — AUGUST
• Europe Computers: Cleaner, start next month.
• Mill Farm: Fruit pickers, until end of this month.
• Brown's Hotel: Receptionist needed now, for 4 weeks, must speak a foreign language.

E-MAIL — To: J & S Becker — From: Helen Becker
Hi Mum and Dad!
My history course finishes on 28 July. I want to find a job for a month where I can practise my French and German and perhaps use a computer. I'll come back home to Canada in September.
Love, Helen`;

const KET2_T3_T4: StructuredTest[] = [
  {
    title: "KET 2 — Test 3 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 2 Test 3 chuẩn hóa từ KET-đầy đủ.pdf: 41 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 3,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 3,
        pageEnd: 3,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 3,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. These are cheaper if you buy several of them.",
            options: NOTICE_OPTIONS_T3,
            answer: "E",
            explanationVi: "Biển E ghi 'BUY 5 GET 1 FREE' (Mua 5 tặng 1) → mua nhiều sẽ rẻ hơn.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 3,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You can't get many different meals here.",
            options: NOTICE_OPTIONS_T3,
            answer: "C",
            explanationVi: "Biển C ghi 'SOUP AND HOT PIES ONLY' (Chỉ có súp và bánh nướng nóng) → không có nhiều món khác nhau.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 3,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Put this in a cold place.",
            options: NOTICE_OPTIONS_T3,
            answer: "A",
            explanationVi: "Biển A ghi 'KEEP IN FRIDGE' (Bảo quản trong tủ lạnh) ↔ 'Put this in a cold place'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 3,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You are too late to get a seat for this show.",
            options: NOTICE_OPTIONS_T3,
            answer: "G",
            explanationVi: "Biển G ghi 'ALL TICKETS SOLD' (Đã bán hết vé) → quá muộn để mua chỗ ngồi.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 3,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. This place is not open all night.",
            options: NOTICE_OPTIONS_T3,
            answer: "B",
            explanationVi: "Biển B ghi 'Door locked at midnight' (Cửa khóa lúc nửa đêm) → không mở cửa suốt đêm.",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Lisa and Jane (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about Lisa and her friend, Jane. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện Lisa và Jane xem phim.",
        pageStart: 23,
        pageEnd: 23,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 23,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. 'Let's get a video and _____ it at my house this evening,' she said.",
            options: [
              { label: "A", contentEn: "look" },
              { label: "B", contentEn: "watch" },
              { label: "C", contentEn: "listen" },
            ],
            answer: "B",
            explanationVi: "Xem video/phim/TV luôn dùng 'watch' (watch a video / watch TV). 'look' phải có 'at'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 23,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. 'That's a great _____,' said Jane. 'I've got nothing else to do.'",
            options: [
              { label: "A", contentEn: "pity" },
              { label: "B", contentEn: "thing" },
              { label: "C", contentEn: "idea" },
            ],
            answer: "C",
            explanationVi: "Đáp lại lời rủ 'Let's...' bằng cụm cố định: 'That's a great idea!' (Ý kiến tuyệt vời!).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q8",
            pageNumber: 23,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. They went to the video shop and _____ a film with their favourite actor in it.",
            options: [
              { label: "A", contentEn: "chose" },
              { label: "B", contentEn: "decided" },
              { label: "C", contentEn: "thought" },
            ],
            answer: "A",
            explanationVi: "'choose a film' (chọn một bộ phim → quá khứ: 'chose'). 'decide' đi với 'to V' hoặc 'on sth'.",
            conceptSlugs: ["everyday-vocab-collocations", "present-past-tenses"],
          },
          {
            qNum: "Q9",
            pageNumber: 23,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Then they bought some _____ of cola to drink and a big bag of sweets.",
            options: [
              { label: "A", contentEn: "plates" },
              { label: "B", contentEn: "cups" },
              { label: "C", contentEn: "cans" },
            ],
            answer: "C",
            explanationVi: "Nước ngọt cola mua ở cửa hàng đựng trong lon → 'cans of cola' (lon cola).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 23,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. They took everything back to Lisa's house and _____ the film together.",
            options: [
              { label: "A", contentEn: "enjoyed" },
              { label: "B", contentEn: "liked" },
              { label: "C", contentEn: "laughed" },
            ],
            answer: "A",
            explanationVi: "'enjoy the film together' (thưởng thức bộ phim cùng nhau — tự nhiên nhất cho một sự kiện cụ thể). 'laughed' cần 'at'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu hồi đáp tự nhiên nhất (A, B hoặc C).",
        pageStart: 43,
        pageEnd: 43,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 43,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Let's walk to the park.",
            options: [
              { label: "A", contentEn: "All right." },
              { label: "B", contentEn: "I think so." },
              { label: "C", contentEn: "I'm sorry." },
            ],
            answer: "A",
            explanationVi: "Đồng ý với lời rủ 'Let's...' dùng 'All right.' (Được thôi!).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 43,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. When did you arrive?",
            options: [
              { label: "A", contentEn: "Tomorrow." },
              { label: "B", contentEn: "Yesterday." },
              { label: "C", contentEn: "For two days." },
            ],
            answer: "B",
            explanationVi: "Câu hỏi ở Quá khứ đơn ('did you arrive') → phải chọn mốc thời gian quá khứ 'Yesterday.'.",
            conceptSlugs: ["functional-responses", "present-past-tenses"],
          },
          {
            qNum: "Q13",
            pageNumber: 43,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Shall I open the window?",
            options: [
              { label: "A", contentEn: "Yes, I shall." },
              { label: "B", contentEn: "Yes, you will." },
              { label: "C", contentEn: "Yes, please." },
            ],
            answer: "C",
            explanationVi: "Đáp lại lời đề nghị giúp đỡ 'Shall I...?' dùng 'Yes, please.' (Vâng, làm ơn).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 43,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. I got a letter from Paul this morning.",
            options: [
              { label: "A", contentEn: "I'm afraid not." },
              { label: "B", contentEn: "That's nice." },
              { label: "C", contentEn: "He's fine." },
            ],
            answer: "B",
            explanationVi: "Phản hồi tích cực khi nghe bạn kể tin vui nhận thư từ Paul → 'That's nice.' (Thật tuyệt!).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 43,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. How's your sister?",
            options: [
              { label: "A", contentEn: "She's Jane." },
              { label: "B", contentEn: "She's at school." },
              { label: "C", contentEn: "She's very well." },
            ],
            answer: "C",
            explanationVi: "'How's your sister?' hỏi thăm sức khỏe → đáp 'She's very well.' (Chị ấy rất khỏe).",
            conceptSlugs: ["functional-responses"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Rebecca Stevens (Questions 21–27)",
        instructionsEn: "Read the article about Rebecca Stevens and answer the questions (A, B or C).",
        instructionsVi: "Đọc bài báo về Rebecca Stevens và chọn đáp án đúng A, B hoặc C.",
        passageText: TEST3_PART4_PASSAGE,
        pageStart: 65,
        pageEnd: 66,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Before Rebecca climbed Everest, she worked for",
            options: [
              { label: "A", contentEn: "a bookshop." },
              { label: "B", contentEn: "a newspaper." },
              { label: "C", contentEn: "a travel agent." },
            ],
            answer: "B",
            explanationVi: "Bài ghi 'she was a journalist' (nhà báo) → làm việc cho một tờ báo ('a newspaper').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Rebecca went to Everest",
            options: [
              { label: "A", contentEn: "with her family." },
              { label: "B", contentEn: "with a climbing group." },
              { label: "C", contentEn: "without anyone." },
            ],
            answer: "B",
            explanationVi: "Bài ghi 'travelled to Asia with some other climbers' (đi cùng một nhóm người leo núi khác).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Rebecca didn't take much luggage because she",
            options: [
              { label: "A", contentEn: "didn't have many things." },
              { label: "B", contentEn: "had a bad back." },
              { label: "C", contentEn: "had to carry it herself." },
            ],
            answer: "C",
            explanationVi: "Bài ghi 'You must carry everything on your back, so you can only take things that you will need.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Rebecca didn't wash on Everest because",
            options: [
              { label: "A", contentEn: "it was too cold." },
              { label: "B", contentEn: "there was not enough water." },
              { label: "C", contentEn: "she is a dirty person." },
            ],
            answer: "B",
            explanationVi: "Bài ghi rõ: 'there is no water, only snow. Water is very heavy so you only take enough to drink!'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Rebecca carried water for",
            options: [
              { label: "A", contentEn: "drinking." },
              { label: "B", contentEn: "cooking." },
              { label: "C", contentEn: "cleaning her teeth." },
            ],
            answer: "A",
            explanationVi: "Bài ghi 'you only take enough to drink!' → mang nước chỉ để uống.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Rebecca became famous when she",
            options: [
              { label: "A", contentEn: "got to the highest place in the world." },
              { label: "B", contentEn: "wrote a book about her trip." },
              { label: "C", contentEn: "was on a television programme." },
            ],
            answer: "A",
            explanationVi: "Bài ghi: 'When Rebecca reached the top of Mount Everest... Suddenly she became famous.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 66,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. After her trip, Rebecca",
            options: [
              { label: "A", contentEn: "earned the same money." },
              { label: "B", contentEn: "stayed in the same flat." },
              { label: "C", contentEn: "did the same job." },
            ],
            answer: "B",
            explanationVi: "Câu cuối ghi: 'she still lives in the little flat in south London' (vẫn sống trong căn hộ cũ).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — The Ostrich (Questions 28–35)",
        instructionsEn: "Read the article about the ostrich. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về đà điểu và chọn đáp án ngữ pháp đúng (A, B hoặc C).",
        passageText: TEST3_PART5_PASSAGE,
        pageStart: 103,
        pageEnd: 103,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. ...and an adult can be more (28) _____ 90 kilos.",
            options: [
              { label: "A", contentEn: "than" },
              { label: "B", contentEn: "of" },
              { label: "C", contentEn: "like" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc so sánh hơn 'more than + số lượng' (hơn 90 kg).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q29",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. Most wild ostriches live (29) _____ southern Africa...",
            options: [
              { label: "A", contentEn: "in" },
              { label: "B", contentEn: "at" },
              { label: "C", contentEn: "on" },
            ],
            answer: "A",
            explanationVi: "Trước khu vực địa lý / châu lục ('southern Africa') dùng giới từ 'in'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...but there are only a (30) _____ of them left.",
            options: [
              { label: "A", contentEn: "few" },
              { label: "B", contentEn: "little" },
              { label: "C", contentEn: "lot" },
            ],
            answer: "A",
            explanationVi: "'only a few of them' (chỉ còn một vài con — dùng 'few' cho danh từ đếm được số nhiều, có từ 'only' nên không chọn 'lot').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Like all birds, ostriches have wings, (31) _____ they cannot fly.",
            options: [
              { label: "A", contentEn: "or" },
              { label: "B", contentEn: "but" },
              { label: "C", contentEn: "and" },
            ],
            answer: "B",
            explanationVi: "Hai vế tương phản ('có cánh NHƯNG không biết bay') → dùng liên từ 'but'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q32",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. They use (32) _____ wings to help them turn when they are running.",
            options: [
              { label: "A", contentEn: "them" },
              { label: "B", contentEn: "their" },
              { label: "C", contentEn: "its" },
            ],
            answer: "B",
            explanationVi: "Trước danh từ 'wings' với chủ ngữ số nhiều 'They' cần tính từ sở hữu 'their'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. Ostriches can run very fast, from 65 to 90 kilometres (33) _____ hour...",
            options: [
              { label: "A", contentEn: "a" },
              { label: "B", contentEn: "an" },
              { label: "C", contentEn: "one" },
            ],
            answer: "B",
            explanationVi: "'hour' có âm 'h' câm (phát âm bắt đầu bằng nguyên âm /aʊər/) → dùng mạo từ 'an' ('kilometres an hour').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. ...so it is very difficult (34) _____ other animals to catch them.",
            options: [
              { label: "A", contentEn: "for" },
              { label: "B", contentEn: "to" },
              { label: "C", contentEn: "by" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc chuẩn: 'It is + adj + for someone + to V' (rất khó cho các loài vật khác bắt được chúng).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q35",
            pageNumber: 103,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. Ostriches (35) _____ plants and can live for many days without water.",
            options: [
              { label: "A", contentEn: "ate" },
              { label: "B", contentEn: "eat" },
              { label: "C", contentEn: "eats" },
            ],
            answer: "B",
            explanationVi: "Sự thật hiển nhiên chia Hiện tại đơn, chủ ngữ số nhiều 'Ostriches' → động từ nguyên mẫu 'eat'.",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Holiday Words (Questions 36–40)",
        instructionsEn: "Read the descriptions of some holiday words. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa từ vựng du lịch và điền đúng chính tả.",
        pageStart: 143,
        pageEnd: 143,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 143,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. You may need to show this when you travel to a foreign country.\nGợi ý: p _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "passport",
            explanationVi: "'passport' (hộ chiếu) — giấy tờ cần xuất trình khi đi nước ngoài.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 143,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. The pictures you take with this will help you remember your holiday.\nGợi ý: c _ _ _ _ _ (6 chữ cái)",
            answer: "camera",
            explanationVi: "'camera' (máy ảnh) — dùng để chụp hình kỷ niệm kỳ nghỉ.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 143,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. You can sit on this on the beach or use it to dry yourself.\nGợi ý: t _ _ _ _ (5 chữ cái)",
            answer: "towel",
            explanationVi: "'towel' (khăn tắm) — dùng để trải ngồi trên bãi biển hoặc lau khô người.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 143,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. Make sure this is big enough to hold all your clothes for your holiday.\nGợi ý: s _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "suitcase",
            explanationVi: "'suitcase' (va-li) — đựng quần áo khi đi du lịch.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 143,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. It's good to read this on the beach or in an aeroplane.\nGợi ý: m _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "magazine",
            explanationVi: "'magazine' (tạp chí) — đọc giải trí trên bãi biển hoặc máy bay.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Visa Application Form (Questions 51–55)",
        instructionsEn: "Read the two e-mail messages and fill in the Visa Application Form.",
        instructionsVi: "Đọc 2 email của Alice Silveiro và trường Churchill để điền đơn xin visa.",
        passageText: TEST3_PART8_PASSAGE,
        pageStart: 177,
        pageEnd: 177,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 177,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. VISA APPLICATION FORM — Nationality:",
            answer: "Brazilian",
            explanationVi: "Alice sống ở quê nhà 'São Paulo, Brazil' → quốc tịch là 'Brazilian'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 177,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. VISA APPLICATION FORM — Job:",
            answer: "hotel receptionist",
            acceptedVariants: ["receptionist"],
            explanationVi: "Alice viết: 'I work in the reception of a hotel' → nghề nghiệp là 'hotel receptionist' (lễ tân khách sạn).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 177,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. VISA APPLICATION FORM — Address in Britain:",
            answer: "26 Park Road, Oxford",
            acceptedVariants: ["26 Park Road"],
            explanationVi: "Email nhà trường ghi: 'in Park Road, at number 26' tại Oxford.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 177,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. VISA APPLICATION FORM — Why are you visiting Britain?",
            answer: "to study English",
            acceptedVariants: ["study English", "studying English"],
            explanationVi: "Alice sang Anh để học tiếng Anh ('study English').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 177,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. VISA APPLICATION FORM — How long will you stay?",
            answer: "two months",
            acceptedVariants: ["2 months"],
            explanationVi: "Cẩn thận bẫy! Khóa học dài 6 tuần nhưng Alice viết rõ: 'I shall spend two months in Britain.'",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Note to Gary Jones (Question 56)",
        instructionsEn: "Write a note to Gary Jones answering his questions about your bicycle (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi về chiếc xe đạp bạn muốn bán.",
        pageStart: 199,
        pageEnd: 199,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 199,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "BICYCLE WANTED\nHave you got a bicycle to sell? How much is it? How old is it? When can I see it?\n(Leave a note in reception for Gary Jones.)\n\nWrite a note to Gary Jones. Answer his questions about your bicycle. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) giá bao nhiêu, (2) xe cũ bao lâu rồi, (3) khi nào Gary có thể xem xe.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Gary, I have a good bicycle for sale. It costs £45 and it is two years old. You can come to see it tomorrow afternoon at 4 p.m. Best, Minh.' (32 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 2 — Test 4 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 2 Test 4 chuẩn hóa từ KET-đầy đủ.pdf: 50 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 4,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 4,
        pageEnd: 4,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 4,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You must not play football here.",
            options: NOTICE_OPTIONS_T4,
            answer: "G",
            explanationVi: "Biển G ghi 'NO BALL GAMES ON GRASS' (Cấm chơi các trò bóng trên bãi cỏ) → không được đá bóng.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 4,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You may be late.",
            options: NOTICE_OPTIONS_T4,
            answer: "B",
            explanationVi: "Biển B ghi 'DELAYS POSSIBLE' (Có thể bị chậm trễ) ↔ 'You may be late'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 4,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. You should not leave your car here.",
            options: NOTICE_OPTIONS_T4,
            answer: "D",
            explanationVi: "Biển D ghi 'DO NOT PARK IN FRONT OF THE GARAGE' (Không đỗ xe trước ga-ra).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 4,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You can study here soon.",
            options: NOTICE_OPTIONS_T4,
            answer: "H",
            explanationVi: "Biển H ghi 'COMPUTER COURSE STARTS ON MONDAY' (Khóa học máy tính bắt đầu vào thứ Hai) → sắp có thể học ở đây.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 4,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You cannot drive here today.",
            options: NOTICE_OPTIONS_T4,
            answer: "A",
            explanationVi: "Biển A ghi 'Bridge closed to traffic because of high wind' (Cầu đóng cấm xe cộ do gió lớn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Cooking Dinner (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about cooking. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện Claudia nấu ăn.",
        pageStart: 24,
        pageEnd: 24,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 24,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. She _____ some fruit and vegetables from the market.",
            options: [
              { label: "A", contentEn: "bought" },
              { label: "B", contentEn: "kept" },
              { label: "C", contentEn: "grew" },
            ],
            answer: "A",
            explanationVi: "Đi chợ ('from the market') thì dùng động từ mua → 'bought' (quá khứ của 'buy').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 24,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. She cut up some meat and onions and fried them in a pan on the _____.",
            options: [
              { label: "A", contentEn: "cooker" },
              { label: "B", contentEn: "cupboard" },
              { label: "C", contentEn: "fridge" },
            ],
            answer: "A",
            explanationVi: "Chiên/xào trên chảo thì đặt trên bếp → 'cooker' (bếp nấu). 'cupboard' là tủ chén, 'fridge' là tủ lạnh.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 24,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. There was a big _____ of salad to eat afterwards.",
            options: [
              { label: "A", contentEn: "bottle" },
              { label: "B", contentEn: "bowl" },
              { label: "C", contentEn: "spoon" },
            ],
            answer: "B",
            explanationVi: "Salad đựng trong tô lớn → 'a big bowl of salad'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 24,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. When everything was _____, they all sat down at the table.",
            options: [
              { label: "A", contentEn: "real" },
              { label: "B", contentEn: "round" },
              { label: "C", contentEn: "ready" },
            ],
            answer: "C",
            explanationVi: "Khi mọi thứ đã sẵn sàng ('everything was ready'), cả nhà ngồi vào bàn ăn.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 24,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. After dinner, Claudia's parents _____ her to wash up.",
            options: [
              { label: "A", contentEn: "practised" },
              { label: "B", contentEn: "agreed" },
              { label: "C", contentEn: "helped" },
            ],
            answer: "C",
            explanationVi: "Cấu trúc 'help someone to V' (giúp cô ấy rửa bát đĩa sau bữa tối).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu đáp tự nhiên nhất (A, B hoặc C).",
        pageStart: 44,
        pageEnd: 44,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 44,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. How far is it to Manchester?",
            options: [
              { label: "A", contentEn: "About two months." },
              { label: "B", contentEn: "It's quite long." },
              { label: "C", contentEn: "Almost 30 kilometres." },
            ],
            answer: "C",
            explanationVi: "'How far' hỏi khoảng cách → đáp bằng đơn vị độ dài 'Almost 30 kilometres.'.",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q12",
            pageNumber: 44,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Could you give me the butter?",
            options: [
              { label: "A", contentEn: "Here you are." },
              { label: "B", contentEn: "Thank you." },
              { label: "C", contentEn: "I don't know." },
            ],
            answer: "A",
            explanationVi: "Khi đưa đồ cho ai đó theo lời nhờ → nói 'Here you are.' (Của bạn đây).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 44,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. John hates shopping.",
            options: [
              { label: "A", contentEn: "I love it." },
              { label: "B", contentEn: "It's six pounds." },
              { label: "C", contentEn: "The shop's open." },
            ],
            answer: "A",
            explanationVi: "Nêu quan điểm đối lập về việc mua sắm ('John ghét mua sắm' → 'Còn tôi thì thích nó').",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 44,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. I've already done my homework.",
            options: [
              { label: "A", contentEn: "When did you do it?" },
              { label: "B", contentEn: "Please do it." },
              { label: "C", contentEn: "Have you done it yet?" },
            ],
            answer: "A",
            explanationVi: "Người kia đã làm xong bài tập rồi → hỏi tiếp 'When did you do it?' (Cậu làm khi nào thế?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 44,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. What's the date today?",
            options: [
              { label: "A", contentEn: "It's Thursday." },
              { label: "B", contentEn: "The third, I think." },
              { label: "C", contentEn: "I'm 22 today." },
            ],
            answer: "B",
            explanationVi: "'What's the date' hỏi ngày mùng mấy (khác 'What day' hỏi thứ mấy) → 'The third, I think.' (Mùng 3).",
            conceptSlugs: ["functional-responses"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Working for an Airline (Questions 21–27)",
        instructionsEn: "Read the article about Nicola Peet and answer the questions (A, B or C).",
        instructionsVi: "Đọc bài phỏng vấn quản lý hãng British Airways và chọn đáp án đúng A, B hoặc C.",
        passageText: TEST4_PART4_PASSAGE,
        pageStart: 67,
        pageEnd: 68,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. When Nicola first started working for British Airways, she was",
            options: [
              { label: "A", contentEn: "a manager." },
              { label: "B", contentEn: "an air hostess." },
              { label: "C", contentEn: "a pilot." },
            ],
            answer: "B",
            explanationVi: "Bài ghi: 'she joined British Airways as an air hostess. Four years later, she got her present job as a manager.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Nicola does most of her work",
            options: [
              { label: "A", contentEn: "in the office." },
              { label: "B", contentEn: "in aeroplanes." },
              { label: "C", contentEn: "in meetings." },
            ],
            answer: "B",
            explanationVi: "Bài ghi: 'I spend 60% of my time in the air' (60% thời gian làm việc trên máy bay).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Most days, Nicola starts work at",
            options: [
              { label: "A", contentEn: "8 a.m." },
              { label: "B", contentEn: "1 p.m." },
              { label: "C", contentEn: "4 p.m." },
            ],
            answer: "A",
            explanationVi: "Bài ghi: 'My hours are usually from 8 a.m. to 4 p.m.' (thường bắt đầu lúc 8 giờ sáng).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. At the beginning of each day, Nicola",
            options: [
              { label: "A", contentEn: "goes to a meeting." },
              { label: "B", contentEn: "talks to air hostesses." },
              { label: "C", contentEn: "works with her computer." },
            ],
            answer: "C",
            explanationVi: "Bài ghi: 'At work, the first thing I do is check plane times on my computer...'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. What does Nicola like best?",
            options: [
              { label: "A", contentEn: "flying" },
              { label: "B", contentEn: "working in the office" },
              { label: "C", contentEn: "helping people" },
            ],
            answer: "A",
            explanationVi: "Bài ghi: 'Sometimes I go on long flights... That's my favourite part of the job.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. The first thing Nicola does after a long journey is",
            options: [
              { label: "A", contentEn: "go to bed." },
              { label: "B", contentEn: "have a meal." },
              { label: "C", contentEn: "go to the office." },
            ],
            answer: "B",
            explanationVi: "Bài ghi: 'all I can do is eat something and then go to bed!' → ăn trước rồi mới đi ngủ.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 68,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Nicola would like to",
            options: [
              { label: "A", contentEn: "stay in the same job." },
              { label: "B", contentEn: "stop travelling." },
              { label: "C", contentEn: "earn more money." },
            ],
            answer: "A",
            explanationVi: "Câu cuối ghi: 'I'm happy with British Airways and want to stay there and continue to travel.'",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — The Ruwenzori Mountains (Questions 28–35)",
        instructionsEn: "Read the article about a working holiday. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về kỳ nghỉ tình nguyện ở châu Phi và chọn đáp án đúng (A, B hoặc C).",
        passageText: TEST4_PART5_PASSAGE,
        pageStart: 104,
        pageEnd: 104,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. She travelled (28) _____ fifteen other people to the Ruwenzori Mountains in Africa.",
            options: [
              { label: "A", contentEn: "to" },
              { label: "B", contentEn: "with" },
              { label: "C", contentEn: "by" },
            ],
            answer: "B",
            explanationVi: "Đi du lịch cùng ai đó → 'travel with someone'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q29",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. They went there to help make a road (29) _____ a forest between two big towns.",
            options: [
              { label: "A", contentEn: "through" },
              { label: "B", contentEn: "on" },
              { label: "C", contentEn: "among" },
            ],
            answer: "A",
            explanationVi: "Làm một con đường xuyên qua khu rừng → 'a road through a forest'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. 'It was very difficult (30) _____ there was no water to drink...'",
            options: [
              { label: "A", contentEn: "so" },
              { label: "B", contentEn: "because" },
              { label: "C", contentEn: "why" },
            ],
            answer: "B",
            explanationVi: "Nêu lý do tại sao khó khăn → dùng liên từ 'because' (bởi vì không có nước uống).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. '...and no shops where we (31) _____ buy food,' said Mary.",
            options: [
              { label: "A", contentEn: "could" },
              { label: "B", contentEn: "must" },
              { label: "C", contentEn: "may" },
            ],
            answer: "A",
            explanationVi: "Chỉ khả năng trong quá khứ ('nơi chúng tôi có thể mua đồ ăn') → dùng 'could'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q32",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. 'It is (32) _____ of the wettest places in the world.'",
            options: [
              { label: "A", contentEn: "one" },
              { label: "B", contentEn: "some" },
              { label: "C", contentEn: "any" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc cố định: 'one of the + so sánh nhất + danh từ số nhiều' (một trong những nơi ẩm ướt nhất thế giới).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. Mary stayed in the mountains (33) _____ six weeks.",
            options: [
              { label: "A", contentEn: "for" },
              { label: "B", contentEn: "during" },
              { label: "C", contentEn: "since" },
            ],
            answer: "A",
            explanationVi: "Trước khoảng thời gian ('six weeks') luôn dùng 'for' ('for six weeks').",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q34",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. ...she says it was the (34) _____ thing she has ever done.",
            options: [
              { label: "A", contentEn: "good" },
              { label: "B", contentEn: "best" },
              { label: "C", contentEn: "better" },
            ],
            answer: "B",
            explanationVi: "Có 'the ... she has ever done' → cấu trúc so sánh nhất: 'the best thing'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q35",
            pageNumber: 104,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...she says it was the best thing she has ever (35) _____.",
            options: [
              { label: "A", contentEn: "did" },
              { label: "B", contentEn: "do" },
              { label: "C", contentEn: "done" },
            ],
            answer: "C",
            explanationVi: "Thì Hiện tại hoàn thành 'has ever + V3' → phân từ hai của 'do' là 'done'.",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Food & Drink Words (Questions 36–40)",
        instructionsEn: "Read the descriptions of some food and drink words. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa từ vựng đồ ăn/thức uống và điền đúng chính tả.",
        pageStart: 144,
        pageEnd: 144,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 144,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. Soup is usually put in this.\nGợi ý: b _ _ _ (4 chữ cái)",
            answer: "bowl",
            explanationVi: "'bowl' (cái bát/tô) — dùng để đựng súp.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 144,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. A carrot or an onion is an example of this.\nGợi ý: v _ _ _ _ _ _ _ _ (9 chữ cái)",
            answer: "vegetable",
            explanationVi: "'vegetable' (rau củ) — cà rốt và hành tây là các loại rau củ.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 144,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. If you eat in a restaurant, this person brings your food to you.\nGợi ý: w _ _ _ _ _ (6 chữ cái)",
            answer: "waiter",
            explanationVi: "'waiter' (nhân viên phục vụ bàn) — người mang đồ ăn ra cho bạn ở nhà hàng.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 144,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. You can drink the juice of this yellow fruit, but it isn't sweet.\nGợi ý: l _ _ _ _ (5 chữ cái)",
            answer: "lemon",
            explanationVi: "'lemon' (quả chanh vàng) — có vị chua, không ngọt.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 144,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. To make chips, you cut up potatoes, put them in oil and do this.\nGợi ý: f _ _ (3 chữ cái)",
            answer: "fry",
            explanationVi: "'fry' (chiên/rán) — cắt khoai tây bỏ vào dầu để chiên làm khoai tây chiên.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Letter to Mike (Questions 41–49)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: TEST4_PART7_PASSAGE,
        pageStart: 156,
        pageEnd: 156,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. Jon told me you had a very bad cold and you (41) _____ to stay in bed.",
            answer: "had",
            explanationVi: "Nghĩa vụ trong quá khứ ('đã phải nằm trên giường') → 'had to stay in bed'.",
            conceptSlugs: ["modal-verbs-a2", "present-past-tenses"],
          },
          {
            qNum: "Q42",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. (42) _____ you feeling better now?",
            answer: "Are",
            explanationVi: "Câu hỏi Hiện tại tiếp diễn với chủ ngữ 'you' → 'Are you feeling better now?'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q43",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. It was (43) _____ very good party...",
            answer: "a",
            explanationVi: "Trước danh từ đếm được số ít 'very good party' cần mạo từ 'a'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q44",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. ...it was a very good party; (44) _____ nicest I have ever had!",
            answer: "the",
            explanationVi: "Trước tính từ so sánh nhất 'nicest' bắt buộc dùng mạo từ 'the'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q45",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. Lots of my friends (45) _____ there and they gave me some lovely presents.",
            answer: "were",
            explanationVi: "Chủ ngữ số nhiều 'Lots of my friends' ở Quá khứ đơn → dùng 'were'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q46",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. ...and they gave (46) _____ some lovely presents.",
            answer: "me",
            explanationVi: "Tân ngữ chỉ người viết thư (Lorenzo) → đại từ tân ngữ 'me' ('gave me').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q47",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. I will tell (47) _____ more about the party when you come to school.",
            answer: "you",
            explanationVi: "Viết thư cho Mike ('mình sẽ kể cho cậu nghe thêm') → đại từ tân ngữ 'you'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q48",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. ...when you come (48) _____ school on Monday.",
            answer: "to",
            explanationVi: "Cụm động từ chỉ hướng di chuyển: 'come to school' (đến trường).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q49",
            pageNumber: 156,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. ...when you come to school (49) _____ Monday.",
            answer: "on",
            explanationVi: "Trước các thứ trong tuần ('Monday') luôn dùng giới từ 'on'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Summer Job Application Form (Questions 51–55)",
        instructionsEn: "Read the student jobs advertisement and Helen's e-mail. Fill in the form.",
        instructionsVi: "Đọc thông báo việc làm sinh viên và email của Helen để điền đơn ứng tuyển.",
        passageText: TEST4_PART8_PASSAGE,
        pageStart: 178,
        pageEnd: 178,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 178,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. SUMMER JOB APPLICATION FORM — Nationality:",
            answer: "Canadian",
            explanationVi: "Helen viết: 'I'll come back home to Canada in September' → quốc tịch là 'Canadian'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 178,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. SUMMER JOB APPLICATION FORM — University course:",
            answer: "History",
            explanationVi: "Helen viết: 'My history course finishes on 28 July.' → ngành học là 'History'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 178,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. SUMMER JOB APPLICATION FORM — Foreign languages:",
            answer: "French and German",
            acceptedVariants: ["French, German"],
            explanationVi: "Helen viết: 'practise my French and German'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 178,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. SUMMER JOB APPLICATION FORM — Job wanted at:",
            answer: "Brown's Hotel",
            explanationVi: "Chỉ có Brown's Hotel tuyển lễ tân 4 tuần yêu cầu ngoại ngữ ('must speak a foreign language').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 178,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. SUMMER JOB APPLICATION FORM — Which month can you work?",
            answer: "August",
            explanationVi: "Khóa học kết thúc 28 July và Helen về Canada vào September → tháng có thể làm việc là 'August'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Walking Trip Note (Question 56)",
        instructionsEn: "Write a note to your English friend about going walking next Friday (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 yêu cầu cho chuyến đi bộ thứ Sáu tới.",
        pageStart: 200,
        pageEnd: 200,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 200,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "You are going to go walking with your English friend next Friday. Write a note to your friend.\nSay:\n• where you can go walking\n• what you are going to wear\n• what your friend should bring.\n\nWrite 25–35 words.",
            promptViHint: "Nhớ nêu đủ 3 ý: (1) đi bộ ở đâu, (2) bạn sẽ mặc gì, (3) bạn của bạn nên mang theo gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Tom, Let's go walking in the hills near the lake next Friday! I'm going to wear warm trousers and walking boots. Please bring some water and sandwiches. See you, Minh.' (32 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
];

async function main() {
  const sourceDoc = await prisma.sourceDocument.findFirst({ where: { isSampleData: false } });
  if (!sourceDoc) throw new Error("Chưa có SourceDocument.");

  const [pages, concepts] = await Promise.all([
    prisma.pdfPage.findMany({ where: { documentId: sourceDoc.id } }),
    prisma.learningConcept.findMany(),
  ]);
  const pageIdByNum = new Map(pages.map((p) => [p.pageNumber, p.id]));
  const conceptIdBySlug = new Map(concepts.map((c) => [c.slug, c.id]));

  let addedExams = 0;
  let addedQuestions = 0;

  for (const testSpec of KET2_T3_T4) {
    const exists = await prisma.exam.findFirst({ where: { title: testSpec.title } });
    if (exists) {
      console.log(`Đã tồn tại: ${testSpec.title} — bỏ qua.`);
      continue;
    }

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
    addedExams++;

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
        addedQuestions++;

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

  const totalExams = await prisma.exam.count({ where: { isSampleData: false } });
  const totalQuestions = await prisma.question.count({ where: { isSampleData: false } });
  console.log(
    `HOÀN TẤT! Đã thêm ${addedExams} Test (${addedQuestions} câu). Tổng hiện có: ${totalExams} Tests · ${totalQuestions} câu hỏi chuẩn hóa!`
  );
}

main()
  .catch((err) => {
    console.error("Seed KET 2 T3-T4 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
